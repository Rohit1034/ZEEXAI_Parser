from fastapi import APIRouter, UploadFile, File, Form
from services.supabase_client import supabase
from services.form_parser import extract_text_from_file
from services.claude_service import parse_form_fields

router = APIRouter()

@router.post("/upload")
async def upload_form(session_id: str = Form(...), file: UploadFile = File(...)):
    file_bytes = await file.read()

    # Extract raw text
    raw_text = extract_text_from_file(file_bytes, file.content_type)

    # Parse fields using Claude
    parsed_fields = parse_form_fields(raw_text)

    # Save to DB
    supabase.table("forms").insert({
        "session_id": session_id,
        "raw_text": raw_text,
        "parsed_fields": parsed_fields
    }).execute()

    supabase.table("sessions").update({"status": "form_ready"}).eq("id", session_id).execute()

    return {"status": "success", "fields": parsed_fields}

@router.post("/text")
async def upload_form_text(session_id: str = Form(...), text: str = Form(...)):
    """For manually typed/pasted form content"""
    parsed_fields = parse_form_fields(text)
    supabase.table("forms").insert({
        "session_id": session_id,
        "raw_text": text,
        "parsed_fields": parsed_fields
    }).execute()
    supabase.table("sessions").update({"status": "form_ready"}).eq("id", session_id).execute()
    return {"status": "success", "fields": parsed_fields}
