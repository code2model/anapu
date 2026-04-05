import os
import json
from typing import Dict, TypedDict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langgraph.graph import StateGraph, END
from supabase import create_client

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY") # Service role bypasses RLS for the backend worker
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

class TailorState(TypedDict):
    auth_token: str
    user_id: str
    user_email: str
    resume_id: str
    job_title: str
    company: str
    platform: str
    job_description: str
    problem: str
    
    # State accumulated
    default_resume: Dict[str, Any]
    default_resume_name: str
    
    # Outputs
    tailored_markdown: str
    match_score: int
    keywords_matched: List[str]
    keywords_missing: List[str]
    
    success: bool
    error: str

# Node 1: Get User details from Supabase using their token
def get_user_profile(state: TailorState) -> TailorState:
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        # Assuming auth_token is actually the user_id since the frontend passes it in body or header
        user_id = state["auth_token"] 
        
        response = supabase.table("profiles").select("id,email").eq("id", user_id).execute()
        if not response.data:
            raise Exception("Profile not found")
            
        profile = response.data[0]
        state["user_id"] = profile["id"]
        state["user_email"] = profile["email"]
    except Exception as e:
        state["error"] = f"User profile error: {str(e)}"
        state["success"] = False
    return state

# Node 2: Get Default Resume
def get_default_resume(state: TailorState) -> TailorState:
    if not state.get("success", True): return state
    
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        response = supabase.table("resumes")\
            .select("id,name,parsed_json")\
            .eq("user_id", state["user_id"])\
            .eq("is_default", True)\
            .execute()
            
        if not response.data:
            raise Exception("No default resume found")
            
        resume = response.data[0]
        state["resume_id"] = resume["id"]
        state["default_resume_name"] = resume["name"]
        state["default_resume"] = resume.get("parsed_json", {})
    except Exception as e:
        state["error"] = f"Resume fetch error: {str(e)}"
        state["success"] = False
    return state

# Node 3: AI Tailoring
def ai_tailor(state: TailorState) -> TailorState:
    if not state.get("success", True): return state
    
    parsed = state["default_resume"]
    name = parsed.get("contact_info", {}).get("name", "Anmol Kumar").upper()
    email = parsed.get("contact_info", {}).get("email", state["user_email"] or "anmolroy16@gmail.com").lower()
    phone = parsed.get("contact_info", {}).get("phone", "+91-8340316841")

    prompt = f"""INSTRUCTIONS:
Your objective is to generate a professional,compelling resume tailored to the provided job description, maximizing interview chances by integrating best practices in content quality, keyword optimization, measurable achievements, and proper formatting.

If a tool, framework or skill doesn't match the ones mentioned in the Job description but a similar skill is mentioned, replace the tool/skill/framework with that keyword to match the JD. For example, if Tableau is mentioned but the requirement asks for PowerBI, replace it with PowerBI. Be ethical, don't replace if it is not logical.

Guidelines to Follow:

Keyword and Skill Optimization:
- Analyze the job description and identify relevant keywords (hard and soft skills).
- Match at least 80% of the job description’s keywords to align with applicant tracking systems (ATS).
- Prioritize industry-relevant hard skills and soft skills in dedicated sections and throughout bullet points.

Incorporate Measurable Metrics:
- Quantify achievements using the XYZ formula: Accomplished X, measured by Y, by doing Z.
- Include at least five measurable results that clearly demonstrate impact.
- Avoid vague statements; use metrics to highlight value and effectiveness.

Resume Length and Structure:
- Keep the resume between 400-500 words for optimal readability and engagement.
- Maintain a clean, organized structure with clear headings and bullet points.
- Exceptions for roles requiring longer resumes (e.g., academia, federal jobs, C-suite) should be appropriately handled.

Content Quality and Language:
- Eliminate buzzwords, clichés, and pronouns (e.g., “I,” “me,” “my”).
- Use action-oriented, impactful language to emphasize accomplishments over duties.
- Replace generic phrases with specific examples that showcase expertise and success.
- Focus on selling professional experience, skills, and results, not merely summarizing past roles.

Additional Instructions:
- Customize each section (Professional Summary, Experience, Skills, Education) to reflect relevance to the job.
- Ensure consistent formatting, professional fonts, and appropriate use of whitespace.
- Use concise bullet points, each starting with a strong action verb.

Generate the resume in markdown format to be further written to a PDF file. Look at the original JSON resume data to accurately maintain the sections exactly as they were laid out!

CONTEXT:
JOB DESCRIPTION:
{state['job_description'][:4000]}

YOUR ORIGINAL UPLOADED RESUME DATA (THE RAW SOURCE):
{json.dumps(parsed)[:5000]}

OUTPUT FORMAT:
Return a JSON object with this exact structure:
{{
  "markdown": "... (the full highly-optimized markdown resume) ...",
  "matchScore": 0-100,
  "keywordsMatched": ["..."],
  "keywordsMissing": ["..."]
}}

Respond ONLY with valid JSON."""

    llm = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash", 
        temperature=0.7, 
        google_api_key=GEMINI_API_KEY,
        response_mime_type="application/json"
    )
    
    try:
        response = llm.invoke(prompt)
        content = response.content.strip()
        
        # Robust JSON extraction
        content = content.replace("```json", "").replace("```", "").strip()
            
        result = json.loads(content)
        state["tailored_markdown"] = result.get("markdown", "")
        state["match_score"] = result.get("matchScore", 50)
        state["keywords_matched"] = result.get("keywordsMatched", [])
        state["keywords_missing"] = result.get("keywordsMissing", [])
    except Exception as e:
        print(f"AI error: {e}")
        state["tailored_markdown"] = response.content if 'response' in locals() else "AI Generation Failed."
        state["match_score"] = 50
        state["keywords_matched"] = []
        state["keywords_missing"] = []
    
    return state

