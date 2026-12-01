"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, ChevronDown } from "lucide-react";
import MemoryPhoto from "./MemoryPhoto";
import { HERO_PHOTO } from "@/data/memories";

export default function BirthdayHero() {
  const handleStartCelebration = () => {
    const colors = ["#a855f7", "#ec4899", "#3b82f6", "#facc15", "#ffffff"];

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors,
      });
    }, 180);

    const target = document.getElementById("countdown");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-4 pt-24 pb-16 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Hero Spotlight */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[540px] w-[540px] rounded-full bg-gradient-to-tr from-purple-600/25 via-pink-500/15 to-blue-500/20 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Typography Column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-purple-200 uppercase backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            A SPECIAL DAY FOR SOMEONE SPECIAL
          </motion.div>

          {/* Animated Glowing 17 + Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="mt-6 flex flex-col items-center lg:items-start"
          >
            <div className="relative inline-flex items-baseline gap-4">
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 24px rgba(168,85,247,0.5), 0 0 60px rgba(236,72,153,0.3)",
                    "0 0 40px rgba(236,72,153,0.75), 0 0 85px rgba(59,130,246,0.45)",
                    "0 0 24px rgba(168,85,247,0.5), 0 0 60px rgba(236,72,153,0.3)",
                  ],
                }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="font-display text-7xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight bg-gradient-to-br from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent select-none"
              >
                17
              </motion.span>
            </div>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              SEVENTEEN &amp;{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                UNSTOPPABLE
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 leading-relaxed"
          >
            Today isn&apos;t just another day. It&apos;s the beginning of another
            amazing chapter.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-3 font-display text-xl sm:text-2xl font-semibold text-amber-300 text-glow-gold"
          >
            Happy Birthday, Brother!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              type="button"
              onClick={handleStartCelebration}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl shadow-purple-600/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-pink-500/40 active:scale-[0.98] cursor-pointer"
            >
              <span>Start The Celebration</span>
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Right Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
            {/* Outer Neon Glow */}
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-400 opacity-45 blur-xl" />

            <div className="relative glass-card rounded-[2rem] p-3 overflow-hidden">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem]">
                <MemoryPhoto
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  placeholderLabel={HERO_PHOTO.placeholderLabel}
                  priority
                  className="transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
