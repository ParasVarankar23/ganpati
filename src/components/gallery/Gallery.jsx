"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaExpand } from "react-icons/fa";

const images = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpg",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#120909] via-[#1b0b0b] to-[#120909] py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[170px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold text-yellow-300">
            📸 गणेशोत्सव गॅलरी
          </h2>

          <p className="mt-5 text-xl text-yellow-100">
            मागील वर्षांच्या सुंदर आठवणी
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.5 }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-yellow-500/30 bg-[#2b1111]/60 shadow-[0_0_30px_rgba(255,215,0,0.12)]"
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-500 group-hover:bg-black/50">
                <FaExpand className="scale-0 text-4xl text-white transition duration-500 group-hover:scale-100" />
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      {/* Fullscreen Preview */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-8 top-8 rounded-full bg-yellow-500 p-3 text-black transition hover:scale-110"
            >
              <FaTimes size={22} />
            </button>

            <motion.img
              src={selectedImage}
              alt="Preview"
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.4 }}
              className="max-h-[90vh] max-w-[95vw] rounded-3xl border-4 border-yellow-400 object-contain shadow-[0_0_60px_rgba(255,215,0,0.35)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}