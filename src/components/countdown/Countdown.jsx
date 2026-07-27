"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaClock } from "react-icons/fa";

export default function Countdown() {
  // Ganesh Agaman Date
  const targetDate = new Date("2026-09-14T00:00:00").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      ),
      minutes: Math.floor(
        (difference % (1000 * 60 * 60)) /
          (1000 * 60)
      ),
      seconds: Math.floor(
        (difference % (1000 * 60)) /
          1000
      ),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!time) {
    return (
      <section className="py-24 bg-[#120909] text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-5xl font-bold text-yellow-300"
        >
          🙏 गणपती बाप्पा मोरया 🙏
        </motion.h2>

        <p className="mt-6 text-yellow-100 text-xl">
          श्री गणेशोत्सवाची शुभशक्यता सध्या पूर्ण झाली आहे.
        </p>
      </section>
    );
  }

  const Box = ({ value, label }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="w-36 rounded-3xl border border-yellow-500/40 bg-[#2b1111]/70 p-6 backdrop-blur-lg shadow-[0_0_25px_rgba(255,215,0,0.25)]"
    >
      <h2 className="text-5xl font-bold text-yellow-300">
        {String(value).padStart(2, "0")}
      </h2>

      <p className="mt-3 text-lg uppercase tracking-widest text-yellow-100">
        {label}
      </p>
    </motion.div>
  );

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-gradient-to-b from-[#120909] to-[#220909] py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <FaClock className="mx-auto text-5xl text-yellow-400" />

          <h2 className="mt-5 text-5xl font-bold text-yellow-300">
            गणेश आगमनासाठी उलटी गणना
          </h2>

          <p className="mt-5 text-yellow-100 text-xl">
            १४ सप्टेंबर २०२६
          </p>
        </motion.div>

        <div className="mt-16 flex flex-wrap justify-center gap-8">

          <Box value={time.days} label="दिवस" />

          <Box value={time.hours} label="तास" />

          <Box value={time.minutes} label="मिनिटे" />

          <Box value={time.seconds} label="सेकंद" />

        </div>

      </div>
    </section>
  );
}