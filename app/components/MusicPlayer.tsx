
"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [reproduciendo, setReproduciendo] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.25;

    const intentarReproducir = async () => {
      try {
        await audio.play();
      } catch {
        setReproduciendo(false);
      }
    };

    intentarReproducir();

    const iniciarConInteraccion = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", iniciarConInteraccion, {
      once: true,
    });

    return () => {
      window.removeEventListener("pointerdown", iniciarConInteraccion);
    };
  }, []);

  async function alternarMusica() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch {
        setReproduciendo(false);
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/mediterranee-lounge.mp3"
        loop
        preload="auto"
        onPause={() => setReproduciendo(false)}
        onPlay={() => setReproduciendo(true)}
      />

      <button
        type="button"
        onClick={alternarMusica}
        aria-label={reproduciendo ? "Pausar música" : "Reproducir música"}
        title={reproduciendo ? "Pausar música" : "Reproducir música"}
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-[#D6CCBC] bg-[#F3EEE6]/95 text-[#3F5870] shadow-[0_8px_30px_rgba(35,45,55,0.20)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white"
      >
        {reproduciendo ? (
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M9 6v12M15 6v12" />
          </svg>
        ) : (
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
    </>
  );
}
