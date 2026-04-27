export const therapists = [
  {
    id: 1,
    name: "Dr. Sarah",
    specialties: ["😔"],
    focus: "Depression & emotional support",
  },
  {
    id: 2,
    name: "Dr. John",
    specialties: ["😐"],
    focus: "Stress & burnout",
  },
];

export function matchTherapist(profile: any) {
  if (!profile) return null;

  if (profile.negativityScore > 60) {
    return therapists[0];
  }

  return therapists.find((t) =>
    t.specialties.includes(profile.dominantMood)
  );
}