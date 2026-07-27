"use client";

import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { FaHandsPraying } from "react-icons/fa6";

export default function OpeningLoader({ onEnter, showEntryButton }) {
  const symbolRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      symbolRef.current,
      { scale: 0.2, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
    );

    gsap.fromTo(
      titleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" }
    );

    return () => {
      gsap.killTweensOf([symbolRef.current, titleRef.current]);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#120909] via-[#2a0d0d] to-black">
      <div className="absolute h-[380px] w-[380px] rounded-full bg-yellow-500/20 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.16),transparent_75%)]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.div
          ref={symbolRef}
          initial={{ scale: 0.2, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-6 text-7xl text-yellow-400 md:text-8xl"
        >
          🕉️
        </motion.div>

        <motion.h1
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl md:text-7xl"
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.h1>

        {showEntryButton && (
          <motion.button
            type="button"
            onClick={onEnter}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,215,0,0.6)" }}
            whileTap={{ scale: 0.96 }}
            className="mt-10 flex items-center gap-3 rounded-full border border-yellow-400/70 bg-gradient-to-r from-yellow-500 to-yellow-300 px-8 py-4 text-lg font-bold text-[#5b1e1e] shadow-[0_0_30px_rgba(255,215,0,0.25)]"
          >
            <FaHandsPraying />
            श्रींचे दर्शन घ्या
          </motion.button>
        )}
      </div>
    </div>
  );
}