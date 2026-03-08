import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function AIAssistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [weakTopics, setWeakTopics] = useState(["Data Structures", "Memory Allocation"]); // Sample topics

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages((prev) => [...prev, { role: "bot", text: data.answer }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "bot", text: "Kehak is currently offline. Please try again in 30 seconds." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      <Navbar />
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 p-6 h-[85vh]">
        
        {/* Sidebar: Results Board */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
          <h2 className="text-sky-400 font-bold mb-4 uppercase text-sm tracking-widest">Weakness Analysis</h2>
          <div className="space-y-2">
            {weakTopics.map((topic, i) => (
              <div key={i} className="bg-red-500/10 border border-red-500/20 p-2 rounded-lg text-xs text-red-300">
                ⚠️ Needs Review: {topic}
              </div>
            ))}
          </div>
          <div className="mt-auto text-[10px] text-gray-500 italic">Analyzed by Kehak Neural Engine</div>
        </div>

        {/* Main Chat Area */}
        <div className="md:col-span-3 flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="text-center mt-20 text-gray-500">
                <p className="text-xl">Welcome to Kehak AI</p>
                <p className="text-sm">Ask me about your weak topics to start learning.</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === "user" 
                  ? "bg-sky-600 text-white rounded-tr-none shadow-lg" 
                  : "bg-white/10 text-gray-200 rounded-tl-none border border-white/10"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-sky-400 text-sm animate-pulse italic ml-2">Kehak is preparing your lesson...</div>}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-black/20 border-t border-white/10 flex gap-3">
            <input
              type="text"
              className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 outline-none focus:border-sky-500 transition-all"
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className="bg-sky-500 hover:bg-sky-600 px-8 py-3 rounded-xl font-bold transition-transform active:scale-95 disabled:opacity-50"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}