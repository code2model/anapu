import os
from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load env vars
load_dotenv()

# Import our LangGraph workflows
from parser import run_parser_workflow
from tailor import run_tailor_workflow

app = FastAPI(title="Anapu Backend API", version="1.0.0")

# Setup CORS to allow frontend and extension requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class ParseRequest(BaseModel):
    fileUrl: str
    resumeId: str

class TailorRequest(BaseModel):
    resumeId: str = ""
    resumeUrl: str = ""
    parsedData: dict = None
    title: str = ""
    jobTitle: str = ""
    company: str = ""
    description: str = ""
    jobDescription: str = ""
    platform: str = "General"
    problem: str = ""
    userId: str = ""

@app.post("/anapu-parse")
async def parse_resume(req: ParseRequest):
    """
    Replaces n8n 'Anapu — Resume Parser' workflow.
    Expects { fileUrl, resumeId }
    """
    try:
        result = await run_parser_workflow(req.resumeId, req.fileUrl)
        if not result["success"]:
            raise HTTPException(status_code=500, detail=result.get("message", "Error parsing resume"))
        return result
    except Exception as e:
        print(f"Server Error during parsing: {e}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@app.post("/anapu-tailor")
async def tailor_resume(req: Request):
    """
    Replaces n8n 'Anapu — Resume Tailor' workflow.
    Expects data matching the TailorRequest model payload + Authorization header
    """
    try:
        body = await req.json()
        headers = req.headers
        
        # Extract auth token (like in n8n Validate & Extract node)
        auth = headers.get("authorization", headers.get("Authorization", ""))
        clean_token = auth.replace("Bearer ", "").replace("bearer ", "").strip()
        
        # Fallback to body.userId if token isn't in headers
        auth_token = clean_token or body.get("userId", "")
        
        if not auth_token:
            raise HTTPException(status_code=401, detail="Missing authentication token")
            
        result = await run_tailor_workflow(body, auth_token)
        
        if not result.get("success"):
            raise HTTPException(status_code=500, detail=result.get("message", "Error tailoring resume"))
            
        return {
            "success": True,
            "matchScore": result["matchScore"],
            "keywordsMatched": result["keywordsMatched"],
            "keywordsMissing": result["keywordsMissing"],
            "dashboardUrl": "http://localhost:5173/history" # This can be dynamic later
        }
    except Exception as e:
        print(f"Server Error during tailoring: {e}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
