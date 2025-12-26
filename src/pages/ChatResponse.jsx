import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ChatResponse() {
  const navigate = useNavigate();

  useEffect(() => {
    const messages = JSON.parse(sessionStorage.getItem("chatMessages")) || [];
    const count = Number(sessionStorage.getItem("chatCount") || 0);

    // 🎉 Surprise after 3 replies
    if (count >= 2) {
      navigate("/surprise-intro");
      return;
    }

    const replies = [
      "I can help answer questions and have thoughtful conversations 😊",
      "I’m designed to understand emotions and respond naturally.",
      "Processing complete 🤖"
    ];

    const updatedMessages = [
      ...messages,
      { role: "ai", text: replies[count] }
    ];

    sessionStorage.setItem("chatMessages", JSON.stringify(updatedMessages));
    sessionStorage.setItem("chatCount", count + 1);

    // Return to chat AFTER saving message
    setTimeout(() => {
      navigate("/chat");
    }, 600);
  }, [navigate]);

  return null;
}
