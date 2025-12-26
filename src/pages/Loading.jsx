import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Loading() {
  const navigate = useNavigate();

  const steps = [
    "Initializing AI Twin...",
    "Verifying credentials...",
    "Analyzing personality traits...",
    "Personalizing experience...",
  ];

  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev === steps.length - 1) {
          clearInterval(interval);

          // ✅ go back to chat flow, NOT surprise
          setTimeout(() => navigate("/chat-response"), 1200);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6">
      <h1 className="text-2xl font-semibold animate-pulse">
        {steps[stepIndex]}
      </h1>

      <div className="mt-6 w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-green-400 animate-pulse w-full"></div>
      </div>

      <p className="mt-4 text-sm opacity-60">
        AI Twin is preparing your response
      </p>
    </div>
  );
}
