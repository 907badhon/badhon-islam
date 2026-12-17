"use client";

import { motion } from "framer-motion";
import { Code2, Gauge, Layers, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const principles = [
  {
    id: "pixel-precision",
    number: "01",
    title: "Pixel-Accurate UI Craft",
    description:
      "Every spacing token, typography scale, and responsive breakpoint is translated faithfully from Figma to production code.",
    tag: "Design Fidelity",
    icon: Sparkles,
  },
  {
    id: "performance-first",
    number: "02",
    title: "95+ Core Web Vitals Mindset",
    description:
      "Code splitting, next/image optimization, and zero-CLS layouts are built in from day one—not bolted on after launch.",
    tag: "Speed & SEO",
    icon: Gauge,
  },
  {
    id: "clean-architecture",
    number: "03",
    title: "Modular TypeScript Systems",
    description:
      "Reusable components, strict TypeScript interfaces, and clean Git PR workflows that teams can scale without friction.",
    tag: "Maintainability",
    icon: Code2,
  },
  {
    id: "end-to-end",
    number: "04",
    title: "Full-Stack Ownership",
    description:
      "From React/Next.js frontends and GSAP motion to Firebase/Supabase backends and Vercel deployments, I own the full flow.",
    tag: "Reliable Delivery",
    icon: Layers,
  },
];

export function PrinciplesSection() {
  return (
    <section id="principles" className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          label="Standards"
          title="Engineering"
          highlight="Principles."
          subtitle="How I approach every interface, component system, and production release."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="h-full p-6 hover:border-[#e2b96f]/35">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e2b96f]/25 bg-[#e2b96f]/[0.07] text-[#e2b96f] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-[#e2b96f]">
                      {item.tag}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
