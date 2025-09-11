import React, { useState, useRef, useEffect } from "react";
import ChatBubble from "./ChatBubble";
import DecisionFrameworks from "./DecisionFrameworks";
import { sendMessage } from "./api";
import "./styles.css";

export default function App() {
  const [messages, setMessages] = useState([
    { 
      role: "assistant", 
      content: `# 🧠 Decision Coach Pro

Welcome! I'm your personal decision-making consultant, here to help you navigate life's most important choices with clarity and confidence.

## What I can help you with:
- **Career decisions** (job offers, career changes, education choices)
- **Life transitions** (moving, relationships, major purchases)
- **Business decisions** (investments, partnerships, strategic choices)
- **Personal growth** (goals, habits, lifestyle changes)

## How it works:
I'll analyze your decision using proven frameworks, identify potential biases, and provide a comprehensive evaluation with actionable next steps.

**What decision are you facing today?** 🤔` 
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [decisionType, setDecisionType] = useState("");
  const [showFrameworks, setShowFrameworks] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarOpen && window.innerWidth <= 768) {
        const sidebar = document.querySelector('.sidebar');
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (sidebar && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
          setSidebarOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [sidebarOpen]);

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
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "Should I take this job offer?",
    "Should I buy a house or rent?",
    "Should I start my own business?",
    "Should I go back to school?",
    "Should I move to a new city?",
    "Should I invest in stocks or real estate?"
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
    setSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const handleFrameworkSelect = (framework) => {
    const frameworkMessage = `I'd like to use the ${framework.name} framework to analyze my decision. ${framework.description}`;
    setInput(frameworkMessage);
    setShowFrameworks(false);
    setSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-container">
      <button 
        className="mobile-menu-toggle"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        ☰
      </button>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>🧠 Decision Coach Pro</h2>
          <p>Your AI decision-making consultant</p>
        </div>
        <div className="sidebar-content">
          <button 
            className="frameworks-toggle-btn"
            onClick={() => setShowFrameworks(!showFrameworks)}
          >
            🧠 Decision Frameworks
          </button>
          
          {showFrameworks ? (
            <DecisionFrameworks onFrameworkSelect={handleFrameworkSelect} />
          ) : (
            <>
              <h3>Quick Questions</h3>
              <div className="quick-questions">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="quick-question-btn"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </>
          )}
          
          <div className="sidebar-footer">
            <p>💡 <strong>Tip:</strong> Be specific about your situation for better analysis</p>
          </div>
        </div>
      </aside>
      <main className="chat-container">
        <div className="chat-header">
          <h1>Decision Analysis</h1>
          <div className="chat-stats">
            <span>Messages: {messages.length}</span>
          </div>
        </div>
        <div className="chat-window">
          {messages.map((m, i) => (
            <ChatBubble key={i} role={m.role} content={m.content} />
          ))}
          {loading && (
            <div className="loading-container">
              <ChatBubble role="assistant" content="🧠 Analyzing your decision..." />
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="input-bar">
          <div className="input-container">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Describe your decision in detail... (Shift+Enter for new line)"
              rows="1"
              className="message-input"
            />
            <button 
              onClick={handleSend} 
              disabled={!input.trim() || loading}
              className="send-button"
            >
              {loading ? "⏳" : "🚀"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
