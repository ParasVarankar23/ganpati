"use client";

import { motion } from "framer-motion";

export default function HeroText() {
  return (
    <div className="relative z-20 flex flex-col items-center text-center px-6">

      {/* Small Heading */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mb-4 text-yellow-300 tracking-[8px] uppercase text-sm md:text-base"
      >
        श्री गणेशाय नमः
      </motion.p>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.3,
        }}
        className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight"
      >
        <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-100 bg-clip-text text-transparent">
          श्री गणेशोत्सव
        </span>

        <br />

        <span className="bg-gradient-to-r from-orange-300 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">
          २०२६
        </span>
      </motion.h1>

      {/* Family Name */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
          duration: 1,
        }}
        className="mt-6 text-2xl md:text-4xl font-semibold text-yellow-100"
      >
        वरणकर परिवार
      </motion.h2>

      {/* Invitation */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.4,
          duration: 1,
        }}
        className="mt-8 max-w-3xl text-lg md:text-2xl leading-10 text-yellow-50"
      >
        आपल्या सहकुटुंब उपस्थितीने
        <br />
        श्री गणरायांच्या चरणी
        <br />
        भक्तीचा हा उत्सव
        <br />
        अधिक मंगलमय होईल.
      </motion.p>

      {/* Date Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 2,
          duration: 1,
        }}
        className="mt-10 rounded-full border border-yellow-400/40 bg-yellow-500/10 px-8 py-4 backdrop-blur-md shadow-lg"
      >
        <p className="text-yellow-200 text-lg md:text-xl font-semibold">
          📅 १४ सप्टेंबर २०२६ – १९ सप्टेंबर २०२६
        </p>

        <p className="mt-2 text-yellow-300">
          (५ दिवसीय श्री गणेशोत्सव)
        </p>
      </motion.div>

      {/* Quote */}
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 2.5,
          duration: 1,
        }}
        className="mt-12 text-xl md:text-3xl font-bold text-yellow-300"
      >
        🙏 गणपती बाप्पा मोरया 🙏
      </motion.h3>

    </div>
  );
}