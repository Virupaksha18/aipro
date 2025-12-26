import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";

export default function SurpriseFinal() {
  const name = sessionStorage.getItem("userName") || "Cutiepie";
  const navigate = useNavigate();

  // 🎵 Music control
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // 🎊 Confetti only once
  useEffect(() => {
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.6 },
    });
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/birthday.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }

    setPlaying(!playing);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-center px-4 relative overflow-hidden">

      {/* 🔊 Music Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50
        bg-white/80 backdrop-blur-md shadow-lg
        w-12 h-12 rounded-full flex items-center justify-center
        text-xl hover:scale-110 transition"
        aria-label="Toggle music"
      >
        {playing ? "🔊" : "🔈"}
      </button>

      {/* 💓 Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 text-pink-400 opacity-70 animate-[float_8s_linear_infinite]"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.6}s`,
            fontSize: "20px",
          }}
        >
          💖
        </span>
      ))}

      {/* 🎉 Bunting */}
      <div className="absolute top-6 text-4xl">
        🎉 🎈 🎉 🎈 🎉
      </div>

      <div className="z-10 animate-fadeUp w-full max-w-xl">

        <h1 className="text-4xl md:text-5xl font-bold text-pink-400">
          Happy Birthday
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-blue-400">
          Paapu 💖
        </h2>

        {/* 🎂 Cake + Candle */}
        <div className="relative mt-10 text-7xl">
          🎂
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl animate-pulse">
            🔥
          </span>
        </div>

        {/* 💌 Message */}
        <p className="mt-6 text-gray-300 max-w-md mx-auto">
          You are special, loved, and unforgettable.
          This was made just for you 💫
        </p>

        <p className="mt-6 text-gray-300 max-w-md mx-auto leading-relaxed">
          I didn’t have the perfect words,
          so I built this instead.
          I hope this makes you smile today
          and always 💖
        </p>

        {/* 🎁 GIFT BOXES */}
        <div className="mt-12 flex justify-center gap-10">

          {/* 🎁 Gift 1 */}
          <div
            onClick={() => navigate("/gift-drawing")}
            className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
          >
            <div className="text-5xl animate-bounce">🎁</div>
            <span className="mt-2 text-sm text-gray-300">
              For You 💫
            </span>
          </div>

          {/* 🎁 Gift 2 */}
         <div
  onClick={() => navigate("/gift-video")}
  className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
>
  <div className="text-5xl animate-bounce">🎁</div>
  <span className="mt-2 text-sm text-gray-300">
    A Special Video 🎥
  </span>
</div>


          {/* 🎁 Gift 3 */}
          <div
  onClick={() => navigate("/gift-letter")}
  className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
>
  <div className="text-5xl animate-bounce">🎁</div>
  <span className="mt-2 text-sm text-gray-300">
    Just a Note ✉️
  </span>
</div>
<div
  onClick={() => navigate("/gift-cake")}
  className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
>
  <div className="text-5xl animate-bounce">🎁</div>
  <span className="mt-2 text-sm text-gray-300">
    Cut the Cake 🎂
  </span>
</div>


        </div>

        {/* 🔊 Hint */}
        {!playing && (
          <p className="mt-6 text-gray-500 text-sm">
            🔊 Tap for music
          </p>
        )}

      </div>
    </div>
  );
}
