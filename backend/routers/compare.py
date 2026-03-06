from fastapi import APIRouter
from services.supabase_client import supabase
from services.claude_service import compare_form_to_transcript
from pydantic import BaseModel

router = APIRouter()

class CompareRequest(BaseModel):
    session_id: str

@router.post("/")
def run_comparison(body: CompareRequest):
    session_id = body.session_id

    # Fetch transcript and form from DB
    transcript = supabase.table("transcripts").select("*").eq("session_id", session_id).single().execute()
    form = supabase.table("forms").select("*").eq("session_id", session_id).single().execute()

    utterances = transcript.data["utterances"]
    form_fields = form.data["parsed_fields"]

    # Run Claude comparison
    supabase.table("sessions").update({"status": "comparing"}).eq("id", session_id).execute()
    results = compare_form_to_transcript(form_fields, utterances)

    # Calculate summary
    total = len(results)
    correct = sum(1 for r in results if r["is_correct"])
    incorrect = total - correct

    # Save results
    supabase.table("comparison_results").insert({
        "session_id": session_id,
        "results": results,
        "total_fields": total,
        "correct_fields": correct,
        "incorrect_fields": incorrect
    }).execute()

    supabase.table("sessions").update({"status": "done"}).eq("id", session_id).execute()

    return {
        "status": "success",
        "summary": {"total": total, "correct": correct, "incorrect": incorrect},
        "results": results
    }
