"use client";

import { motion } from "framer-motion";
import { FaHandsPraying } from "react-icons/fa6";

export default function EnterButton({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0px 0px 30px rgba(255,215,0,0.8)",
      }}
      whileTap={{ scale: 0.95 }}
      className="group mt-12 relative overflow-hidden rounded-full border-2 border-yellow-400 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500 px-10 py-4 text-lg font-bold text-[#5B1E1E] shadow-xl transition-all duration-300"
    >
      {/* Shine Animation */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

      <span className="relative flex items-center gap-3">
        <FaHandsPraying className="text-xl" />
        श्रींचे दर्शन घ्या
      </span>
    </motion.button>
  );
}