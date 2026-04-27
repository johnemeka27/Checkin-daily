export type Checkin = {
  mood: string;
  note?: string;
  date: string; // ISO string
};

/**
 * Get a single check-in for a specific date
 * (used by calendar UI)
 */
export function getCheckinByDate(
  checkins: Checkin[],
  date: string
): Checkin | undefined {
  return checkins.find((c) => {
    return (
      new Date(c.date).toDateString() ===
      new Date(date).toDateString()
    );
  });
}

/**
 * Get all checkins for a date range (optional future use)
 */
export function getCheckinsInRange(
  checkins: Checkin[],
  startDate: string,
  endDate: string
): Checkin[] {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  return checkins.filter((c) => {
    const time = new Date(c.date).getTime();
    return time >= start && time <= end;
  });
}

/**
 * Get mood summary (useful for insights / charts)
 */
export function getMoodStats(checkins: Checkin[]) {
  const stats: Record<string, number> = {};

  checkins.forEach((c) => {
    stats[c.mood] = (stats[c.mood] || 0) + 1;
  });

  return stats;
}