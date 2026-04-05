import os
import io
import json
from typing import Dict, TypedDict, Any
import httpx
import pdfplumber
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from supabase import create_client

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY") # Needs service role to bypass RLS for webhook
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

class ParserState(TypedDict):
    resume_id: str
    file_url: str
    raw_text: str
    parsed_json: Dict[str, Any]
    success: bool
    error: str

def download_and_extract_text(state: ParserState) -> ParserState:
    file_url = state["file_url"]
    
    try:
        response = httpx.get(file_url)
        response.raise_for_status()
        
        pdf_bytes = io.BytesIO(response.content)
        raw_text = ""
        with pdfplumber.open(pdf_bytes) as pdf:
            for page in pdf.pages:
                raw_text += page.extract_text() + "\n"
        
        state["raw_text"] = raw_text
        return state
    except Exception as e:
        state["error"] = f"Failed to extract PDF: {str(e)}"
        state["success"] = False
        return state

def ai_parse_resume(state: ParserState) -> ParserState:
    if not state.get("success", True):
        return state
        
    llm = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash", 
        temperature=0.1, 
        google_api_key=GEMINI_API_KEY, 
        response_mime_type="application/json"
    )
    
    prompt = """You are an expert resume parser. Extract the information from the following resume text into a clean, structured JSON object.

RESUME TEXT:
{raw_text}

INSTRUCTIONS:
Return a JSON object matching this EXACT structure:
{{
  "contact_info": {{ "name": "...", "email": "...", "phone": "...", "linkedin": "...", "github": "..." }},
  "summary": "...",
  "experience": [ {{ "company": "...", "title": "...", "date": "...", "location": "...", "bullets": ["..."] }} ],
  "education": [ {{ "institution": "...", "degree": "...", "date": "..." }} ],
  "skills": ["..."]
}}

Respond ONLY with valid JSON."""

    try:
        response = llm.invoke(prompt.format(raw_text=state["raw_text"][:15000]))
        content = response.content.strip()
        
        # Robustly parse JSON from markdown representation
        content = content.replace("```json", "").replace("```", "").strip()
            
        parsed_data = json.loads(content)
        state["parsed_json"] = parsed_data
        return state
    except Exception as e:
        print(f"Error parsing JSON: {e}")
        state["parsed_json"] = { "contact_info": {}, "summary": "", "experience": [], "education": [], "skills": [] }
        return state

def update_supabase(state: ParserState) -> ParserState:
    if not state.get("success", True):
        return state
        
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        # Update the resume with parsed json
        supabase.table("resumes").update({
            "parsed_json": state["parsed_json"]
        }).eq("id", state["resume_id"]).execute()
        
        state["success"] = True
    except Exception as e:
        state["error"] = f"Failed to update Supabase: {str(e)}"
        state["success"] = False
        
    return state

# In a full LangGraph we would compile a StateGraph, 
# but for linear sequence a simple function pipeline is extremely fast & reliable 
# LangChain workflow implementation for resume data extraction
async def run_parser_workflow(resume_id: str, file_url: str) -> Dict[str, Any]:
    state: ParserState = {
        "resume_id": resume_id,
        "file_url": file_url,
        "raw_text": "",
        "parsed_json": {},
        "success": True,
        "error": ""
    }
    
    state = download_and_extract_text(state)
    state = ai_parse_resume(state)
    state = update_supabase(state)
    
    if state["success"]:
        return {"success": True, "message": "Resume parsed and stored successfully"}
    else:
        return {"success": False, "message": state["error"]}
