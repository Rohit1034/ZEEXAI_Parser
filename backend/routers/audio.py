from fastapi import APIRouter, UploadFile, File, Form
from services.supabase_client import supabase
from services.assemblyai_service import transcribe_audio
import uuid

router = APIRouter()

@router.post("/upload")
async def upload_audio(session_id: str = Form(...), file: UploadFile = File(...)):
    # Read file bytes
    file_bytes = await file.read()
    file_name = f"{session_id}/{uuid.uuid4()}_{file.filename}"

    # Upload to Supabase Storage (bucket: "audio-files")
    supabase.storage.from_("audio-files").upload(file_name, file_bytes, {"content-type": file.content_type})
    audio_url = supabase.storage.from_("audio-files").get_public_url(file_name)

    # Update session status
    supabase.table("sessions").update({"status": "transcribing"}).eq("id", session_id).execute()

    # Transcribe (blocks until AssemblyAI is done — use background tasks for production)
    result = transcribe_audio(audio_url)

    # Save transcript to DB
    supabase.table("transcripts").insert({
        "session_id": session_id,
        "full_text": result["full_text"],
        "utterances": result["utterances"],
        "audio_url": audio_url
    }).execute()

    supabase.table("sessions").update({"status": "transcript_ready"}).eq("id", session_id).execute()

    return {"status": "success", "utterances_count": len(result["utterances"])}
