"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Languages, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(Number.isInteger(value) ? Math.round(current) : Number(current.toFixed(1)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, reducedMotion]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-white sm:text-4xl">
      {display}
      <span className="text-[#e2b96f]">{suffix}</span>
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          label="About Me"
          title="Product-Minded"
          highlight="Frontend Engineer."
          subtitle="Combining 3+ years of modern React & Next.js craftsmanship with clean design systems and high-velocity delivery."
        />

        <div className="space-y-8">
          {/* Top Row: Portrait + Story & Focus (Balanced height) */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Portrait with 3D Tilt & animated gold border */}
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <TiltCard className="mx-auto max-w-sm">
                <div className="relative overflow-hidden rounded-3xl p-[1.5px] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                  <div
                    className="animate-border-spin pointer-events-none absolute -inset-[50%] bg-[conic-gradient(from_0deg,#e2b96f,#3f3f46,#050505,#e2b96f)] opacity-85"
                    aria-hidden="true"
                  />
                  <div className="relative overflow-hidden rounded-[22px] bg-[#0a0a0c]">
                    <Image
                      src={profile.avatarUrl}
                      alt={`${profile.name} portrait`}
                      width={600}
                      height={720}
                      className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-widest text-[#e2b96f] uppercase backdrop-blur-md">
                      01 // DEV
                    </span>
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/95 via-[#050505]/45 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#050505]/85 px-3.5 py-2 backdrop-blur-md">
                      <span className="font-mono text-[11px] text-zinc-200">
                        {profile.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#e2b96f]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e2b96f] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e2b96f]" />
                        </span>
                        <span>Open to work</span>
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* Story & Focus */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="space-y-5 lg:col-span-7"
            >
              <blockquote className="border-l-2 border-[#e2b96f]/60 pl-4 font-display text-xl leading-snug font-medium text-white sm:text-2xl">
                &ldquo;Clean architecture, purposeful motion, and interfaces that feel effortless on every screen.&rdquo;
              </blockquote>

              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                {profile.aboutSummary}
              </p>

              <SpotlightCard className="p-6 hover:border-[#e2b96f]/35">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-200 uppercase">
                  <Layers className="h-4 w-4 text-[#e2b96f]" />
                  <span>Engineering Craft &amp; Current Focus</span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {profile.aboutEngineeringNote}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.currentlyExploring.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#e2b96f]/45 hover:text-white"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#e2b96f]" />
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Full-Width Bento Row: Animated Stat Counters */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full p-5 hover:border-[#e2b96f]/40">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-1.5 text-sm font-semibold text-zinc-200">{stat.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{stat.detail}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Full-Width Bento Row: Education & Languages */}
          <div className="grid gap-4 md:grid-cols-12">
            <SpotlightCard className="p-6 hover:border-[#e2b96f]/35 md:col-span-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-300 uppercase">
                <GraduationCap className="h-4 w-4 text-[#e2b96f]" />
                <span>Education</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {profile.education.map((edu) => (
                  <div key={edu.degree} className="border-l border-[#e2b96f]/45 pl-3.5">
                    <p className="text-sm font-semibold text-white">{edu.degree}</p>
                    <p className="mt-1 text-xs text-zinc-400">{edu.institution}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#e2b96f]/85">
                      {edu.period}
                      {edu.gpa ? ` · ${edu.gpa}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6 hover:border-[#e2b96f]/35 md:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-300 uppercase">
                <Languages className="h-4 w-4 text-[#e2b96f]" />
                <span>Languages</span>
              </div>
              <ul className="space-y-2.5">
                {profile.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-[#e2b96f]/30"
                  >
                    <span className="text-sm font-medium text-white">{lang.name}</span>
                    <span className="font-mono text-xs text-[#e2b96f]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
