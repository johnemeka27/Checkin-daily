export function calculateStreak(checkins: any[]) {
  if (!checkins.length) return 0;

  const sorted = [...checkins].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );

  let streak = 0;
  let currentDate = new Date();

  for (let i = 0; i < sorted.length; i++) {
    const checkinDate = new Date(sorted[i].date);

    if (
      checkinDate.toDateString() ===
      currentDate.toDateString()
    ) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}