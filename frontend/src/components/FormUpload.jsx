import { useState } from "react";

export default function FormUpload({ onUpload, loading, done }) {
  const [mode, setMode] = useState("file"); // "file" or "text"
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onUpload(file, false);
    }
  };

  const handleTextSubmit = () => {
    if (text.trim()) onUpload(text, true);
  };

  return (
    <div className={`border-2 border-dashed rounded-xl p-6 ${done ? "border-green-400 bg-green-50" : "border-gray-300"}`}>
      <p className="font-semibold text-lg mb-2">📋 Filled Form</p>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode("file")}
          className={`text-sm px-3 py-1 rounded-full ${mode === "file" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
        >
          Upload File
        </button>
        <button
          onClick={() => setMode("text")}
          className={`text-sm px-3 py-1 rounded-full ${mode === "text" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
        >
          Paste Text
        </button>
      </div>

      {mode === "file" ? (
        <>
          <input type="file" accept=".pdf,.png,.jpg,.jpeg,.txt" onChange={handleFile} className="hidden" id="form-input" />
          <label htmlFor="form-input" className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            {loading ? "Parsing..." : done ? "✅ Parsed" : "Choose Form File"}
          </label>
          {fileName && <p className="mt-2 text-xs text-gray-400">{fileName}</p>}
        </>
      ) : (
        <>
          <textarea
            className="w-full border rounded-lg p-2 text-sm h-28 mb-2"
            placeholder="Paste the form content here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={handleTextSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
          >
            {loading ? "Parsing..." : done ? "✅ Parsed" : "Submit Text"}
          </button>
        </>
      )}
    </div>
  );
}
