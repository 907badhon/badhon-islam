"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const sections = [
  { id: "hero", label: "Top" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "principles", label: "Principles" },
  { id: "contact", label: "Contact" },
];

export function FloatingSectionRail() {
  const activeId = useActiveSection(sections.map((s) => s.id));

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.id)}
            aria-label={`Jump to ${section.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={cn(
                "rounded-md border border-white/10 bg-[#050505]/90 px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase opacity-0 transition-all duration-200 group-hover:opacity-100",
                isActive ? "text-[#e2b96f]" : "text-zinc-300"
              )}
            >
              {section.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "h-5 w-1.5 bg-[#e2b96f] shadow-[0_0_8px_rgba(226,185,111,0.5)]"
                  : "h-1.5 w-1.5 bg-zinc-600 group-hover:bg-zinc-300"
              )}
            />
          </button>
        );
      })}
    </aside>
  );
}
