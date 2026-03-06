# Interview Form Verifier

A full-stack prototype that verifies whether an interview form was filled correctly by comparing it against a timestamped audio transcription.

## Stack

| Layer | Tech |
|---|---|
| Backend | Python + FastAPI |
| Frontend | React + Vite + Tailwind CSS |
| Database / Storage | Supabase |
| Audio Transcription | AssemblyAI |
| AI Comparison | Anthropic Claude |

## How It Works

1. Interviewer uploads the audio recording of the interview
2. Interviewer uploads the filled form (PDF, image, or paste text)
3. AssemblyAI transcribes the audio with speaker diarization and timestamps
4. Claude extracts structured fields from the form
5. Claude compares each form field against what was actually said in the audio
6. The app displays a field-by-field report with ✅/❌ and clickable timestamps

---

## Setup

### 1. Supabase

1. Create a new Supabase project
2. Run `supabase_schema.sql` in the SQL editor
3. Create two storage buckets: `audio-files` (public) and `form-files` (public)
4. Copy your project URL and service role key

### 2. Backend

```bash
cd backend

# Fill in your keys
cp .env .env.local  # or edit .env directly

# Install dependencies
pip install -r requirements.txt

# Run locally
uvicorn main:app --reload --port 8000
```

**Required `.env` values:**

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
ASSEMBLYAI_API_KEY=your_assemblyai_key
ANTHROPIC_API_KEY=your_anthropic_key
```

> **Windows/Linux note:** For image-based form parsing (OCR), install Tesseract:
> - Windows: [https://github.com/UB-Mannheim/tesseract/wiki](https://github.com/UB-Mannheim/tesseract/wiki)
> - Linux: `apt install tesseract-ocr`
> - macOS: `brew install tesseract`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and calls the backend at `http://localhost:8000`.

---

## Deployment

### Backend → Railway

1. Push `/backend` to a GitHub repo
2. Connect repo to Railway — it auto-detects Python
3. Add all `.env` variables in the Railway dashboard
4. The `Procfile` configures the start command automatically

### Frontend → Vercel

1. Push `/frontend` to GitHub
2. Import to Vercel
3. Set environment variable `VITE_API_BASE_URL` to your Railway backend URL
4. Deploy

---

## Project Structure

```
/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── Procfile
│   ├── .env
│   ├── routers/
│   │   ├── audio.py       # POST /api/audio/upload
│   │   ├── form.py        # POST /api/form/upload, /api/form/text
│   │   ├── compare.py     # POST /api/compare/
│   │   └── session.py     # POST /api/session/create, GET /api/session/{id}
│   └── services/
│       ├── assemblyai_service.py
│       ├── claude_service.py
│       ├── form_parser.py
│       └── supabase_client.py
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── api/index.js
│       ├── components/
│       │   ├── AudioUpload.jsx
│       │   ├── FormUpload.jsx
│       │   ├── ResultsTable.jsx
│       │   ├── AudioPlayer.jsx
│       │   └── ProgressBar.jsx
│       └── pages/
│           ├── Home.jsx
│           └── Results.jsx
└── supabase_schema.sql
```
