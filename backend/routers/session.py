from fastapi import APIRouter
from services.supabase_client import supabase
import uuid

router = APIRouter()

@router.post("/create")
def create_session():
    session_id = str(uuid.uuid4())
    supabase.table("sessions").insert({"id": session_id, "status": "pending"}).execute()
    return {"session_id": session_id}

@router.get("/{session_id}")
def get_session(session_id: str):
    session = supabase.table("sessions").select("*").eq("id", session_id).single().execute()
    transcript = supabase.table("transcripts").select("*").eq("session_id", session_id).maybe_single().execute()
    form = supabase.table("forms").select("*").eq("session_id", session_id).maybe_single().execute()
    results = supabase.table("comparison_results").select("*").eq("session_id", session_id).maybe_single().execute()
    return {
        "session": session.data,
        "transcript": transcript.data,
        "form": form.data,
        "results": results.data
    }
