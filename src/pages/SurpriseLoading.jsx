import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SurpriseLoading() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/surprise-final");
    }, 3000);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center animate-pulse">
        <h2 className="text-xl font-semibold text-pink-600">
          Loading something special…
        </h2>
        <p className="mt-4 text-2xl">
          🎂 ✨ 🎁 💖
        </p>
      </div>
    </div>
  );
}
