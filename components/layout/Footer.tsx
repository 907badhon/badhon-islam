"use client";

import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { MagneticButton } from "@/components/ui/MagneticButton";

const footerLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] pt-16 pb-10">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Editorial CTA Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-[#e2b96f]" />
              <span>{profile.availability}</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have an idea worth{" "}
              <span className="gradient-shimmer">shipping?</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href={`mailto:${profile.email}`}
              className="btn-premium max-w-full gap-2 rounded-full px-5 py-3 text-xs font-semibold sm:px-6"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{profile.email}</span>
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("contact")}
              className="gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <span>Message Me</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#e2b96f]" />
            </MagneticButton>
          </div>
        </div>

        {/* Middle 3-Column Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2b96f]/30 bg-[#e2b96f]/[0.08] font-display text-xs font-bold text-[#e2b96f]">
                {profile.monogram}
              </span>
              <span className="font-display text-base font-semibold text-white">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Full-Stack Web Developer &amp; Frontend Specialist based in{" "}
              {profile.location}. Building fast, accessible, motion-driven web
              experiences.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
              Connect
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-zinc-300 transition-colors hover:border-[#e2b96f]/40 hover:text-white"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b96f]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
          <p className="font-mono text-xs text-zinc-500">
            {profile.location} · Open for freelance &amp; full-time roles
          </p>

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="group gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#e2b96f]/45 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#e2b96f] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
