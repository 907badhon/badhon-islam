"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles, X } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/cn";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory !== "All") {
      return projects.filter((p) => p.category === selectedCategory);
    }
    return showAll ? projects : projects.slice(0, 3);
  }, [selectedCategory, showAll]);

  const hiddenProject = projects[3];

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="relative scroll-mt-16 py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="04"
            label="Selected Work"
            title="Featured"
            highlight="Projects."
            subtitle="Live full-stack & frontend applications built with Next.js, React, Firebase, Prisma, and TypeScript."
            className="mb-0"
          />

          {/* Category filter pills with Framer Motion layoutId spring */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                    isSelected
                      ? "border-[#e2b96f]/60 text-white font-semibold"
                      : "border-white/12 bg-white/[0.03] text-zinc-400 hover:border-[#e2b96f]/40 hover:text-white"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#e2b96f]/15"
                    />
                  ) : null}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <TiltCard className="glass-card group overflow-hidden rounded-2xl transition-colors hover:border-[#e2b96f]/35 sm:rounded-3xl">
                <div className="grid items-stretch md:grid-cols-12">
                  {/* Left 5 cols: 3D Thumbnail Stage */}
                  <div
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="relative cursor-pointer border-b border-white/[0.08] bg-[#09090d] p-3 md:col-span-5 md:border-r md:border-b-0"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050505] md:h-full">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 42vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
                      <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/15 bg-[#050505]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#e2b96f] backdrop-blur-md">
                          {project.category}
                        </span>
                        <span className="rounded-full border border-white/15 bg-[#050505]/85 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 opacity-90 backdrop-blur-md transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                          Inspect ↗
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right 7 cols: Compact Details & Actions */}
                  <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-zinc-200">
                              {project.title}
                            </h3>
                            <span className="font-mono text-[11px] text-zinc-500">
                              {project.year}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-xs text-zinc-400">
                            {project.tagline}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                          {project.role}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      {/* Tech tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                      <div className="flex items-center gap-2.5">
                        {project.liveUrl ? (
                          <MagneticButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-premium gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </MagneticButton>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="btn-premium inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                          >
                            <span>Explore Architecture</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {project.githubUrl ? (
                          <MagneticButton
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>Source</span>
                          </MagneticButton>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 transition-colors hover:text-[#e2b96f]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Reveal 5th hidden project button */}
        {selectedCategory === "All" && hiddenProject ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-premium inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-semibold"
            >
              <span>
                {showAll
                  ? `Hide ${hiddenProject.title}`
                  : `View ${hiddenProject.title}`}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#e2b96f]" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Case Study Modal rendered via Portal above Navbar */}
      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {activeProject ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveProject(null)}
                  className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
                >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0b12] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <button
                type="button"
                aria-label="Close case study modal"
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white">
                  {activeProject.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-400">
                  {activeProject.role} · {activeProject.year}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-400">{activeProject.tagline}</p>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#050505]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-zinc-200">
                <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
                <span>{activeProject.metrics}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {activeProject.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {(activeProject.liveUrl || activeProject.githubUrl) ? (
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-cyan-400/50 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>View Source</span>
                    </a>
                  ) : null}
                </div>
              ) : (
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-zinc-400">
                  Demo &amp; repository available on request — reach out via the Contact section.
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
}
