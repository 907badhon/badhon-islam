"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  highlightWords?: string[];
}

export function SplitText({
  text,
  className,
  delay = 0,
  highlightWords = [],
}: SplitTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.26em] gap-y-1", className)}>
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?]/g, "");
        const isHighlighted = highlightWords.includes(clean);

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden py-0.5">
            <motion.span
              className={cn(
                "inline-block will-change-transform",
                isHighlighted && "gradient-shimmer"
              )}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: delay + index * 0.065,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
