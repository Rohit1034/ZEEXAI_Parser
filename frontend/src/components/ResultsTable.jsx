import { useRef } from "react";

export default function ResultsTable({ results, summary, audioUrl }) {
  const audioRef = useRef(null);

  const seekTo = (ms) => {
    if (audioRef.current && ms !== null) {
      audioRef.current.currentTime = ms / 1000;
      audioRef.current.play();
    }
  };

  return (
    <div className="mt-8">
      {/* Summary */}
      <div className="flex gap-4 mb-4">
        <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
          ✅ Correct: {summary.correct}
        </div>
        <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
          ❌ Incorrect: {summary.incorrect}
        </div>
        <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-semibold">
          Total: {summary.total}
        </div>
      </div>

      {/* Audio Player */}
      {audioUrl && (
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-1">
            Click a timestamp below to jump to that moment in the audio:
          </p>
          <audio ref={audioRef} controls src={audioUrl} className="w-full" />
        </div>
      )}

      {/* Results Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">Field</th>
              <th className="p-3 border">Form Value</th>
              <th className="p-3 border">Audio Value</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Timestamp</th>
              <th className="p-3 border">Notes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row, i) => (
              <tr key={i} className={row.is_correct ? "bg-green-50" : "bg-red-50"}>
                <td className="p-3 border font-medium">{row.field_name}</td>
                <td className="p-3 border">{row.form_value}</td>
                <td className="p-3 border">{row.audio_value}</td>
                <td className="p-3 border text-center text-xl">
                  {row.is_correct ? "✅" : "❌"}
                </td>
                <td className="p-3 border">
                  {row.timestamp_display ? (
                    <button
                      onClick={() => seekTo(row.timestamp_ms)}
                      className="text-blue-600 underline hover:text-blue-800 font-mono"
                    >
                      {row.timestamp_display}
                    </button>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="p-3 border text-gray-600 text-xs">{row.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
