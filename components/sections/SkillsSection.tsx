"use client";

import { motion } from "framer-motion";
import { marqueeTechs, skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function SkillsSection() {
  const duplicatedMarquee = [...marqueeTechs, ...marqueeTechs];

  return (
    <section id="skills" className="relative overflow-hidden py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          label="Capabilities"
          title="Tech Stack &"
          highlight="Core Arsenal."
          subtitle="Modern frontend frameworks, UI motion, cloud backends, and performance-driven engineering practices."
        />
      </div>

      {/* Single Sleek Marquee */}
      <div className="relative mb-10 border-y border-white/[0.07] bg-white/[0.015] py-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050505] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050505] to-transparent"
          aria-hidden="true"
        />

        <div className="animate-marquee flex items-center gap-4">
          {duplicatedMarquee.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 transition-colors hover:border-[#e2b96f]/45"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#e2b96f]" />
              <span className="font-display text-sm font-semibold text-white">
                {tech.name}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grouped Skill Cards with Cursor Spotlight */}
      <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="h-full p-6 hover:border-[#e2b96f]/35">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">{group.subtitle}</p>
                </div>
                <span className="rounded-full border border-[#e2b96f]/25 bg-[#e2b96f]/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-[#e2b96f]">
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#e2b96f]/45 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
