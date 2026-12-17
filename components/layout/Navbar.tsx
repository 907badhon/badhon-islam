"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Command } from "lucide-react";
import { cn } from "@/lib/cn";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { MagneticButton } from "@/components/ui/MagneticButton";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const activeId = useActiveSection(["hero", ...navLinks.map((n) => n.id)]);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40",
        scrolled
          ? "border-b border-white/[0.08] bg-transparent py-1.5 backdrop-blur-md"
          : "py-4"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 sm:px-5",
            scrolled
              ? "border border-transparent bg-transparent py-1"
              : "border border-white/[0.07] bg-white/[0.02] py-2 backdrop-blur-md"
          )}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("hero");
            }}
            className="group flex items-center gap-2.5 focus-visible:rounded-lg"
          >
            <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#e2b96f]/50 bg-[#0B0B0F] ring-2 ring-[#e2b96f]/15 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={profile.avatarUrl}
                alt={profile.shortName}
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-white sm:hidden">
              Badhon<span className="text-[#e2b96f]">.dev</span>
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:inline-block">
              {profile.shortName}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08]"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              aria-label="Open quick command palette"
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/30 hover:text-white lg:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <MagneticButton
              href="#contact"
              onClick={() => handleLinkClick("contact")}
              className="btn-premium group hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex"
            >
              <span>Hire me</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-3 rounded-2xl border border-white/12 bg-[#0a0a0d]/95 p-4 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={cn(
                        "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        activeId === item.id
                          ? "bg-[#e2b96f]/15 text-[#e2b96f]"
                          : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("contact");
                }}
                className="btn-premium mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <span>Hire me</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
