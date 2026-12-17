"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  highlight,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-9 max-w-3xl", className)}
    >
      <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#e2b96f]/25 bg-[#e2b96f]/[0.06] px-3.5 py-1.5 font-mono text-xs tracking-widest text-zinc-200 uppercase">
        <span className="font-semibold text-[#e2b96f]">{index}</span>
        <span className="h-1 w-1 rounded-full bg-[#e2b96f]/50" />
        <ScrambleText text={label} />
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {highlight ? <span className="gradient-shimmer">{highlight}</span> : null}
      </h2>

      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
