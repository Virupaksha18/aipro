import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GiftLetter() {
  const navigate = useNavigate();

  const lines = [
    "Dear Paapu,",
    "",
    "I tried to find the perfect words,",
    "but no sentence felt enough.",
    "",
    "So instead, I built this.",
    "",
    "Because you deserve effort,",
    "you deserve time,",
    "and you deserve something made just for you.",
    "",
    "Thank you for being you.",
    "For your smile, your kindness,",
    "and for simply existing.",
    "",
    "I hope today reminds you",
    "how special you truly are.",
    "",
    "Happy Birthday 🤍",
    "",
    "— From me"
  ];

  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setVisibleLines((prev) => [...prev, lines[i]]);
      i++;

      if (i === lines.length) {
        clearInterval(interval);
        setTimeout(() => {
          navigate("/surprise-final");
        }, 8000);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6
      bg-gradient-to-b from-[#2b1d14] to-[#1a120c]">

      {/* 📜 Burnt Paper */}
      <div
        className="burnt-paper max-w-xl w-full p-8 md:p-12
        text-gray-800 text-lg leading-relaxed
        shadow-2xl rounded-2xl animate-fadeUp"
      >
        <div className="space-y-3 font-['Dancing_Script'] relative">
          {visibleLines.map((line, index) => (
            <p key={index} className="animate-fadeUp">
              {line || <span>&nbsp;</span>}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
