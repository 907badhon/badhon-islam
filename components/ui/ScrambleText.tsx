"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_•";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

export function ScrambleText({
  text,
  className,
  triggerOnHover = true,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const reducedMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (reducedMotion) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
    }

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  }, [text, reducedMotion]);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
