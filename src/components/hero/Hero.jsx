"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#120909] via-[#2b0f0f] to-[#120909] px-6">

      {/* Golden Glow */}
      <div className="absolute top-1/2 left-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[160px]" />

      {/* Left Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-[120px]" />

      {/* Right Glow */}
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

      {/* Decorative Circles */}
      <div className="absolute left-10 top-20 h-4 w-4 rounded-full bg-yellow-300 animate-ping" />
      <div className="absolute right-16 top-40 h-3 w-3 rounded-full bg-yellow-400 animate-pulse" />
      <div className="absolute bottom-24 left-16 h-5 w-5 rounded-full bg-yellow-200 animate-bounce" />

      <div className="relative z-10 flex max-w-6xl flex-col items-center text-center">

        {/* Ganpati Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-[70px]" />

          <Image
            src="/images/ganpati.png"
            alt="Ganpati"
            width={420}
            height={420}
            priority
            className="relative z-10 drop-shadow-[0_0_40px_rgba(255,215,0,0.7)]"
          />
        </motion.div>

        {/* Festival Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-10 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-5xl font-bold text-transparent md:text-7xl"
        >
          श्री गणेशोत्सव २०२६
        </motion.h1>

        {/* Family */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5 text-3xl font-semibold text-yellow-100"
        >
          वरणकर परिवार
        </motion.h2>

        {/* Dates */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-8 py-3 backdrop-blur-md"
        >
          <p className="text-lg font-medium text-yellow-200">
            📅 १४ सप्टेंबर २०२६ ते १९ सप्टेंबर २०२६
          </p>

          <p className="mt-1 text-sm text-yellow-300">
            (५ दिवसीय श्री गणेशोत्सव)
          </p>
        </motion.div>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-8 max-w-2xl text-xl leading-9 text-yellow-100"
        >
          गणपती बाप्पा मोरया
          <br />
          मंगलमुर्ती मोरया
        </motion.p>

        {/* Scroll Down */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-16"
        >
          <FaChevronDown className="text-3xl text-yellow-400" />
        </motion.div>
      </div>
    </section>
  );
}