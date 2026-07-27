"use client";

import { motion } from "framer-motion";

export default function GanpatiAura() {
  return (
    <>
      {/* Large Golden Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/15 blur-[120px]" />

      {/* Outer Rotating Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 -z-10 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-yellow-400/30"
      />

      {/* Middle Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 -z-10 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-yellow-300/40"
      />

      {/* Inner Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-yellow-200/30"
      />

      {/* Pulsing Divine Light */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 -z-20 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/20 blur-3xl"
      />

      {/* Sparkles */}
      {[...Array(12)].map((_, index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Infinity,
            delay: index * 0.2,
          }}
          className="absolute h-2 w-2 rounded-full bg-yellow-300"
          style={{
            left: `${50 + Math.cos((index * 30) * Math.PI / 180) * 170}px`,
            top: `${50 + Math.sin((index * 30) * Math.PI / 180) * 170}px`,
          }}
        />
      ))}
    </>
  );
}