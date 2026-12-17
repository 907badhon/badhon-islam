"use client";

import { motion } from "framer-motion";
import { Globe, Layers, Database, Gauge } from "lucide-react";
import { services, workflowSteps, type ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const iconMap: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  Globe,
  Layers,
  Database,
  Gauge,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          label="Services"
          title="How I Can"
          highlight="Help You Ship."
          subtitle="End-to-end execution from Figma to production—built for speed, accessibility, and maintainability."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6 hover:border-[#e2b96f]/35">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e2b96f]/25 bg-[#e2b96f]/[0.07] text-[#e2b96f] transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                          {service.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                        {service.number}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#e2b96f]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* How I Work Workflow Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass-card mt-10 rounded-3xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Delivery Workflow
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                From Figma to Production
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              Clean PRs · Weekly Milestones · 95+ Vitals
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/25"
              >
                <span className="font-mono text-xs font-semibold text-zinc-400">{item.step}</span>
                <h4 className="mt-2 font-display text-sm font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
