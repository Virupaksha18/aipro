import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function GiftDrawing() {
  const [showImage, setShowImage] = useState(false);
  const navigate = useNavigate();

  // ⏳ After image is shown, wait 10 seconds → go back to final page
  useEffect(() => {
    if (showImage) {
      const timer = setTimeout(() => {
        navigate("/surprise-final");
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [showImage, navigate]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      {!showImage ? (
        <video
          src="/drawing.mp4"
          autoPlay
          playsInline
          className="max-w-md rounded-xl"
          onEnded={() => setShowImage(true)}
        />
      ) : (
        <div className="text-center animate-fadeUp">
          <img
            src="/ghibli.jpg"
            alt="Ghibli style"
            className="rounded-xl max-w-md mx-auto"
          />
          <p className="mt-6 text-white text-lg">
            I made this just for you 💖
          </p>

          {/* Optional subtle hint */}
          <p className="mt-2 text-gray-400 text-sm">
            Returning in a moment…
          </p>
        </div>
      )}
    </div>
  );
}
