"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function KineticWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let scrollProgress = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX / Math.max(width, 1);
      targetMouseY = e.clientY / Math.max(height, 1);
    };

    const onScroll = () => {
      scrollProgress = window.scrollY * 0.0012;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const lines = 9;
    let time = 0;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      if (!reducedMotion) {
        time += 0.0065;
      }

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const baseY = height * (0.22 + ratio * 0.58);
        const alpha = 0.032 + Math.sin(ratio * Math.PI) * 0.055;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = i === 4 ? 1.25 : 0.85;

        const step = 28;
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / Math.max(width, 1);
          const distFromMouse = Math.abs(nx - mouseX);
          const mouseInfluence = Math.exp(-distFromMouse * distFromMouse * 10) * (mouseY - 0.5) * 90;

          const wave1 = Math.sin(nx * 4.2 + time + i * 0.45 + scrollProgress) * (26 + i * 3);
          const wave2 = Math.cos(nx * 2.1 - time * 0.7 + i * 0.3) * 16;
          const y = baseY + wave1 + wave2 + mouseInfluence;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
