-- Run these statements in the Supabase SQL editor

CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  created_at TIMESTAMP DEFAULT NOW(),
  status TEXT DEFAULT 'pending'
);

CREATE TABLE transcripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  full_text TEXT,
  utterances JSONB,
  audio_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  raw_text TEXT,
  parsed_fields JSONB,
  file_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE comparison_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  results JSONB,
  total_fields INT,
  correct_fields INT,
  incorrect_fields INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Storage buckets (create these in the Supabase dashboard):
-- 1. audio-files  (public)
-- 2. form-files   (public)
