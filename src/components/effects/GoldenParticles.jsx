"use client";

import { useEffect, useState } from "react";

export default function GoldenParticles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const list = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 2 + Math.random() * 6,
      duration: 5 + Math.random() * 8,
      delay: Math.random() * 6,
      opacity: 0.2 + Math.random() * 0.8,
    }));

    setParticles(list);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[5]">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="absolute animate-goldParticle rounded-full bg-yellow-300 shadow-[0_0_20px_rgba(255,215,0,0.8)]"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
}