"use client";

import { useEffect, useState } from "react";

const flowers = ["🌸", "🌼", "🌺", "🌼", "🌸"];

export default function FlowerRain() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const createPetals = () => {
      const list = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 8,
        size: 20 + Math.random() * 20,
        rotate: Math.random() * 360,
        flower:
          flowers[Math.floor(Math.random() * flowers.length)],
      }));

      setPetals(list);
    };

    createPetals();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute animate-flowerFall"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            fontSize: `${petal.size}px`,
            transform: `rotate(${petal.rotate}deg)`,
          }}
        >
          {petal.flower}
        </span>
      ))}
    </div>
  );
}