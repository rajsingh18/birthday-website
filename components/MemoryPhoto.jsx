"use client";

import { useState } from "react";
import { Camera, Sparkles } from "lucide-react";

/**
 * Reusable photo frame that displays a real image from `public/images/`
 * with `object-cover`, or an elegant glassmorphic placeholder when the
 * file hasn't been added yet.
 */
export default function MemoryPhoto({
  src,
  alt,
  placeholderLabel = "Add Photo",
  className = "",
  imgClassName = "",
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    const filename = src ? src.replace(/^\/images\//, "") : "photo.jpg";
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#131633] via-[#1a1033] to-[#0b1024] p-5 text-center select-none ${className}`}
      >
        <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-purple-500/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-pink-500/15 blur-2xl" />
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-purple-300 shadow-inner mb-3">
          <Camera className="h-5 w-5" />
        </div>
        <p className="relative z-10 font-display text-sm font-semibold text-white/90 tracking-wide">
          {placeholderLabel}
        </p>
        <p className="relative z-10 mt-1.5 inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[11px] text-purple-200/80">
          <Sparkles className="h-3 w-3 text-amber-300" />
          public/images/{filename}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${imgClassName} ${className}`}
    />
  );
}
