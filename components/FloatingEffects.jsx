"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient canvas starfield + floating neon particles + subtle spotlight gradients.
 */
export default function FloatingEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const colors = [
      "rgba(168, 85, 247, ", // purple
      "rgba(59, 130, 246, ", // blue
      "rgba(236, 72, 153, ", // pink
      "rgba(250, 204, 21, ", // gold
      "rgba(226, 232, 240, ", // star white
    ];

    const particleCount = Math.min(75, Math.floor((width * height) / 18000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.28 + 0.06),
      alpha: Math.random() * 0.55 + 0.15,
      pulseSpeed: Math.random() * 0.015 + 0.005,
      pulseOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame += 1;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const twinkle =
          p.alpha + Math.sin(frame * p.pulseSpeed + p.pulseOffset) * 0.2;
        const finalAlpha = Math.max(0.08, Math.min(0.85, twinkle));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${finalAlpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient top & side spotlights */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-purple-600/15 blur-[140px]" />
      <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-pink-600/10 blur-[140px]" />
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
