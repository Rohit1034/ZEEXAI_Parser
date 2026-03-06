import os
import httpx
from supabase import create_client

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_KEY")
)

# Supabase PostgREST and Storage terminate HTTP/2 connections mid-request.
# gotrue (auth) needs h2 installed so we can't uninstall it, but we can
# replace the PostgREST / Storage httpx sessions with HTTP/1.1-only clients.
def _force_http1(obj):
    for attr in ("session", "_session", "http_client", "_http_client"):
        session = getattr(obj, attr, None)
        if isinstance(session, httpx.Client):
            replacement = httpx.Client(
                base_url=str(session.base_url),
                headers=dict(session.headers),
                timeout=30.0,
                http2=False,
            )
            setattr(obj, attr, replacement)
            try:
                session.close()
            except Exception:
                pass
            return

_force_http1(supabase.postgrest)
_force_http1(supabase.storage._client)

