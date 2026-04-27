"use client";

import { useApp } from "@/context/AppContext";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";


export default function AIPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");

  const send = async () => {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages((m) => [
      ...m,
      userMsg,
      { role: "ai", content: data.reply },
    ]);

    setInput("");
  };

  return (
    <main className="p-4 pb-24 space-y-4">

      <h1 className="text-lg font-semibold">AI Support</h1>

      <div className="space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl text-sm ${
              m.role === "user"
                ? "bg-[#6C63FF] text-white"
                : "bg-gray-100"
            }`}
          >
            {m.content}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 p-3 bg-gray-100 rounded-xl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={send} className="btn-primary px-4">
          Send
        </button>
      </div>

      <BottomNav />
    </main>
  );
}