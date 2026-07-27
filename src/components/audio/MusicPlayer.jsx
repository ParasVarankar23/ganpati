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

    bell.volume = 0.1;
    music.volume = 0.9;

    const startPlayback = async () => {
      try {
        await bell.play();
      } catch {
        // Browsers block autoplay until the first user interaction.
      }
    };

    const handleBellEnd = () => {
      window.setTimeout(() => {
        music.play().catch(() => {});
      }, 10);
    };

    const handleUserInteraction = async () => {
      try {
        await bell.play();
      } catch {
        // Ignore if playback is still blocked.
      }
      window.removeEventListener("pointerdown", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };

    startPlayback();
    bell.addEventListener("ended", handleBellEnd);

    window.addEventListener("pointerdown", handleUserInteraction, { once: true });
    window.addEventListener("keydown", handleUserInteraction, { once: true });

    return () => {
      bell.removeEventListener("ended", handleBellEnd);
      window.removeEventListener("pointerdown", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
  }, [play]);

  return (
    <>
      <audio ref={bellRef} src="/audio/bell.mp3" preload="auto" playsInline />
      <audio ref={musicRef} src="/audio/ganpati.mp3" loop preload="auto" playsInline />
    </>
  );
}