"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  gold: boolean;
}

export function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const nodeCount = isMobile
      ? 18
      : Math.min(44, Math.max(24, Math.floor((width * height) / 30000)));
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: idx % 5 === 0 ? 1.8 : 1.15,
      gold: idx % 4 === 0,
    }));

    const mouse = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      for (const n of nodes) {
        n.y -= delta * 0.14;
        if (n.y < 0) n.y += height;
        if (n.y > height) n.y -= height;
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const maxLinkDist = 135;
    const maxLinkDistSq = maxLinkDist * maxLinkDist;
    const mouseLinkDist = 165;
    const mouseLinkDistSq = mouseLinkDist * mouseLinkDist;
    let lastFrameTime = 0;

    const render = (now = 0) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (width < 768 && now - lastFrameTime < 32) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        // Crisp node-to-node hairline links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxLinkDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxLinkDist) * 0.11;
            ctx.beginPath();
            ctx.strokeStyle =
              a.gold || b.gold
                ? `rgba(226, 185, 111, ${(alpha * 1.15).toFixed(3)})`
                : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Crisp gold cursor constellation link
        if (mouse.active && !reducedMotion) {
          const mdx = a.x - mouse.x;
          const mdy = a.y - mouse.y;
          const mdistSq = mdx * mdx + mdy * mdy;

          if (mdistSq < mouseLinkDistSq) {
            const mdist = Math.sqrt(mdistSq);
            const mAlpha = (1 - mdist / mouseLinkDist) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(226, 185, 111, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Draw crisp node dot
        ctx.beginPath();
        ctx.fillStyle = a.gold
          ? "rgba(226, 185, 111, 0.52)"
          : "rgba(255, 255, 255, 0.28)";
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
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
