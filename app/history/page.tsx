"use client";

import { useState } from "react";
import Calendar from "@/components/Calendar";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";

// Helper to match colors to moods for the sidebar
const moodColors: Record<string, string> = {
  Great: "border-[#4ADE80]",
  Good: "border-[#A3E635]",
  Okay: "border-[#FACC15]",
  Bad: "border-[#FB923C]",
  Terrible: "border-[#F87171]",
};

const moodEmojis: Record<string, string> = {
  Great: "😊",
  Good: "🙂",
  Okay: "😐",
  Bad: "😟",
  Terrible: "😫",
};

export default function History() {
  const { checkins } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Search for an entry that matches the selected calendar day
  const selectedEntry = checkins.find((c: any) => {
    const d = new Date(c.date);
    return (
      d.getDate() === selectedDate.getDate() &&
      d.getMonth() === selectedDate.getMonth() &&
      d.getFullYear() === selectedDate.getFullYear()
    );
  });

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="p-5 pb-24 space-y-6 bg-[#F7F8FC] min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-900">History</h1>
        <button className="text-gray-400 p-2 hover:bg-white rounded-full transition shadow-sm">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4.5h18m-18 5h18m-18 5h18m-18 5h18" />
          </svg>
        </button>
      </div>

      {/* Calendar Section */}
      <div className="card">
        <Calendar 
          data={checkins} 
          onSelectDate={(date: Date) => setSelectedDate(date)} 
        />
      </div>

      {/* Entry Detail Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-sm font-bold text-gray-700">{formattedDate}</h2>
          <button className="text-gray-400 text-xl hover:text-gray-600 transition">⋮</button>
        </div>

        {selectedEntry ? (
          <div className={`card border-l-4 transition-all ${moodColors[selectedEntry.mood] || 'border-gray-200'}`}> 
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">
                {moodEmojis[selectedEntry.mood] || "😶"}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-tight text-gray-400">Mood</p>
                <p className="text-sm font-bold text-gray-800">{selectedEntry.mood}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed italic">
              "{selectedEntry.note || "No notes written for this day."}"
            </p>
          </div>
        ) : (
          <div className="card border-dashed border-2 border-gray-200 bg-transparent flex flex-col items-center py-12 text-gray-400">
            <span className="text-3xl mb-2">📭</span>
            <p className="text-sm">No check-in recorded</p>
            <p className="text-[10px] uppercase mt-1">Tap a date to view logs</p>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
