const BASE = import.meta.env.VITE_API_BASE_URL;

export const createSession = () =>
  fetch(`${BASE}/api/session/create`, { method: "POST" }).then((r) => r.json());

export const uploadAudio = (sessionId, file) => {
  const fd = new FormData();
  fd.append("session_id", sessionId);
  fd.append("file", file);
  return fetch(`${BASE}/api/audio/upload`, { method: "POST", body: fd }).then((r) => r.json());
};

export const uploadForm = (sessionId, file) => {
  const fd = new FormData();
  fd.append("session_id", sessionId);
  fd.append("file", file);
  return fetch(`${BASE}/api/form/upload`, { method: "POST", body: fd }).then((r) => r.json());
};

export const uploadFormText = (sessionId, text) => {
  const fd = new FormData();
  fd.append("session_id", sessionId);
  fd.append("text", text);
  return fetch(`${BASE}/api/form/text`, { method: "POST", body: fd }).then((r) => r.json());
};

export const runComparison = (sessionId) =>
  fetch(`${BASE}/api/compare/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId }),
  }).then((r) => r.json());

export const getSession = (sessionId) =>
  fetch(`${BASE}/api/session/${sessionId}`).then((r) => r.json());
