import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Chat() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // ✅ LOAD messages when page opens
  useEffect(() => {
    const saved = sessionStorage.getItem("chatMessages");
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        { role: "ai", text: "Hello 👋 I’m your AI Twin. How can I help you today?" }
      ]);
    }
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text: input }
    ];

    sessionStorage.setItem("chatMessages", JSON.stringify(updatedMessages));

    setInput("");
    navigate("/loading");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 text-center font-semibold">
        AI Twin
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-xl px-4 py-3 rounded-lg text-sm ${
              msg.role === "user"
                ? "ml-auto bg-black text-white"
                : "mr-auto bg-white border"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t px-4 py-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message AI Twin..."
          className="flex-1 border rounded-lg px-4 py-2"
        />
        <button
          onClick={handleSend}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}
