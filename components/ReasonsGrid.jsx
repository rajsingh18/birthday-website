"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RotateCcw, Eye } from "lucide-react";

const REASONS = [
  "Your smile.",
  "Your sense of humour.",
  "Your crazy energy.",
  "The way you make everyone laugh.",
  "Your confidence.",
  "Your kindness.",
  "Your unique personality.",
  "Your determination.",
  "Your endless curiosity.",
  "Your positive attitude.",
  "Your creativity.",
  "Your unforgettable jokes.",
  "Your adventurous spirit.",
  "Your big dreams.",
  "Your loyalty.",
  "Your ability to make memories special.",
  "Simply because you're YOU!",
];

export default function ReasonsGrid() {
  const [flipped, setFlipped] = useState(() => new Set());

  const toggleCard = (index) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const revealAll = () => {
    setFlipped(new Set(REASONS.map((_, i) => i)));
  };

  const resetAll = () => {
    setFlipped(new Set());
  };

  return (
    <section id="reasons" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            17 Cards For 17 Years
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            17 Reasons Why You&apos;re Special
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Tap any card to flip it and reveal a reason.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-purple-200">
              {flipped.size} / 17 Revealed
            </span>
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1.5 text-xs font-medium text-purple-200 transition hover:bg-purple-500/25 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              Reveal All
            </button>
            {flipped.size > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {REASONS.map((reason, idx) => {
            const isFlipped = flipped.has(idx);
            const isLast = idx === REASONS.length - 1;

            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => toggleCard(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.06 }}
                aria-pressed={isFlipped}
                className={`perspective-1000 h-36 sm:h-44 w-full text-left cursor-pointer focus:outline-none ${
                  isLast ? "col-span-2 md:col-span-3 lg:col-span-4" : ""
                }`}
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 preserve-3d ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-2xl sm:text-3xl font-bold bg-gradient-to-br from-purple-300 via-pink-300 to-amber-300 bg-clip-text text-transparent">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 text-[10px] sm:text-xs font-medium tracking-widest text-slate-400 uppercase">
                      Tap to reveal
                    </span>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-purple-400/45 bg-gradient-to-br from-purple-900/50 via-[#13142e]/90 to-pink-900/40 p-3.5 sm:p-5 flex flex-col items-center justify-center text-center shadow-xl shadow-purple-500/15 backdrop-blur-xl">
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-widest text-amber-300 uppercase mb-1">
                      Reason {idx + 1}
                    </span>
                    <p className="font-display text-sm sm:text-lg font-semibold text-white leading-snug">
                      {reason}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
