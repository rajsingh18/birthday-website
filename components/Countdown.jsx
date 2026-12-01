"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, PartyPopper } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/data/memories";

function getTimeRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { isBirthday: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    isBirthday: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeRemaining(BIRTHDAY_CONFIG.targetDateISO));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const isCelebrating = Boolean(timeLeft?.isBirthday);

  const units = isCelebrating
    ? [
        { label: "Days", value: "00" },
        { label: "Hours", value: "00" },
        { label: "Minutes", value: "00" },
        { label: "Seconds", value: "00" },
      ]
    : timeLeft
    ? [
        { label: "Days", value: String(timeLeft.days).padStart(2, "0") },
        { label: "Hours", value: String(timeLeft.hours).padStart(2, "0") },
        { label: "Minutes", value: String(timeLeft.minutes).padStart(2, "0") },
        { label: "Seconds", value: String(timeLeft.seconds).padStart(2, "0") },
      ]
    : [
        { label: "Days", value: "--" },
        { label: "Hours", value: "--" },
        { label: "Minutes", value: "--" },
        { label: "Seconds", value: "--" },
      ];

  return (
    <section id="countdown" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-blue-200 uppercase">
            <Clock className="h-3.5 w-3.5 text-blue-300" />
            Celebration Clock
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {isCelebrating ? "IT'S YOUR DAY! 🎉" : "Counting Down To 17"}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex flex-col items-center justify-center"
            >
              <span className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
                {unit.value}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-medium tracking-[0.2em] text-slate-400 uppercase">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {isCelebrating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mt-8 glass-card rounded-3xl p-7 sm:p-10 border border-amber-400/35"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-pink-500 text-white shadow-lg shadow-amber-500/30 mb-4">
              <PartyPopper className="h-7 w-7" />
            </div>
            <p className="font-display text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Happy Birthday Rishi! 🎉
            </p>
            <p className="mt-3 text-slate-300 text-base sm:text-lg">
              Welcome to 17 — make every second unforgettable.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
