"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import MemoryPhoto from "./MemoryPhoto";

export default function LightboxModal({ photos, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && photos && photos[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, photos, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % photos.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <motion.div
            key={photos[activeIndex].id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0b0d1f] shadow-2xl"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-black/40">
              <MemoryPhoto
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                placeholderLabel={photos[activeIndex].placeholderLabel}
              />
            </div>
            {(photos[activeIndex].caption || photos.length > 1) && (
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-white/10">
                <p className="text-sm sm:text-base text-slate-200">
                  {photos[activeIndex].caption || photos[activeIndex].alt}
                </p>
                <span className="font-mono text-xs text-slate-400 shrink-0">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
