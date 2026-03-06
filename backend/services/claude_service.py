from openai import OpenAI
import json
import os
import re

_client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
)


def _call(prompt: str) -> str:
    response = _client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
    )
    raw = response.choices[0].message.content.strip()
    return re.sub(r"```json|```", "", raw).strip()


def parse_form_fields(raw_text: str) -> list:
    """
    Use Gemini to extract structured field:value pairs from raw form text.
    Returns: [{ field_name, field_value }]
    """
    prompt = f"""You are a form parser. Extract all field names and their filled values from the given form text.
Return ONLY a valid JSON array, no explanation, no markdown backticks.
Format: [{{ "field_name": "Full Name", "field_value": "John Doe" }}]
If a field is blank, use "field_value": "BLANK".

{raw_text}"""
    return json.loads(_call(prompt))


def compare_form_to_transcript(form_fields: list, utterances: list) -> list:
    """
    Use Gemini to cross-verify form fields against timestamped transcript.
    Returns field-by-field verdict with timestamps.
    """
    prompt = f"""FORM FIELDS (filled by interviewer):
{json.dumps(form_fields, indent=2)}

TIMESTAMPED TRANSCRIPT (Speaker A = Interviewer, Speaker B = Interviewee):
{json.dumps(utterances, indent=2)}

Task:
- For each form field, find where it was discussed in the transcript.
- Compare the form value to what the interviewee (Speaker B) actually said.
- Be smart: "27" and "twenty-seven" are the same. Minor spelling differences are acceptable.
- Return ONLY a valid JSON array, no explanation, no markdown backticks.

Output format:
[
  {{
    "field_name": "Full Name",
    "form_value": "Jon Doe",
    "audio_value": "John Doe",
    "is_correct": false,
    "confidence": "high",
    "timestamp_ms": 14200,
    "timestamp_display": "02:22",
    "notes": "Interviewer misspelled the first name"
  }}
]

If a field cannot be found in the audio at all, set:
- "audio_value": "NOT FOUND IN AUDIO"
- "is_correct": false
- "timestamp_ms": null
- "timestamp_display": null"""
    return json.loads(_call(prompt))
