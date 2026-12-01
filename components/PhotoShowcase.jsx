"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import MemoryPhoto from "./MemoryPhoto";
import LightboxModal from "./LightboxModal";

/**
 * Reusable dedicated photo showcase section for Brother & Me,
 * Childhood Memories, and Birthday Moments.
 */
export default function PhotoShowcase({
  id,
  badge,
  title,
  subtitle,
  photos,
  accentClass = "border-purple-400/30 bg-purple-500/10 text-purple-200",
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id={id} className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase ${accentClass}`}
          >
            {badge}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-slate-400">{subtitle}</p>
          )}
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group glass-card glass-card-hover rounded-3xl p-3 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl ${
                  photo.aspect || "aspect-[4/3]"
                }`}
              >
                <MemoryPhoto
                  src={photo.src}
                  alt={photo.alt}
                  placeholderLabel={photo.placeholderLabel}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/25" />
                <span className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              {photo.caption && (
                <p className="mt-3 px-1.5 pb-1 text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                  {photo.caption}
                </p>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <LightboxModal
        photos={photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
