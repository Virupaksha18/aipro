import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function GiftVideo() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <video
        src="/special-video.mp4"
        autoPlay
        controls={false}
        playsInline
        className="max-w-md rounded-xl"
        onEnded={() => {
          // small pause before returning
          setTimeout(() => {
            navigate("/surprise-final");
          }, 3000);
        }}
      />
    </div>
  );
}
