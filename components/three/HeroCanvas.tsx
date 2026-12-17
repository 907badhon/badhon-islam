"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TOKENS = [
  "< />",
  "{ }",
  "=>",
  "async",
  "const",
  "tsx",
  "next/app",
  "useEffect()",
  "git push",
  "npm run",
  "0x01",
  "[...]",
  "await",
  "export",
  "return",
  "interface",
];

interface LaneToken {
  x: number;
  y: number;
  vy: number;
  text: string;
  size: number;
  depth: number;
  baseAlpha: number;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const buildTokens = (): LaneToken[] => {
      const laneWidth = 96;
      const lanes = Math.max(8, Math.floor(width / laneWidth));
      const result: LaneToken[] = [];

      for (let lane = 0; lane < lanes; lane++) {
        const itemsPerLane = 2;
        for (let k = 0; k < itemsPerLane; k++) {
          const depth = (lane + k) % 2 === 0 ? 1 : 0.65;
          result.push({
            x: lane * laneWidth + laneWidth * 0.35,
            y: Math.random() * height,
            vy: (0.14 + (lane % 3) * 0.06) * depth,
            text: TOKENS[(lane * 3 + k * 5) % TOKENS.length],
            size: depth === 1 ? 13 : 11,
            depth,
            baseAlpha: depth === 1 ? 0.075 : 0.04,
          });
        }
      }
      return result;
    };

    let items = buildTokens();
    const mouse = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      items = buildTokens();
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const item of items) {
        if (!reducedMotion) {
          item.y -= item.vy;
          if (item.y < -28) {
            item.y = height + 28;
          }
        }

        let alpha = item.baseAlpha;
        let isGold = false;
        let offsetX = 0;

        if (mouse.active && !reducedMotion) {
          const dx = item.x - mouse.x;
          const dy = item.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200) {
            const boost = 1 - dist / 200;
            alpha = item.baseAlpha + boost * 0.34;
            isGold = boost > 0.2;
            offsetX = (dx / Math.max(dist, 1)) * boost * 8;
          }
        }

        ctx.font = `500 ${item.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = isGold
          ? `rgba(226, 185, 111, ${alpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillText(item.text, item.x + offsetX, item.y);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000_60%,transparent_100%)]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
