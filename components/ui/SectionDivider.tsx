"use client";

import { motion } from "framer-motion";

export function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
      <div className="relative flex items-center justify-center py-2">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-full origin-center bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
        />
        <span className="absolute flex h-5 w-5 items-center justify-center rounded-full border border-[#e2b96f]/30 bg-[#050505] font-mono text-[9px] text-[#e2b96f]">
          ✦
        </span>
      </div>
    </div>
  );
}
