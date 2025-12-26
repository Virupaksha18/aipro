import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function GiftCake() {
  const navigate = useNavigate();

  const [candleLit, setCandleLit] = useState(false);
  const [candleBlown, setCandleBlown] = useState(false);
  const [slices, setSlices] = useState(6);

  // After cake is fully cut
  useEffect(() => {
    if (candleBlown && slices === 0) {
      setTimeout(() => {
        navigate("/surprise-final");
      }, 4000);
    }
  }, [candleBlown, slices, navigate]);

  const cutCake = () => {
    if (candleBlown && slices > 0) {
      setSlices(slices - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff5f7] flex flex-col items-center justify-center px-6 text-center">

      <h1 className="text-3xl font-bold text-pink-600">
        Birthday Time 🎂
      </h1>

      {/* Cake */}
      <div
        onClick={cutCake}
        className={`mt-10 select-none ${
          candleBlown ? "cursor-pointer" : "cursor-default"
        }`}
      >
        <div className="relative text-[120px]">
          🎂

          {/* Candle */}
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-3xl">
            🕯️
          </span>

          {/* Flame */}
          {candleLit && !candleBlown && (
            <span className="absolute -top-10 left-1/2 -translate-x-1/2
              text-2xl animate-pulse">
              🔥
            </span>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8">

        {!candleLit && (
          <button
            onClick={() => setCandleLit(true)}
            className="bg-yellow-400 px-6 py-2 rounded-full font-semibold"
          >
            🔥 Light the candle
          </button>
        )}

        {candleLit && !candleBlown && (
          <button
            onClick={() => setCandleBlown(true)}
            className="bg-blue-400 px-6 py-2 rounded-full font-semibold"
          >
            💨 Blow the candle
          </button>
        )}

        {candleBlown && slices > 0 && (
          <p className="mt-4 text-gray-700">
            Now cut the cake 🍰
          </p>
        )}

        {candleBlown && slices === 0 && (
          <p className="mt-6 text-pink-600 font-semibold text-lg animate-fadeUp">
            Cake cut! Make a wish 💖✨
          </p>
        )}
      </div>

      {/* Slice counter */}
      {candleBlown && slices > 0 && (
        <p className="mt-4 text-gray-600">
          Slices remaining: <b>{slices}</b>
        </p>
      )}

    </div>
  );
}
