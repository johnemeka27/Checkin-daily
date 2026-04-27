"use client";

import WeeklySummary from "@/components/WeeklySummary";
import MoodChart from "@/components/MoodChart";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";

export default function Insights() {
  const { checkins } = useApp();

  // Pattern Logic: Finding the most frequent mood
  const moodCounts: Record<string, number> = {};
  checkins.forEach((c) => {
    moodCounts[c.mood] = (moodCounts[c.mood] || 0) + 1;
  });
  const topMood = Object.keys(moodCounts).reduce((a, b) => 
    moodCounts[a] > moodCounts[b] ? a : b, "Good"
  );

  return (
    <main className="p-5 pb-24 space-y-6 bg-[#F7F8FC] min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900">Insights</h1>
      
      <WeeklySummary />

      {/* Patterns Section - New */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Patterns</h3>
        
        <div className="card border-l-4 border-[#6C63FF]">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl">📊</span>
            <p className="font-bold text-sm text-gray-800">Frequent State</p>
          </div>
          <p className="text-sm text-gray-500">
            You've felt <span className="text-[#6C63FF] font-bold">{topMood}</span> most often this week. 
            Keep tracking to see long-term trends!
          </p>
        </div>

        <div className="card border-l-4 border-pink-400">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl">🌙</span>
            <p className="font-bold text-sm text-gray-800">Evening Vibes</p>
          </div>
          <p className="text-sm text-gray-500">
            You tend to record your moods later in the day. Reflecting before bed can help improve sleep quality.
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Mood Trends</h3>
        <MoodChart checkins={checkins} />
      </div>

      <BottomNav />
    </main>
  );
}
