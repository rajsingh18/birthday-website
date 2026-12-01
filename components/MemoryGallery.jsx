"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Images, Expand } from "lucide-react";
import MemoryPhoto from "./MemoryPhoto";
import LightboxModal from "./LightboxModal";
import { GALLERY_MEMORIES } from "@/data/memories";

const ORIENTATION_CLASSES = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export default function MemoryGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="memories" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-purple-200 uppercase">
            <Images className="h-3.5 w-3.5 text-purple-300" />
            Photo Vault
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Our Memories
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Click any frame to open it full-screen.
          </p>
        </motion.div>

        {/* Responsive Masonry Columns */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6">
          {GALLERY_MEMORIES.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="break-inside-avoid mb-5 sm:mb-6 group block w-full glass-card glass-card-hover rounded-3xl p-3 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl ${
                  ORIENTATION_CLASSES[item.orientation] || "aspect-[4/3]"
                }`}
              >
                <MemoryPhoto
                  src={item.src}
                  alt={item.alt}
                  placeholderLabel={item.placeholderLabel}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/25" />
                <span className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              {item.caption && (
                <p className="mt-3 px-1.5 pb-1 text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                  {item.caption}
                </p>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <LightboxModal
        photos={GALLERY_MEMORIES}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
