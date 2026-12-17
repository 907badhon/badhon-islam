"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Download,
  ArrowUpRight,
  Briefcase,
  Sparkles,
  Terminal,
  Clock,
  Command,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [dhakaTime, setDhakaTime] = useState<string>("--:--");
  const [activeTab, setActiveTab] = useState<"config" | "stack">("config");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setDhakaTime(formatted);
      } catch {
        setDhakaTime("GMT+6");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <section
      id="hero"
      className="relative flex items-start justify-center overflow-hidden pt-[104px] pb-10 sm:pt-28 sm:pb-14 lg:min-h-[100svh] lg:items-center lg:pt-28 lg:pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md sm:mb-7 sm:gap-2.5 sm:rounded-full sm:px-4"
            >
              <span className="relative flex h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e2b96f] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e2b96f] sm:h-2.5 sm:w-2.5" />
              </span>
              <span className="font-mono text-[10.5px] leading-snug text-zinc-300 sm:text-xs">
                {profile.availability} · {profile.location}
              </span>
            </motion.div>

            {/* Split text headline */}
            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-[3.75rem]">
              <SplitText
                text={profile.heroHeadline}
                delay={0.2}
                highlightWords={["High-Velocity,", "Pixel-Perfect"]}
              />
            </h1>

            {/* Rotating role line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-sm text-zinc-300 sm:mt-6 sm:gap-3 sm:text-base"
            >
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Sparkles className="h-4 w-4 text-[#e2b96f]" />
                <span>{profile.name}</span>
              </span>
              <span className="text-zinc-600 hidden sm:inline">/</span>
              <div className="relative h-6 w-full overflow-hidden sm:w-auto sm:min-w-[240px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profile.roles[roleIndex]}
                    initial={
                      reducedMotion ? { opacity: 1 } : { y: 18, opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    exit={
                      reducedMotion ? { opacity: 0 } : { y: -18, opacity: 0 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 font-semibold text-[#e2b96f]"
                  >
                    {profile.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg"
            >
              {profile.heroSubheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72 }}
              className="mt-6 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="btn-premium group w-full justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={profile.resumeUrl}
                download="Md-Badhon-Islam-Resume.pdf"
                className="w-full justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-[#e2b96f]/50 hover:bg-white/[0.06] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#e2b96f]" />
                <span>Download Resume</span>
              </MagneticButton>

              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e2b96f]/25 bg-[#e2b96f]/[0.06] px-4 py-2 font-mono text-xs text-[#f5deb3] sm:justify-start">
                <Briefcase className="h-3.5 w-3.5 text-[#e2b96f]" />
                <span>Frontend @ BoomDevs</span>
              </div>
            </motion.div>
          </div>

          {/* Right column: Live Developer Bento Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={
              reducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 1, y: [0, -7, 0], scale: 1 }
            }
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] },
              y: reducedMotion
                ? { duration: 0.8, delay: 0.45 }
                : {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8,
                  },
            }}
            className="lg:col-span-5"
          >
            <TiltCard className="glass-card relative overflow-hidden rounded-2xl border border-white/12 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:rounded-3xl sm:p-6">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sm:pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    badhon.dev — workspace
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200">
                  <Clock className="h-3 w-3 text-zinc-400" />
                  <span>{dhakaTime}</span>
                </span>
              </div>

              {/* Interactive Code Tabs */}
              <div className="mt-3.5 rounded-xl border border-white/[0.08] bg-[#050505] p-3 font-mono text-[11px] leading-relaxed sm:mt-5 sm:rounded-2xl sm:p-4 sm:text-xs">
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("config")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                        activeTab === "config"
                          ? "bg-[#e2b96f]/15 text-[#e2b96f]"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      <Terminal className="h-3 w-3" />
                      <span>developer.config.ts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("stack")}
                      className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                        activeTab === "stack"
                          ? "bg-[#e2b96f]/15 text-[#e2b96f]"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      stack.json
                    </button>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e2b96f]" />
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "config" ? (
                    <motion.div
                      key="config"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-zinc-500">
                        <span className="text-zinc-300">const</span>{" "}
                        <span className="text-[#e2b96f]">engineer</span> =
                        &#123;
                      </p>
                      <p className="pl-4 text-zinc-400">
                        role:{" "}
                        <span className="text-zinc-100">
                          &quot;Frontend Developer&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4 text-zinc-400">
                        company:{" "}
                        <span className="text-zinc-100">
                          &quot;BoomDevs&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4 text-zinc-400">
                        focus: [
                        <span className="text-[#f5deb3]">
                          &quot;Next.js&quot;
                        </span>
                        ,{" "}
                        <span className="text-[#f5deb3]">
                          &quot;React&quot;
                        </span>
                        ,{" "}
                        <span className="text-[#f5deb3]">
                          &quot;Motion&quot;
                        </span>
                        ],
                      </p>
                      <p className="text-zinc-500">&#125;;</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-zinc-500">&#123;</p>
                      <p className="pl-4 text-zinc-400">
                        &quot;ui&quot;:{" "}
                        <span className="text-[#f5deb3]">
                          &quot;Next.js 16 · React · Tailwind&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4 text-zinc-400">
                        &quot;motion&quot;:{" "}
                        <span className="text-[#e2b96f]">
                          &quot;GSAP · Framer Motion · Three.js&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4 text-zinc-400">
                        &quot;backend&quot;:{" "}
                        <span className="text-zinc-100">
                          &quot;Supabase · Firebase · REST&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4 text-zinc-400">
                        &quot;cms&quot;:{" "}
                        <span className="text-zinc-100">
                          &quot;WordPress · Custom Themes&quot;
                        </span>
                      </p>
                      <p className="text-zinc-500">&#125;</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick metrics */}
              <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-2.5">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-2.5 text-center sm:rounded-2xl sm:p-3">
                  <p className="font-display text-lg font-bold text-white">
                    3+
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">
                    Years Exp
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3 text-center">
                  <p className="font-display text-lg font-bold text-white">
                    20+
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">
                    Projects
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3 text-center">
                  <p className="font-display text-lg font-bold text-white">
                    15+
                  </p>
                  <p className="font-mono text-[10px] text-zinc-400">
                    Tech Stack
                  </p>
                </div>
              </div>

              {/* Command palette trigger */}
              <button
                type="button"
                onClick={openCommandPalette}
                className="mt-4 hidden w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left text-xs text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-white lg:flex"
              >
                <span>Quick jump, copy email, or links...</span>
                <kbd className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </button>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-[#e2b96f] sm:bottom-8 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
