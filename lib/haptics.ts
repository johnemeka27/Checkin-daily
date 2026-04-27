export function lightHaptic() {
  if (typeof window !== "undefined" && navigator.vibrate) {
    navigator.vibrate(10);
  }
}

export function mediumHaptic() {
  if (typeof window !== "undefined" && navigator.vibrate) {
    navigator.vibrate(20);
  }
}