"use client";

import React, { useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true" || true;

interface Message {
  role: "user" | "assistant";
  content: string;
  citations?: { page: number; clause: string }[];
}

export default function ChatInterface({ caseId }: { caseId: string }) {
  const [messages, setMessages] = useState<Message[]>([
      { role: "assistant", content: "Hello! I am LexAI. You can ask me questions about the case documents. For example, 'Are there any unlimited indemnity clauses?'" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input } as Message];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const endpoint = USE_MOCK ? `/api/v1/mock/cases/${caseId}/chat?query=${encodeURIComponent(input)}` : `/api/v1/cases/${caseId}/chat?query=${encodeURIComponent(input)}`;
      const res = await fetch(`${API_BASE_URL}${endpoint}`, { method: "POST" });
      const data = await res.json();
      
      setMessages([...newMessages, { role: "assistant", content: data.answer, citations: data.citations }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: "assistant", content: "Error connecting to AI service." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] border border-gray-700 rounded-xl bg-gray-900 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] rounded-lg p-3 ${msg.role === "user" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-200"}`}>
              <p>{msg.content}</p>
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-2 text-xs text-blue-300 font-semibold">
                  Citations: {msg.citations.map(c => `[p.${c.page}: ${c.clause}]`).join(', ')}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
            <div className="flex justify-start">
               <div className="bg-gray-800 text-gray-400 p-3 rounded-lg animate-pulse">LexAI is thinking...</div>
            </div>
        )}
      </div>
      <div className="border-t border-gray-700 p-4 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          placeholder="Ask a legal question..."
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}
