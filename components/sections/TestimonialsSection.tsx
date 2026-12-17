"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () => {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setIndex((i) => (i + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          label="Testimonials"
          title="Trusted by"
          highlight="Teams & Founders."
        />

        <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-600/15 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-cyan-300">
                <Quote className="h-5 w-5" />
              </span>

              <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
                {current.metric}
              </span>
            </div>

            <div className="min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-display text-xl leading-relaxed font-medium text-white sm:text-2xl lg:text-3xl">
                    “{current.quote}”
                  </blockquote>

                  <div className="mt-8">
                    <p className="font-display text-base font-bold text-white">
                      {current.author}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">
                      {current.role} · {current.company}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-8 bg-gradient-to-r from-violet-500 to-cyan-400"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <MagneticButton
                  onClick={prev}
                  ariaLabel="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <ChevronLeft className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={next}
                  ariaLabel="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <ChevronRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
