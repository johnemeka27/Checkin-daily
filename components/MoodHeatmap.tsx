"use client";

export default function MoodHeatmap({ checkins }: any) {
  const moodValue: any = {
    "😊": 3,
    "😐": 2,
    "😔": 1,
  };

  const getColor = (value: number) => {
    if (value === 3) return "bg-green-400";
    if (value === 2) return "bg-yellow-400";
    if (value === 1) return "bg-red-400";
    return "bg-gray-200";
  };

  const days = Array.from({ length: 30 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const found = checkins.find(
      (c: any) =>
        new Date(c.date).toDateString() === date.toDateString()
    );

    return {
      date,
      mood: found ? moodValue[found.mood] : 0,
    };
  });

  return (
    <div className="card">
      <h2 className="mb-3 font-medium">Mood Activity</h2>

      <div className="grid grid-cols-10 gap-1">
        {days.map((d, i) => (
          <div
            key={i}
            className={`w-6 h-6 rounded ${getColor(d.mood)}`}
            title={d.date.toDateString()}
          />
        ))}
      </div>
    </div>
  );
}