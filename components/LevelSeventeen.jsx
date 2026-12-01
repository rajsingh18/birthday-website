"use client";

import { motion } from "framer-motion";
import { Gamepad2, Trophy, Compass, Sparkles, Zap, Infinity as InfinityIcon } from "lucide-react";

const STATS = [
  { label: "Chapter", value: "17", icon: Gamepad2, accent: "text-purple-300" },
  { label: "Milestone", value: "Reached", icon: Trophy, accent: "text-amber-300" },
  { label: "New adventures", value: "Loading...", icon: Compass, accent: "text-blue-300" },
  { label: "Dreams", value: "Unlimited", icon: Sparkles, accent: "text-pink-300" },
  { label: "Confidence", value: "100%", icon: Zap, accent: "text-emerald-300" },
  { label: "Happiness", value: "Infinite", icon: InfinityIcon, accent: "text-amber-200" },
];

export default function LevelSeventeen() {
  return (
    <section id="level-17" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="glass-card rounded-3xl p-7 sm:p-11 lg:p-12 relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-semibold tracking-widest text-blue-200 uppercase">
                  Player Status
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-white">
                  CHAPTER 17: NEW ADVENTURES BEGIN
                </h2>
              </div>

              <div className="w-full sm:w-auto rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-left sm:text-right">
                <p className="font-mono text-[11px] uppercase tracking-widest text-amber-200/80">
                  Journey
                </p>
                <p className="font-mono text-lg font-bold text-amber-300">
                  17 YEARS STRONG
                </p>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>YEAR 16</span>
                <span className="text-purple-300 font-semibold">CHAPTER 17</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5 border border-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_18px_rgba(168,85,247,0.75)]"
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 flex items-center gap-4 transition hover:border-purple-400/40 hover:bg-white/[0.07]"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 ${stat.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white">
                        {stat.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
