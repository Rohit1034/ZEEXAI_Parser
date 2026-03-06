import { useState } from "react";
import { createSession, uploadAudio, uploadForm, uploadFormText, runComparison } from "../api";
import AudioUpload from "../components/AudioUpload";
import FormUpload from "../components/FormUpload";
import ProgressBar from "../components/ProgressBar";
import ResultsTable from "../components/ResultsTable";

export default function Home() {
  const [sessionId, setSessionId] = useState(null);
  const [step, setStep] = useState("idle"); // idle | uploading_audio | uploading_form | comparing | done | error
  const [audioReady, setAudioReady] = useState(false);
  const [formReady, setFormReady] = useState(false);
  const [results, setResults] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [error, setError] = useState(null);

  const initSession = async () => {
    const { session_id } = await createSession();
    setSessionId(session_id);
    return session_id;
  };

  const handleAudioUpload = async (file) => {
    setError(null);
    setStep("uploading_audio");
    const sid = sessionId || (await initSession());
    try {
      await uploadAudio(sid, file);
      setAudioUrl(URL.createObjectURL(file));
      setAudioReady(true);
      setStep("idle");
    } catch (e) {
      setError("Audio upload or transcription failed. Please try again.");
      setStep("error");
    }
  };

  const handleFormUpload = async (fileOrText, isText = false) => {
    setError(null);
    setStep("uploading_form");
    const sid = sessionId || (await initSession());
    try {
      if (isText) await uploadFormText(sid, fileOrText);
      else await uploadForm(sid, fileOrText);
      setFormReady(true);
      setStep("idle");
    } catch (e) {
      setError("Form parsing failed. Try pasting the form text manually.");
      setStep("error");
    }
  };

  const handleCompare = async () => {
    setStep("comparing");
    try {
      const data = await runComparison(sessionId);
      setResults(data);
      setStep("done");
    } catch (e) {
      setError("Comparison failed. Please try again.");
      setStep("error");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Interview Form Verifier</h1>
      <p className="text-gray-500 mb-8">
        Upload the audio recording and the filled form. We'll tell you what's correct and what's wrong.
      </p>

      <ProgressBar step={step} audioReady={audioReady} formReady={formReady} />

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <AudioUpload
          onUpload={handleAudioUpload}
          loading={step === "uploading_audio"}
          done={audioReady}
        />
        <FormUpload
          onUpload={handleFormUpload}
          loading={step === "uploading_form"}
          done={formReady}
        />
      </div>

      {audioReady && formReady && step !== "comparing" && step !== "done" && (
        <button
          onClick={handleCompare}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700"
        >
          Compare Now →
        </button>
      )}

      {step === "comparing" && (
        <p className="text-center mt-8 text-blue-600 font-medium animate-pulse">
          Comparing form against audio...
        </p>
      )}

      {step === "done" && results && (
        <ResultsTable
          results={results.results}
          summary={results.summary}
          audioUrl={audioUrl}
        />
      )}
    </div>
  );
}
