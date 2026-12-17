"use client";

import { useEffect, useRef } from "react";
import { Briefcase, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { gsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 85%",
            scrub: 2.2,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          label="Experience"
          title="Career"
          highlight="Timeline."
          subtitle="From frontline cyber security incident response to shipping production Next.js & WordPress experiences at BoomDevs."
        />

        <div className="relative pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
            aria-hidden="true"
          />

          {/* GSAP animated gold draw line */}
          <div
            ref={lineRef}
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-gradient-to-b from-[#e2b96f] via-[#f5deb3] to-[#e2b96f]/25 shadow-[0_0_10px_rgba(226,185,111,0.35)] will-change-transform sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-10">
            {experiences.map((exp, idx) => (
              <article key={exp.id} className="exp-card relative">
                {/* Timeline node centered on track */}
                <span
                  className="absolute top-8 -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border border-[#e2b96f]/80 bg-[#050505] shadow-[0_0_12px_rgba(226,185,111,0.35)] sm:-left-[41px]"
                  aria-hidden="true"
                >
                  {idx === 0 ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e2b96f] opacity-35" />
                  ) : null}
                  <span className="h-2 w-2 rounded-full bg-[#e2b96f]" />
                </span>

                {/* Horizontal connector tick */}
                <span
                  className="pointer-events-none absolute top-[41px] -left-[9px] h-px w-3 bg-gradient-to-r from-[#e2b96f]/60 to-transparent sm:-left-[21px] sm:w-5"
                  aria-hidden="true"
                />

                <div className="glass-card rounded-3xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e2b96f]/35 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
                        <Briefcase className="h-3.5 w-3.5 text-zinc-400" />
                        {exp.type}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-300">
                        {exp.company}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs font-semibold text-zinc-200">
                        {exp.period}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-zinc-500">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
