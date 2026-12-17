"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MouseSpotlight() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;

    const update = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={glowRef}
        className="h-[640px] w-[640px] rounded-full opacity-25 blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(34,211,238,0.22) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
