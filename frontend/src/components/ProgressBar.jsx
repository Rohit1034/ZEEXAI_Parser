const STEPS = ["Upload Audio", "Transcribing", "Upload Form", "Parsing", "Comparing", "Done"];

export default function ProgressBar({ step, audioReady, formReady }) {
  const activeIndex =
    step === "uploading_audio" ? 1
    : step === "uploading_form" ? 3
    : step === "comparing" ? 4
    : step === "done" ? 5
    : audioReady && !formReady ? 2
    : formReady && !audioReady ? 2
    : audioReady && formReady ? 4
    : 0;

  return (
    <div className="flex items-center gap-1 mb-6">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center flex-1">
          <div
            className={`text-xs text-center py-1 px-2 rounded-full w-full font-medium transition-all
              ${i <= activeIndex ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"}`}
          >
            {label}
          </div>
          {i < STEPS.length - 1 && (
            <div className={`h-0.5 w-4 ${i < activeIndex ? "bg-blue-600" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}
