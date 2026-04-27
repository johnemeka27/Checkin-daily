import type { Checkin } from "./storage";

const score: Record<string, number> = {
  Great: 5,
  Good: 4,
  Okay: 3,
  Bad: 2,
  Terrible: 1,
};

export function burnoutRisk(data: Checkin[]) {
  if (data.length < 5) return "Not enough data";

  const last7 = data.slice(-7);

  const avg =
    last7.reduce((a, b) => a + (score[b.mood] || 0), 0) / last7.length;

  const lowDays = last7.filter((d) => (score[d.mood] || 0) <= 2).length;

  if (avg <= 2.5 && lowDays >= 3)
    return "⚠️ High burnout risk — take rest";

  if (avg <= 3) return "🧠 Moderate stress detected";

  return "😊 Healthy balance";
}