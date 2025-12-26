import { useNavigate } from "react-router-dom";

export default function SurpriseIntro() {
  const navigate = useNavigate();
  const name = sessionStorage.getItem("userName") || "Cutiepie";
  const now = new Date();
const isUnlocked =
  now.getHours() === 0 && now.getMinutes() >= 0;


  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center px-4 relative overflow-hidden">

      {/* floating hearts */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        💖 💛 💜 💖 💛
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
        <h1 className="text-2xl font-bold text-pink-600">
          Your Special Day is Almost Here 💕
        </h1>

        <p className="mt-4 text-gray-600">
          Just a little more…  
          A small gift for my favorite person ❤️
        </p>

        <button
          onClick={() => navigate("/surprise-loading")}
          className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500
          text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          🎉 For you →
        </button>
      </div>
    </div>
  );
}
