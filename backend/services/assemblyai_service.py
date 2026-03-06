import assemblyai as aai
import os

aai.settings.api_key = os.getenv("ASSEMBLYAI_API_KEY")


def transcribe_audio(audio_url: str) -> dict:
    """
    Transcribe audio from a public URL using AssemblyAI.
    Returns full transcript text + timestamped utterances.
    Speaker A = Interviewer, Speaker B = Interviewee.
    """
    config = aai.TranscriptionConfig(
        speaker_labels=True,
        speakers_expected=2,
        speech_models=["universal-2"]
    )
    transcriber = aai.Transcriber()
    transcript = transcriber.transcribe(audio_url, config=config)

    if transcript.status == aai.TranscriptStatus.error:
        raise Exception(f"AssemblyAI error: {transcript.error}")

    utterances = []
    for u in transcript.utterances:
        utterances.append({
            "speaker": u.speaker,  # "A" or "B"
            "text": u.text,
            "start_ms": u.start,
            "end_ms": u.end,
            "timestamp_display": ms_to_timestamp(u.start)
        })

    return {
        "full_text": transcript.text,
        "utterances": utterances
    }


def ms_to_timestamp(ms: int) -> str:
    seconds = ms // 1000
    minutes = seconds // 60
    seconds = seconds % 60
    return f"{minutes:02d}:{seconds:02d}"
