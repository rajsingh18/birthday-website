"use client";

import { motion } from "framer-motion";
import { Heart, Quote } from "lucide-react";

export default function BrotherMessage() {
  return (
    <section id="message" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative glass-card rounded-3xl p-7 sm:p-12 lg:p-14 overflow-hidden"
        >
          {/* Subtle ambient glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-pink-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-purple-600/15 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-pink-200 uppercase">
                <Heart className="h-3.5 w-3.5 text-pink-400 fill-pink-400" />
                From Your Brother
              </span>
              <Quote className="h-8 w-8 text-purple-400/40" />
            </div>

            <h2 className="mt-6 font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white">
              A Little Message For You ❤️
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed sm:leading-loose text-slate-200/95 font-normal"
            >
              Life is more fun, memories are better, and every moment becomes
              special when you have a brother like you. We&apos;ve shared
              countless memories, silly fights, laughter, and unforgettable
              moments. No matter how old you grow, you&apos;ll always be my
              little brother. Keep smiling, keep dreaming, and never stop being
              yourself. Wishing you endless happiness, success, and adventures
              ahead. Happy 17th Birthday!
            </motion.p>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
              <div className="h-2 w-2 rounded-full bg-gradient-to-r from-pink-400 to-amber-300" />
              <p className="font-display text-sm font-semibold tracking-wide text-purple-200">
                Always cheering for you — your elder brother
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
