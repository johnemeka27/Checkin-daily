"use client";

import { useApp } from "@/context/AppContext";

export default function WeeklySummary() {
  const { checkins } = useApp();

  // Helper to count specific moods
  const counts = {
    Great: checkins.filter(c => c.mood === 'Great').length,
    Good: checkins.filter(c => c.mood === 'Good').length,
    Okay: checkins.filter(c => c.mood === 'Okay').length,
    Bad: checkins.filter(c => c.mood === 'Bad').length,
  };

  return (
    <div className="card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Overall Mood</p>
          <h2 className="text-3xl font-bold text-gray-900">Good</h2>
          <p className="text-xs text-gray-500">Based on last 7 days</p>
        </div>

        {/* Circular Progress Ring */}
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="40" cy="40" r="34" stroke="#F3F4F6" strokeWidth="8" fill="transparent" />
            <circle cx="40" cy="40" r="34" stroke="#A3E635" strokeWidth="8" 
              strokeDasharray="213.6" strokeDashoffset="50" strokeLinecap="round" fill="transparent" 
              className="transition-all duration-1000" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-2xl">🙂</div>
        </div>
      </div>

      {/* Mood Breakdown Grid (Matches Bottom of Screen 4) */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 p-3 rounded-2xl flex items-center gap-3">
          <span className="text-lg">😊</span>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Great</p>
            <p className="text-sm font-bold">{counts.Great} days</p>
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-2xl flex items-center gap-3 border-l-4 border-lime-400">
          <span className="text-lg">🙂</span>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Good</p>
            <p className="text-sm font-bold">{counts.Good} days</p>
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-2xl flex items-center gap-3">
          <span className="text-lg">😐</span>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Okay</p>
            <p className="text-sm font-bold">{counts.Okay} days</p>
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-2xl flex items-center gap-3">
          <span className="text-lg">😟</span>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Bad</p>
            <p className="text-sm font-bold">{counts.Bad} days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
