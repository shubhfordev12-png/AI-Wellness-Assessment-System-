import React, { useState } from "react";
import "../styles/aiChat.css";
import { sendAIMessage } from "../services/api";

export default function AIChat({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi 👋 I'm your wellness assistant!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setLoading(true);

    try {
      const res = await sendAIMessage({ message: input });

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: res.data.reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "AI not responding 😓" },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="ai-overlay">
      <div className="ai-container">

        {/* HEADER */}
        <div className="ai-header">
          🤖 AI Assistant
          <span onClick={onClose}>✖</span>
        </div>

        {/* MESSAGES */}
        <div className="ai-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`ai-msg ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {loading && <div className="ai-msg ai">Typing...</div>}
        </div>

        {/* INPUT */}
        <div className="ai-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
          />
          <button onClick={handleSend}>Send</button>
        </div>

      </div>
    </div>
  );
}