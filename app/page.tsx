"use client";

import { useState } from "react";
import Link from "next/link";
import MoodSelector from "@/components/MoodSelector";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";
import { getInsights } from "@/utils/insights";
import MoodChart from "@/components/MoodChart";
import { calculateStreak } from "@/utils/streak";

export default function Home() {
  // 1. Pull 'user' from your context
  const { checkins, addCheckin, user } = useApp();

  const [mood, setMood] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const streak = calculateStreak(checkins);

  // 2. Extract the name from metadata or email
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || "there";

  const submit = () => {
    if (!mood) return;

    addCheckin({
      mood,
      note,
      date: new Date().toISOString(),
      user_id: user?.id, // 3. Link the check-in to the logged-in user
    });

    setMood(null);
    setNote("");
    setSaved(true);

    if (typeof window !== "undefined" && navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  if (saved) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F7F8FC]">
        <div className="card text-center max-w-sm w-full py-10">
          <div className="text-5xl mb-4">💜</div>
          <h1 className="text-xl font-bold mb-2 text-gray-900">Saved!</h1>
          <p className="text-sm text-gray-500 mb-8">
            Your daily moment of reflection <br /> has been logged securely.
          </p>
          <button
            onClick={() => setSaved(false)}
            className="text-[#6C63FF] font-bold text-sm hover:underline"
          >
            Back to Home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-5 pb-24 space-y-6 bg-[#F7F8FC] min-h-screen">
      <div className="flex justify-between items-start pt-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 capitalize">
            Good evening, {displayName} 👋
          </h1>
          <p className="text-gray-500 text-sm font-medium">How was your day?</p>
        </div>
        <div className="bg-white px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 border border-orange-50/50">
          <span className="text-sm">🔥</span>
          <span className="text-xs font-bold text-orange-600">{streak}</span>
        </div>
      </div>

      <div className="card space-y-6">
        <MoodSelector value={mood} onChange={setMood} />
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#6C63FF]">
            <span className="text-sm">📝</span>
            <p className="text-xs font-bold uppercase tracking-wider">Want to add a note?</p>
          </div>
          <textarea
            className="w-full p-4 bg-gray-50 rounded-2xl text-sm border-none focus:ring-2 focus:ring-purple-100 min-h-[100px] transition-all"
            placeholder="Write anything... (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          <button
            onClick={submit}
            disabled={!mood}
            className={`w-full py-4 rounded-2xl text-white font-bold transition-all shadow-lg
              ${mood ? "bg-[#6C63FF] shadow-indigo-100 active:scale-[0.98]" : "bg-gray-300 cursor-not-allowed"}
            `}
          >
            Check-in
          </button>
          <p className="text-center text-[10px] text-gray-400 flex items-center justify-center gap-1">
            <span>🔒</span> Only you can see your entries
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Weekly Trends</h3>
        <MoodChart checkins={checkins} />
      </div>

      <div className="card bg-indigo-50/30 border-indigo-100">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">💡</span>
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900">Daily Insight</h2>
        </div>
        <p className="text-sm text-indigo-900/80 leading-relaxed font-medium">
          {getInsights(checkins)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link href="/chat" className="card flex flex-col items-center justify-center py-6 hover:bg-gray-50 transition-colors">
          <span className="text-2xl mb-2">💬</span>
          <span className="text-xs font-bold text-gray-800">Talk to AI</span>
        </Link>
        <Link href="/care" className="card flex flex-col items-center justify-center py-6 hover:bg-gray-50 transition-colors">
          <span className="text-2xl mb-2">🧑‍⚕️</span>
          <span className="text-xs font-bold text-gray-800">Find Therapist</span>
        </Link>
      </div>

      <BottomNav />
    </main>
  );
}
