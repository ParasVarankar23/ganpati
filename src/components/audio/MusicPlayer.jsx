"use client";

import { useEffect, useRef } from "react";

export default function MusicPlayer({ play }) {
  const bellRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => {
    if (!play) return;

    const bell = bellRef.current;
    const music = musicRef.current;

    if (!bell || !music) return;

    bell.volume = 0.6;
    music.volume = 0.4;

    // Play bell first
    bell.play().catch(() => {});

    // After bell ends, start Ganpati music
    const handleBellEnd = () => {
      music.play().catch(() => {});
    };

    bell.addEventListener("ended", handleBellEnd);

    return () => {
      bell.removeEventListener("ended", handleBellEnd);
    };
  }, [play]);

  return (
    <>
      {/* Temple Bell */}
      <audio
        ref={bellRef}
        src="/audio/bell.mp3"
        preload="auto"
      />

      {/* Background Music */}
      <audio
        ref={musicRef}
        src="/audio/ganpati.mp3"
        loop
        autoPlay
        preload="auto"
      />
    </>
  );
}