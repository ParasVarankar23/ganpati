"use client";

import { motion } from "framer-motion";
import { GiOilDrum } from "react-icons/gi";

export default function FloatingDiyas() {
  return (
    <>
      {/* Left Diya */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
        }}
        className="fixed left-6 bottom-8 z-40"
      >
        <div className="relative flex flex-col items-center">

          {/* Flame */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.7,
            }}
            className="absolute -top-4 h-6 w-4 rounded-full bg-yellow-300 blur-sm"
          />

          {/* Glow */}
          <div className="absolute -top-5 h-12 w-12 rounded-full bg-yellow-400/30 blur-xl" />

          <GiOilDrum
            size={52}
            className="text-yellow-500 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
          />
        </div>
      </motion.div>

      {/* Right Diya */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
          delay: 1,
        }}
        className="fixed right-6 bottom-8 z-40"
      >
        <div className="relative flex flex-col items-center">

          {/* Flame */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.7,
            }}
            className="absolute -top-4 h-6 w-4 rounded-full bg-yellow-300 blur-sm"
          />

          {/* Glow */}
          <div className="absolute -top-5 h-12 w-12 rounded-full bg-yellow-400/30 blur-xl" />

          <GiOilDrum
            size={52}
            className="text-yellow-500 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
          />
        </div>
      </motion.div>
    </>
  );
}