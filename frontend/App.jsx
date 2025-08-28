import React, { useState, useRef } from "react";
import ChatBubble from "./ChatBubble";
import { sendMessage } from "./api";
import "./styles.css";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "👋 Hi! I’m your Decision Coach. What decision are you facing today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await sendMessage(newMessages);
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", content: "⚠️ Error: " + err.message }]);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="app-container">
      <aside className="sidebar">🤖 Decision AI</aside>
      <main className="chat-container">
        <div className="chat-window">
          {messages.map((m, i) => (
            <ChatBubble key={i} role={m.role} content={m.content} />
          ))}
          {loading && <ChatBubble role="assistant" content="⏳ Thinking..." />}
        </div>
        <div className="input-bar">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your decision question..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </main>
    </div>
  );
}
