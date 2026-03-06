from dotenv import load_dotenv

load_dotenv()  # must run before any service module is imported

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import audio, form, compare, session

app = FastAPI(title="Interview Form Verifier")

import os as _os
_raw_origins = _os.getenv("ALLOWED_ORIGINS", "*")
_origins = [o.strip() for o in _raw_origins.split(",")] if _raw_origins != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(audio.router, prefix="/api/audio")
app.include_router(form.router, prefix="/api/form")
app.include_router(compare.router, prefix="/api/compare")
app.include_router(session.router, prefix="/api/session")
