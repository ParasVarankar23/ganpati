"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaExpand, FaTimes } from "react-icons/fa";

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
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[170px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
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

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {images.map((img, index) => (
            <motion.button
              key={img}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedImage(img)}
              aria-label={`Open gallery image ${index + 1}`}
              className="group mb-6 block w-full overflow-hidden break-inside-avoid rounded-3xl border border-yellow-500/30 bg-[#2b1111]/60 text-left shadow-[0_0_30px_rgba(255,215,0,0.12)]"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <Image
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-500 group-hover:bg-black/50" />

              <div className="absolute inset-0 flex items-center justify-center">
                <FaExpand className="scale-0 text-4xl text-white transition duration-500 group-hover:scale-100" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen gallery preview"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-8 top-8 rounded-full bg-yellow-500 p-3 text-black transition hover:scale-110"
              aria-label="Close preview"
            >
              <FaTimes size={22} />
            </button>

            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.4 }}
              className="relative max-h-[90vh] max-w-[95vw]"
            >
              <Image
                src={selectedImage}
                alt="Fullscreen gallery preview"
                width={1400}
                height={1000}
                className="rounded-3xl border-4 border-yellow-400 object-contain shadow-[0_0_60px_rgba(255,215,0,0.35)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}