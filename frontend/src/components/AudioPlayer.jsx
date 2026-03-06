export default function AudioPlayer({ src, audioRef }) {
  return (
    <div className="mb-4">
      <p className="text-sm text-gray-500 mb-1">
        Click a timestamp in the table to jump to that moment:
      </p>
      <audio ref={audioRef} controls src={src} className="w-full" />
    </div>
  );
}

