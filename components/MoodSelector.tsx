// Inside MoodSelector.tsx
const moods = [
  { label: "Great", emoji: "😊", color: "text-green-500" },
  { label: "Good", emoji: "🙂", color: "text-lime-500" },
  { label: "Okay", emoji: "😐", color: "text-yellow-500" },
  { label: "Bad", emoji: "😟", color: "text-orange-500" },
  { label: "Terrible", emoji: "😫", color: "text-red-500" },
];

export default function MoodSelector({ value, onChange }) {
  return (
    <div className="flex justify-between gap-2">
      {moods.map((m) => (
        <button
          key={m.label}
          onClick={() => onChange(m.label)}
          className={`flex flex-col items-center flex-1 p-2 rounded-xl transition
            ${value === m.label ? "bg-gray-100 scale-105" : "opacity-50"}
          `}
        >
          <span className="text-3xl mb-1">{m.emoji}</span>
          <span className="text-[10px] font-medium">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