# Node 4: Save to Supabase DB
def save_history(state: TailorState) -> TailorState:
    if not state.get("success", True): return state
    
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        payload = {
            "user_id": state["user_id"],
            "resume_id": state["resume_id"],
            "job_title": state["job_title"],
            "company": state["company"],
            "platform": state["platform"],
            "job_description": state["job_description"],
            "match_score": state["match_score"],
            "keywords_matched": state["keywords_matched"],
            "keywords_missing": state["keywords_missing"],
            "tailored_json": { "markdown": state["tailored_markdown"] }
        }
        
        supabase.table("tailoring_jobs").insert(payload).execute()
    except Exception as e:
        print(f"Failed to save to Supabase: {e}")
        # We don't fail the workflow if logging fails, return success anyway
    
    return state

# Build the LangGraph
workflow = StateGraph(TailorState)

workflow.add_node("get_user_profile", get_user_profile)
workflow.add_node("get_default_resume", get_default_resume)
workflow.add_node("ai_tailor", ai_tailor)
workflow.add_node("save_history", save_history)

workflow.set_entry_point("get_user_profile")
workflow.add_edge("get_user_profile", "get_default_resume")
workflow.add_edge("get_default_resume", "ai_tailor")
workflow.add_edge("ai_tailor", "save_history")
workflow.add_edge("save_history", END)

tailor_app = workflow.compile()

async def run_tailor_workflow(job_data: Dict[str, Any], auth_token: str) -> Dict[str, Any]:
    initial_state = TailorState(
        auth_token=auth_token,
        user_id="",
        user_email="",
        resume_id=job_data.get("resumeId", ""),
        job_title=job_data.get("jobTitle", job_data.get("title", "Unknown")),
        company=job_data.get("company", "Unknown"),
        platform=job_data.get("platform", "General"),
        job_description=job_data.get("jobDescription", job_data.get("description", "")),
        problem=job_data.get("problem", ""),
        success=True,
        error="",
        match_score=0,
        keywords_matched=[],
        keywords_missing=[],
        tailored_markdown="",
        default_resume={},
        default_resume_name=""
    )
    
    final_state = tailor_app.invoke(initial_state)
    
    if not final_state.get("success", False):
        return {"success": False, "message": final_state.get("error")}
        
    return {
        "success": True,
        "matchScore": final_state["match_score"],
        "keywordsMatched": final_state["keywords_matched"],
        "keywordsMissing": final_state["keywords_missing"],
        # Frontend expects this exact return structure
    }
