"use client";

import { useEffect, useRef, useState } from "react";
import { FaMusic, FaPause, FaPlay } from "react-icons/fa";

export default function MusicPlayer({ play }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.volume = 0.4;

      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  }, [play]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/bell.mp3"
        loop
      />

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[999] h-16 w-16 rounded-full border border-yellow-400 bg-gradient-to-r from-yellow-500 to-yellow-300 text-black shadow-[0_0_30px_rgba(255,215,0,0.8)] transition hover:scale-110"
      >
        {playing ? (
          <FaPause className="mx-auto text-xl" />
        ) : (
          <FaPlay className="mx-auto text-xl" />
        )}
      </button>

      <div className="fixed bottom-24 right-7 z-[999] rounded-full bg-black/50 px-3 py-1 text-sm text-yellow-300 backdrop-blur">
        <FaMusic className="inline mr-2" />
        Ganpati Aarti
      </div>
    </>
  );
}