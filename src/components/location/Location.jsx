"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaMapSigns } from "react-icons/fa";

export default function Location() {
  const googleMap =
    "https://www.google.com/maps/search/?api=1&query=68+Vanjale+Gaul+Vadi+Post+Borli+Panchatan+Tal+Shrivardhan+Dist+Raigad+402403";

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-gradient-to-b from-[#1b0b0b] to-[#120909] py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center text-5xl font-bold text-yellow-300"
        >
          📍 कार्यक्रमाचे ठिकाण
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="rounded-3xl border border-yellow-500/30 bg-[#2b1111]/70 p-10 backdrop-blur-lg shadow-[0_0_40px_rgba(255,215,0,0.15)]"
        >
          <div className="flex justify-center">
            <div className="rounded-full bg-yellow-500/20 p-5">
              <FaMapMarkerAlt className="text-5xl text-yellow-400" />
            </div>
          </div>

          <h3 className="mt-6 text-center text-3xl font-bold text-yellow-200">
            वरणकर परिवार
          </h3>

          <div className="mt-8 space-y-3 text-center text-lg leading-9 text-yellow-100">
            <p>६८, वांजळे गवळवाडी</p>
            <p>पोस्ट - बोर्ली पंचतन</p>
            <p>ता. श्रीवर्धन</p>
            <p>जि. रायगड - ४०२४०३</p>
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={googleMap}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-300 px-8 py-4 font-bold text-[#5B1E1E] shadow-lg transition hover:scale-105"
            >
              <FaMapSigns />
              Google Maps मध्ये उघडा
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}