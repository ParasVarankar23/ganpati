"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({
    x: -100,
    y: -100,
  });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      {/* Main Glow */}
      <div
        className="pointer-events-none fixed z-[9998] h-32 w-32 rounded-full bg-yellow-400/20 blur-3xl transition-all duration-150"
        style={{
          left: position.x - 64,
          top: position.y - 64,
        }}
      />

      {/* Cursor Dot */}
      <div
        className="pointer-events-none fixed z-[9999] h-4 w-4 rounded-full bg-yellow-300 shadow-[0_0_20px_rgba(255,215,0,1)] transition-all duration-75"
        style={{
          left: position.x - 8,
          top: position.y - 8,
        }}
      />
    </>
  );
}