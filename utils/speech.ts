export const speak = (text: string) => {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    // Stop any current speaking
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set a calm, professional tone
    utterance.pitch = 1;
    utterance.rate = 0.9; // Slightly slower for a "therapist" feel
    
    window.speechSynthesis.speak(utterance);
  } else {
    alert("Speech is not supported in this browser.");
  }
};
