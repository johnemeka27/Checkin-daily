"use client";

import { useState } from "react";

interface Checkin {
  mood: string;
  date: string;
}

// 1. Added onSelectDate to the interface
interface CalendarProps {
  data: Checkin[];
  onSelectDate?: (date: Date) => void; 
}

const colors: Record<string, string> = {
  Great: "bg-green-400",
  Good: "bg-lime-400",
  Okay: "bg-yellow-400",
  Bad: "bg-orange-400",
  Terrible: "bg-red-400",
};

export default function Calendar({ data, onSelectDate }: CalendarProps) {
  const [current, setCurrent] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const getCheckinByDate = (d: number) => {
    return data.find((c) => {
      const entryDate = new Date(c.date);
      return (
        entryDate.getFullYear() === year &&
        entryDate.getMonth() === month &&
        entryDate.getDate() === d
      );
    });
  };

  // 2. Helper to handle clicks
  const handleDayClick = (day: number) => {
    if (onSelectDate) {
      const clickedDate = new Date(year, month, day);
      onSelectDate(clickedDate);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-2">
      <div className="flex justify-between items-center mb-6 px-2">
        <button onClick={() => setCurrent(new Date(year, month - 1, 1))}>←</button>
        <h2 className="font-bold text-sm">
          {current.toLocaleString("default", { month: "long" })} {year}
        </h2>
        <button onClick={() => setCurrent(new Date(year, month + 1, 1))}>→</button>
      </div>

      <div className="grid grid-cols-7 text-[10px] text-gray-400 font-bold mb-4">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="text-center">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-4 text-center text-xs">
        {days.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`}></div>;

          const entry = getCheckinByDate(day);

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)} // 3. Click trigger
              className="flex flex-col items-center group active:scale-95 transition"
            >
              <span className="mb-1 text-gray-700 font-medium group-hover:text-[#6C63FF]">
                {day}
              </span>
              <div
                className={`w-1.5 h-1.5 rounded-full 
                  ${entry ? colors[entry.mood] : "bg-gray-100"}
                `}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
