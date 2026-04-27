import { Checkin } from "./storage";

export function getMoodCounts(data: Checkin[]) {
  const map: any = {};

  data.forEach((c) => {
    map[c.mood] = (map[c.mood] || 0) + 1;
  });

  return map;
}

export function getMostFrequentMood(data: Checkin[]) {
  const counts = getMoodCounts(data);

  return Object.keys(counts).sort(
    (a, b) => counts[b] - counts[a]
  )[0];
}