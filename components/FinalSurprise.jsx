"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Sparkles } from "lucide-react";
import MemoryPhoto from "./MemoryPhoto";
import { FINAL_SURPRISE_PHOTOS } from "@/data/memories";

export default function FinalSurprise() {
  const [opened, setOpened] = useState(false);

  const fireGrandConfetti = () => {
    const colors = ["#a855f7", "#ec4899", "#3b82f6", "#facc15", "#ffffff"];
    const end = Date.now() + 2200;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors,
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.6 },
      colors,
    });
    frame();
  };

  const handleOpenSurprise = () => {
    setOpened(true);
    fireGrandConfetti();
  };

  return (
    <section
      id="surprise"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Animated glowing backdrop */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-purple-600/30 via-pink-500/25 to-amber-400/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-amber-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Grand Finale
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white">
            ONE LAST THING...
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="gift-closed"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.15, rotate: 4 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center"
              >
                {/* Animated Gift Box */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  onClick={handleOpenSurprise}
                  className="relative mb-8 flex h-36 w-36 sm:h-44 sm:w-44 cursor-pointer items-center justify-center rounded-3xl border border-purple-400/40 bg-gradient-to-br from-purple-600/30 via-pink-500/25 to-amber-400/20 shadow-[0_0_60px_rgba(168,85,247,0.35)] backdrop-blur-xl"
                >
                  <Gift className="h-16 w-16 sm:h-20 sm:w-20 text-amber-300 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                </motion.div>

                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-2xl shadow-pink-500/30 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  Open Your Birthday Surprise 🎁
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="gift-opened"
                initial={{ opacity: 0, scale: 0.88, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-full glass-card rounded-3xl p-6 sm:p-10 lg:p-12 border-amber-400/35"
              >
                <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-black/30 shadow-2xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <MemoryPhoto
                      src={FINAL_SURPRISE_PHOTOS[0].src}
                      alt={FINAL_SURPRISE_PHOTOS[0].alt}
                      placeholderLabel={FINAL_SURPRISE_PHOTOS[0].placeholderLabel}
                    />
                  </div>
                </div>

                <h3 className="mt-7 sm:mt-8 font-display text-2xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  HAPPY 17TH BIRTHDAY, BROTHER! ❤️
                </h3>

                <p className="mt-4 max-w-2xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
                  Never stop dreaming. Never stop smiling. The best chapters of
                  your life are still waiting to be written.
                </p>

                <button
                  type="button"
                  onClick={fireGrandConfetti}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15 cursor-pointer"
                >
                  Celebrate Again 🎉
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
