"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import EnterButton from "./EnterButton";

export default function OpeningLoader({ onEnter }) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#120909] via-[#2a0d0d] to-black">
      {/* Background Glow */}
      <div className="absolute h-[500px] w-[500px] rounded-full bg-yellow-500/20 blur-[120px]" />

      {/* Golden Particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15),transparent_70%)]" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Om Symbol */}
        <motion.h2
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 2 }}
          className="mb-6 text-7xl md:text-8xl text-yellow-400"
        >
          ॐ
        </motion.h2>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-5xl font-bold text-transparent md:text-7xl"
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-6 text-lg text-yellow-100 md:text-2xl"
        >
          गणपती बाप्पा मोरया
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 220 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-6 h-1 rounded-full bg-yellow-400"
        />

        {/* Enter Button */}
        {showButton && <EnterButton onClick={onEnter} />}
      </div>
    </div>
  );
}