"use client";
import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useRouter } from "next/navigation";

const Chatbot = () => {
  const router = useRouter();
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) throw new Error(`Server returned status ${res.status}`);

      const data = await res.json();

      if (data.intent === "projects") router.push("/projects");
      else if (data.intent === "skills") router.push("/skills");
      else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.reply || "No reply from server." },
        ]);
      }
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: `⚠️ Sorry, I couldn't process that request. ${error.message || ""}`,
        },
      ]);
    }

    setInput("");
  };

  return (
    <div>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="chat-btn"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <h3>🤖 Anwel — AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="chat-close">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`chat-bubble ${
                  msg.sender === "user" ? "user" : "bot"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef}></div>
          </div>

          {/* Input Area */}
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend} className="send-btn">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Styles */}
      <style jsx>{`
        /* Floating Chat Button */
        .chat-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          color: white;
          border: none;
          border-radius: 50%;
          padding: 16px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4),
            0 0 20px rgba(56, 189, 248, 0.6);
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 50;
        }
        .chat-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.8);
        }

        /* Chat Window */
        .chat-window {
          position: fixed;
          bottom: 80px;
          right: 24px;
          width: 90%;
          max-width: 420px;
          height: 60vh;
          max-height: 520px;
          background: rgba(15, 23, 42, 0.95);
          border-radius: 20px;
          border: 1px solid rgba(56, 189, 248, 0.2);
          box-shadow: 0 0 40px rgba(34, 211, 238, 0.2),
            0 0 70px rgba(0, 0, 0, 0.7);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          backdrop-filter: blur(10px);
          animation: fadeIn 0.3s ease forwards;
          z-index: 100;
        }

        /* Header */
        .chat-header {
          background: linear-gradient(90deg, #0c316d, #02213f);
          color: #f8fafc;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          font-weight: 600;
          font-size: 14px;
          border-bottom: 1px solid rgba(56, 189, 248, 0.2);
        }

        .chat-close {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .chat-close:hover {
          color: #f8fafc;
        }

        /* Messages */
        .chat-messages {
          flex: 1;
          padding: 14px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          scrollbar-width: thin;
          scrollbar-color: #334155 transparent;
        }

        .chat-bubble {
          padding: 10px 14px;
          border-radius: 16px;
          max-width: 80%;
          word-break: break-word;
          font-size: 14px;
          line-height: 1.5;
          animation: slideUp 0.25s ease;
        }

        .chat-bubble.user {
          align-self: flex-end;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          color: white;
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);
        }

        .chat-bubble.bot {
          align-self: flex-start;
          background: rgba(51, 65, 85, 0.7);
          color: #e2e8f0;
          border: 1px solid rgba(56, 189, 248, 0.15);
        }

        /* Input */
        .chat-input {
          display: flex;
          border-top: 1px solid rgba(56, 189, 248, 0.2);
          background: rgba(15, 23, 42, 0.95);
        }

        .chat-input input {
          flex: 1;
          padding: 10px 12px;
          background: transparent;
          border: none;
          color: #f1f5f9;
          font-size: 14px;
          outline: none;
        }

        .send-btn {
          background: linear-gradient(135deg, #22d3ee, #3b82f6);
          color: white;
          border: none;
          padding: 0 18px;
          cursor: pointer;
          border-radius: 0 12px 12px 0;
          transition: all 0.3s ease;
        }

        .send-btn:hover {
          background: linear-gradient(135deg, #3b82f6, #0ea5e9);
        }

        /* Animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive */
        @media (max-width: 600px) {
          .chat-window {
            right: 12px;
            bottom: 70px;
            height: 65vh;
          }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
