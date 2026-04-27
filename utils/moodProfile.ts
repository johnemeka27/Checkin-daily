export function buildMoodProfile(history: any[]) {
  if (!history || history.length === 0) {
    return { dominantMood: "Neutral", negativityScore: 0 };
  }

  const counts: Record<string, number> = {};
  let negativeCount = 0;

  history.forEach((entry) => {
    counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    if (["Bad", "Terrible"].includes(entry.mood)) negativeCount++;
  });

  const dominantMood = Object.keys(counts).reduce((a, b) => 
    counts[a] > counts[b] ? a : b
  );

  return {
    dominantMood,
    negativityScore: Math.round((negativeCount / history.length) * 100),
  };
}
