import { useEffect } from "react";

export default function BackgroundMusic() {
  useEffect(() => {
    const audio = new Audio("/birthday.mp3");
    audio.loop = true;
    audio.volume = 1;

    const playMusic = () => {
      audio.play().catch(() => {});
      document.removeEventListener("click", playMusic);
    };

    document.addEventListener("click", playMusic);

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return null;
}
