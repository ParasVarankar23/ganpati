"use client";

import { motion } from "framer-motion";
import { FaBell } from "react-icons/fa";

export default function TempleBell() {
  return (
    <>
      {/* Left Bell */}
      <motion.div
        animate={{
          rotate: [-8, 8, -8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "top center" }}
        className="fixed left-6 top-0 z-40 flex flex-col items-center"
      >
        {/* Rope */}
        <div className="h-20 w-1 bg-yellow-600" />

        {/* Bell */}
        <div className="rounded-full bg-yellow-500/10 p-2 backdrop-blur-sm">
          <FaBell
            size={60}
            className="text-yellow-400 drop-shadow-[0_0_20px_rgba(255,215,0,0.8)]"
          />
        </div>
      </motion.div>

      {/* Right Bell */}
      <motion.div
        animate={{
          rotate: [8, -8, 8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "top center" }}
        className="fixed right-6 top-0 z-40 flex flex-col items-center"
      >
        {/* Rope */}
        <div className="h-20 w-1 bg-yellow-600" />

        {/* Bell */}
        <div className="rounded-full bg-yellow-500/10 p-2 backdrop-blur-sm">
          <FaBell
            size={60}
            className="text-yellow-400 drop-shadow-[0_0_20px_rgba(255,215,0,0.8)]"
          />
        </div>
      </motion.div>
    </>
  );
}