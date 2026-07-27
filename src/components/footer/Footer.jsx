"use client";

import { motion } from "framer-motion";
import {
  FaHeart,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#1b0b0b] via-[#120909] to-black py-20">

      {/* Golden Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

      {/* Top Border */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-5xl font-bold text-yellow-300"
        >
          🙏 गणपती बाप्पा मोरया 🙏
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-5 text-center text-xl leading-9 text-yellow-100"
        >
          आपल्या सहकुटुंब उपस्थितीने
          <br />
          आमचा गणेशोत्सव अधिक मंगलमय होईल.
          <br />
          आपण जरूर उपस्थित राहावे.
        </motion.p>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {/* Organizer */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-yellow-500/30 bg-[#2b1111]/70 p-8 backdrop-blur-xl shadow-[0_0_30px_rgba(255,215,0,0.15)]"
          >
            <h3 className="mb-5 text-2xl font-bold text-yellow-300">
              आयोजक
            </h3>

            <p className="text-lg leading-9 text-yellow-100">
              वरणकर परिवार
            </p>
          </motion.div>

          {/* Address */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-yellow-500/30 bg-[#2b1111]/70 p-8 backdrop-blur-xl shadow-[0_0_30px_rgba(255,215,0,0.15)]"
          >
            <h3 className="mb-5 flex items-center gap-3 text-2xl font-bold text-yellow-300">
              <FaMapMarkerAlt />
              कार्यक्रमाचे ठिकाण
            </h3>

            <p className="leading-9 text-yellow-100">
              ६८, वांजळे गवळवाडी
              <br />
              पोस्ट - बोर्ली पंचतन
              <br />
              ता. श्रीवर्धन
              <br />
              जि. रायगड - ४०२४०३
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-yellow-500/30 bg-[#2b1111]/70 p-8 backdrop-blur-xl shadow-[0_0_30px_rgba(255,215,0,0.15)]"
          >
            <h3 className="mb-5 text-2xl font-bold text-yellow-300">
              संपर्क
            </h3>

            <a
              href="tel:+919309940782"
              className="mb-5 flex items-center gap-3 text-lg text-yellow-100 transition hover:text-yellow-300"
            >
              <FaPhoneAlt />
              +91 93099 40782
            </a>

            <a
              href="https://wa.me/919309940782"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-lg text-yellow-100 transition hover:text-green-400"
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="my-14 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

        {/* Shlok */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="text-xl leading-10 text-yellow-200 italic">
            वक्रतुंड महाकाय
            <br />
            सूर्यकोटि समप्रभ।
            <br />
            निर्विघ्नं कुरु मे देव
            <br />
            सर्वकार्येषु सर्वदा॥
          </p>
        </motion.div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-yellow-500/20 pt-8 md:flex-row">

          <p className="text-yellow-100">
            © २०२६ वरणकर परिवार | श्री गणेशोत्सव
          </p>

          <p className="flex items-center gap-2 text-yellow-200">
            Made with
            <FaHeart className="text-red-500 animate-pulse" />
            by Paras Varankar
          </p>

        </div>

      </div>

    </footer>
  );
}