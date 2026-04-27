"use client";

export default function MoodButton({
  emoji,
  label,
  selected,
  onClick,
}: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center text-sm ${
        selected ? "scale-110" : ""
      }`}
    >
      <div className="text-2xl">{emoji}</div>
      <span className="text-xs text-gray-300">{label}</span>
    </button>
  );
}