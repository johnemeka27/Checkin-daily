"use client";

import { useEffect, useState } from "react";

export default function MoodChart({ checkins }: { checkins: any[] }) {
  // Use a state to handle hydration - this ensures the chart only 
  // renders its "real" heights once it's on the client.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Helper to get real mood data for the bars
  const getMoodHeight = (dayName: string) => {
    // For now, let's use a stable calculation or default
    // Once you have real data logic, replace '30' with a real mood value
    return 40; 
  };

  if (!mounted) {
    // Return a skeleton or empty div with the same structure during SSR
    return <div className="flex items-end justify-between h-40 gap-1 px-2" />;
  }

  return (
    <div className="flex items-end justify-between h-40 gap-1 px-2">
      {days.map((day) => {
        const height = getMoodHeight(day);
        
        return (
          <div key={day} className="flex flex-col items-center flex-1 gap-2">
            <div 
              className="w-full bg-green-400 rounded-t-lg transition-all duration-500" 
              style={{ height: `${height}%` }} // Using a stable number
            />
            <span className="text-[10px] text-gray-400 font-medium">{day}</span>
          </div>
        );
      })}
    </div>
  );
}
