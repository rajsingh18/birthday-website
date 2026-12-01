"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, CheckCircle2, Lock, Sparkles } from "lucide-react";

const FLOATING_HEARTS = [
  { left: "8%", top: "18%", delay: 0, duration: 5.5, size: "text-lg" },
  { left: "88%", top: "14%", delay: 1.1, duration: 6.2, size: "text-xl" },
  { left: "14%", top: "78%", delay: 0.6, duration: 5.8, size: "text-base" },
  { left: "85%", top: "74%", delay: 1.8, duration: 6.5, size: "text-lg" },
  { left: "50%", top: "8%", delay: 0.9, duration: 7.0, size: "text-sm" },
];

export default function BirthdayWishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedWishId, setSubmittedWishId] = useState(null);
  const [heartPulse, setHeartPulse] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length > 50) {
      setError("Please enter your name (1–50 characters).");
      return;
    }

    if (!trimmedMessage || trimmedMessage.length > 500) {
      setError("Please write a birthday message (1–500 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, message: trimmedMessage }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send your wish. Please try again.");
        return;
      }

      setSubmittedWishId(data.wishId || null);
      setName("");
      setMessage("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleExtraHeart = async () => {
    if (!submittedWishId) return;
    setHeartPulse(true);
    setTimeout(() => setHeartPulse(false), 320);

    try {
      await fetch("/api/wishes/heart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wishId: submittedWishId }),
      });
    } catch {
      // Silently ignore transient reaction errors
    }
  };

  return (
    <section
      id="wishes"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle animated heart particles in the background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-pink-600/15 via-purple-600/15 to-transparent blur-[110px]" />
        {FLOATING_HEARTS.map((h, i) => (
          <motion.span
            key={i}
            style={{ left: h.left, top: h.top }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.18, 0.48, 0.18],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute select-none ${h.size} text-pink-400/40`}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[600px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-pink-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-pink-300" />
            Send Your Birthday Wishes ❤️
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            Make His 17th Birthday More Special ❤️
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/90 max-w-md mx-auto">
            Have a special message for him? Leave your wishes here. Every
            message means something!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-8 glass-card rounded-3xl p-6 sm:p-8 border border-purple-400/25 shadow-[0_0_50px_rgba(236,72,153,0.12)]"
        >
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="wish-name"
                className="block text-xs font-semibold tracking-wider text-purple-200 uppercase mb-2"
              >
                Your Name
              </label>
              <input
                id="wish-name"
                type="text"
                required
                maxLength={50}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-sm sm:text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:border-pink-400/70 focus:bg-black/50 focus:outline-none focus:ring-2 focus:ring-pink-500/25"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="wish-message"
                  className="block text-xs font-semibold tracking-wider text-purple-200 uppercase"
                >
                  Your Birthday Message
                </label>
                <span className="font-mono text-xs text-slate-400">
                  {message.length} / 500
                </span>
              </div>
              <textarea
                id="wish-message"
                required
                rows={4}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write something special for him..."
                className="w-full resize-none rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-sm sm:text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:border-pink-400/70 focus:bg-black/50 focus:outline-none focus:ring-2 focus:ring-pink-500/25"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs sm:text-sm text-rose-200"
              >
                {error}
              </p>
            )}

            <div className="pt-1 flex flex-col items-center">
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-600 via-purple-600 to-pink-500 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_rgba(236,72,153,0.45)] transition-all duration-300 hover:shadow-[0_0_38px_rgba(236,72,153,0.65)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-xl leading-none"
                >
                  ❤️
                </motion.span>
                <span>{submitting ? "Sending..." : "Send Your Love"}</span>
              </motion.button>

              <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                <Lock className="h-3 w-3 text-purple-300" />
                Private message — only visible to the birthday host
              </p>
            </div>
          </form>

          <AnimatePresence>
            {submittedWishId && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 sm:p-5 text-center"
              >
                <div className="flex items-center justify-center gap-2 text-emerald-300 font-medium text-sm sm:text-base">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>
                    Your love has been sent! ❤️ Thank you for making his day
                    special.
                  </span>
                </div>

                <div className="mt-3.5 flex flex-col items-center gap-2">
                  <p className="text-xs text-slate-300">
                    Tap the heart to send extra love to your wish:
                  </p>
                  <motion.button
                    type="button"
                    onClick={handleExtraHeart}
                    animate={heartPulse ? { scale: [1, 1.35, 1] } : {}}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Send extra heart reaction"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pink-400/40 bg-pink-500/20 text-xl shadow-lg shadow-pink-500/20 transition hover:bg-pink-500/30 cursor-pointer"
                  >
                    <Heart className="h-5 w-5 text-pink-400 fill-pink-400" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
