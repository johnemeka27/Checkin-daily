"use client";

import { useState, useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import { speak } from "@/utils/speech"; // ✅ Make sure to create this utility below

export default function ChatPage() {
  const { checkins, user } = useApp();
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false); // ✅ State for Microphone
  const scrollRef = useRef<HTMLDivElement>(null);

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Voice-to-Text Logic (Mic)
  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice recognition is not supported in this browser.");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  };

  const sendMessage = async (text?: string) => {
    const messageToSend = text || input;
    if (!messageToSend.trim() || loading) return;

    const userMessage = { role: "user", content: messageToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: messageToSend, 
          history: checkins, 
          userName: userName 
        }),
      });

      if (!response.ok) throw new Error("Failed to connect");
      
      const data = await response.json();
      const aiMessage = { role: "assistant", content: data.reply };
      setMessages((prev) => [...prev, aiMessage]);
      
      // ✅ Auto-speak the AI's response (Optional)
      speak(data.reply); 

    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I hit a snag. Try again?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col h-screen bg-[#F7F8FC]">
      {/* Header */}
      <div className="p-5 bg-white border-b flex items-center gap-3">
        <div className="w-10 h-10 bg-[#6C63FF] rounded-full flex items-center justify-center text-white font-bold">✨</div>
        <div>
          <h1 className="font-bold text-sm">Wellbeing AI</h1>
          <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Active</p>
        </div>
      </div>

      {/* Chat Feed */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-10 opacity-50 italic text-sm">
            Hi {userName}, how are you feeling today?
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className="relative group max-w-[85%]">
              <div className={`p-4 rounded-2xl text-sm ${
                m.role === "user" ? "bg-[#6C63FF] text-white rounded-tr-none" : "bg-white text-gray-800 shadow-sm rounded-tl-none"
              }`}>
                {m.content}
              </div>
              
              {/* ✅ Manual Speak Button (Visible on hover/mobile tap) */}
              {m.role === "assistant" && (
                <button 
                  onClick={() => speak(m.content)}
                  className="mt-1 ml-1 text-xs opacity-40 hover:opacity-100 transition-opacity"
                >
                  🔊 Read aloud
                </button>
              )}
            </div>
          </div>
        ))}
        {loading && <p className="text-[10px] text-gray-400 animate-pulse">Assistant is typing...</p>}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t pb-24">
        <div className="flex gap-2">
          {/* ✅ Microphone Button */}
          <button 
            onClick={startListening}
            className={`p-3 rounded-xl transition-colors ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'bg-gray-100 text-gray-500'}`}
          >
            {isListening ? "🛑" : "🎤"}
          </button>

          <input
            className="flex-1 bg-gray-100 p-3 rounded-xl text-sm outline-none focus:ring-1 focus:ring-purple-200 text-gray-900"
            placeholder={`Message ${userName}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button 
            onClick={() => sendMessage()}
            disabled={loading}
            className="bg-[#6C63FF] text-white px-5 rounded-xl text-sm font-bold active:scale-95 transition-transform"
          >
            Send
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
