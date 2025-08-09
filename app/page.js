"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user's message immediately
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();

      const aiMessage = { role: "assistant", content: data.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error: could not connect to AI." },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif", background: "#fff", height: "100vh" }}>
      <h1 style={{ color: "#000" }}>Relationship Mentor AI</h1>
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px",
          height: "300px",
          overflowY: "auto",
          marginBottom: "10px",
          background: "#f9f9f9", // light gray chat background
          color: "#000"
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: "10px",
              textAlign: msg.role === "user" ? "right" : "left",
              color: "#000"
            }}
          >
            <b>{msg.role === "user" ? "You" : "AI"}:</b> {msg.content}
          </div>
        ))}
        {loading && <div style={{ color: "#555" }}><i>AI is typing...</i></div>}
      </div>
  
      <input
        style={{
          width: "80%",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          color: "#000",
          background: "#fff"
        }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button
        onClick={sendMessage}
        style={{
          padding: "8px 12px",
          marginLeft: "8px",
          cursor: "pointer",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: "4px"
        }}
      >
        Send
      </button>
    </main>
  );
  
}
