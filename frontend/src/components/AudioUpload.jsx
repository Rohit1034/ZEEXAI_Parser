import { useState } from "react";

export default function AudioUpload({ onUpload, loading, done }) {
  const [fileName, setFileName] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onUpload(file);
    }
  };

  return (
    <div className={`border-2 border-dashed rounded-xl p-6 text-center ${done ? "border-green-400 bg-green-50" : "border-gray-300"}`}>
      <p className="font-semibold text-lg mb-2">🎙️ Audio Recording</p>
      <p className="text-sm text-gray-500 mb-4">Upload the interview MP3 / WAV file</p>
      <input type="file" accept=".mp3,.wav,.m4a" onChange={handleChange} className="hidden" id="audio-input" />
      <label htmlFor="audio-input" className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
        {loading ? "Transcribing..." : done ? "✅ Transcribed" : "Choose Audio File"}
      </label>
      {fileName && <p className="mt-2 text-xs text-gray-400">{fileName}</p>}
    </div>
  );
}
