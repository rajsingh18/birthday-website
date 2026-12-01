"use client";

import { useRef, useEffect } from "react";
import { BIRTHDAY_CONFIG } from "@/data/memories";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const inTargetSectionRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(BIRTHDAY_CONFIG.musicPath);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    const tryAutoPlay = async () => {
      if (!audioRef.current || !inTargetSectionRef.current) return;
      if (!audioRef.current.paused) return;
      try {
        await audioRef.current.play();
      } catch {
        // Browser blocked autoplay before first user gesture; retry on next tap/click
      }
    };

    const handleFirstGesture = () => {
      if (inTargetSectionRef.current) {
        tryAutoPlay();
      }
    };
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });

    const visibleSections = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        }

        const isNowInTarget = visibleSections.size > 0;
        inTargetSectionRef.current = isNowInTarget;

        if (isNowInTarget) {
          tryAutoPlay();
        } else if (audioRef.current && !audioRef.current.paused) {
          audioRef.current.pause();
        }
      },
      { threshold: 0.2 }
    );

    const wishesEl = document.getElementById("wishes");
    const surpriseEl = document.getElementById("surprise");
    if (wishesEl) observer.observe(wishesEl);
    if (surpriseEl) observer.observe(surpriseEl);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  return null;
}
