import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const name = sessionStorage.getItem("userName");

  return (
    <div className="min-h-screen flex items-center justify-center
    bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-100 px-6">

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Welcome to AI Twin 👋
        </h1>

        <p className="mt-3 text-lg text-purple-600 font-semibold">
          {name}
        </p>

        <p className="mt-6 text-gray-600 leading-relaxed">
          Your personal AI assistant designed to understand,
          assist, and grow with you.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-purple-50 p-4 rounded-xl">
            🤖 Smart Conversations
          </div>
          <div className="bg-pink-50 p-4 rounded-xl">
            🧠 Emotional Intelligence
          </div>
          <div className="bg-indigo-50 p-4 rounded-xl">
            ⚡ Fast Responses
          </div>
        </div>

        <button
          onClick={() => navigate("/chat")}
          className="mt-10 bg-black text-white px-8 py-3 rounded-xl text-sm hover:scale-105 transition"
        >
          Start Chat
        </button>
      </div>
    </div>
  );
}
