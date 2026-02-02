"use client";
import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import type { ChatMessage } from "@nightshift/shared";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";
const socket = io(apiBase, { transports: ["websocket"] });

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [conversationId] = useState<string>(() => crypto.randomUUID());

  useEffect(() => {
    function onUser(msg: ChatMessage) {
      setMessages((m) => [...m, msg]);
    }
    function onAssistant(msg: ChatMessage) {
      setMessages((m) => [...m, msg]);
    }
    socket.on("chat:user_message", onUser);
    socket.on("chat:assistant_message", onAssistant);
    return () => {
      socket.off("chat:user_message", onUser);
      socket.off("chat:assistant_message", onAssistant);
    };
  }, []);

  async function send() {
    const content = inputRef.current?.value?.trim();
    if (!content) return;
    await fetch(`${apiBase}/chat/message`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId, content, language: "en" }),
    });
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-2">NightShift AI</h1>
      <p className="text-slate-300 mb-6">Your Sales Team Never Sleeps. Your Revenue Shouldn't Either.</p>
      <div className="w-full max-w-xl bg-slate-800 rounded-lg p-4 shadow">
        <div className="h-80 overflow-y-auto mb-4 space-y-2">
          {messages.map((m) => (
            <div key={m.id} className={m.role === "user" ? "text-right" : "text-left"}>
              <span className="inline-block px-3 py-2 rounded bg-slate-700">
                {m.role === "assistant" ? "AI: " : "You: "}
                {m.content}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input ref={inputRef} className="flex-1 px-3 py-2 rounded bg-slate-700" placeholder="Ask about treatments, pricing, or book..." />
          <button onClick={send} className="px-4 py-2 rounded bg-sky-500 hover:bg-sky-400">Send</button>
        </div>
      </div>
    </main>
  );
}
