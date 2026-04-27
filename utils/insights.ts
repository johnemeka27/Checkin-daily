export function getInsights(checkins: any[]) {
  if (!checkins.length) {
    return "No data yet. Start checking in daily.";
  }

  const moods = checkins.map((c) => c.mood);

  const count: any = {};
  moods.forEach((m) => {
    count[m] = (count[m] || 0) + 1;
  });

  const topMood = Object.keys(count).reduce((a, b) =>
    count[a] > count[b] ? a : b
  );

  return `You've mostly been feeling ${topMood} recently. Keep tracking your mood for better insights.`;
}