"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  Hash,
  Search,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { cn } from "@/lib/cn";

interface CommandAction {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Socials";
  hint?: string;
  icon: "hash" | "copy" | "download" | "external";
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const scrollTo = (id: string) => {
      setOpen(false);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const navActions: CommandAction[] = [
      { id: "nav-hero", label: "Go to Top / Hero", group: "Navigate", icon: "hash", run: () => scrollTo("hero") },
      { id: "nav-about", label: "Go to About", group: "Navigate", icon: "hash", run: () => scrollTo("about") },
      { id: "nav-skills", label: "Go to Skills", group: "Navigate", icon: "hash", run: () => scrollTo("skills") },
      { id: "nav-experience", label: "Go to Experience", group: "Navigate", icon: "hash", run: () => scrollTo("experience") },
      { id: "nav-projects", label: "Go to Projects", group: "Navigate", icon: "hash", run: () => scrollTo("projects") },
      { id: "nav-services", label: "Go to Services & Workflow", group: "Navigate", icon: "hash", run: () => scrollTo("services") },
      { id: "nav-contact", label: "Go to Contact", group: "Navigate", icon: "hash", run: () => scrollTo("contact") },
    ];

    const quickActions: CommandAction[] = [
      {
        id: "copy-email",
        label: "Copy Email Address",
        hint: profile.email,
        group: "Actions",
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopiedToast(true);
          setOpen(false);
          window.setTimeout(() => setCopiedToast(false), 2400);
        },
      },
      {
        id: "download-resume",
        label: "Download Resume PDF",
        hint: "resume-badhon-islam.pdf",
        group: "Actions",
        icon: "download",
        run: () => {
          setOpen(false);
          const link = document.createElement("a");
          link.href = profile.resumeUrl;
          link.download = "Md-Badhon-Islam-Resume.pdf";
          link.click();
        },
      },
    ];

    const socialActions: CommandAction[] = socials.map((s) => ({
      id: `social-${s.id}`,
      label: `Open ${s.label}`,
      hint: s.handle,
      group: "Socials",
      icon: "external",
      run: () => {
        setOpen(false);
        window.open(s.href, "_blank", "noopener,noreferrer");
      },
    }));

    return [...navActions, ...quickActions, ...socialActions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open, filtered, activeIndex]);

  const renderIcon = (icon: CommandAction["icon"]) => {
    switch (icon) {
      case "copy":
        return <Copy className="h-4 w-4 text-zinc-200" />;
      case "download":
        return <Download className="h-4 w-4 text-zinc-200" />;
      case "external":
        return <ExternalLink className="h-4 w-4 text-zinc-400" />;
      default:
        return <Hash className="h-4 w-4 text-zinc-400" />;
    }
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b12] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              {/* Search bar */}
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to section, copy email, or open links..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Close command palette"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Action list */}
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center font-mono text-xs text-zinc-500">
                    No matching commands.
                  </p>
                ) : (
                  filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors",
                        idx === activeIndex
                          ? "bg-white/[0.08] text-white"
                          : "text-zinc-300 hover:bg-white/[0.04]"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        {renderIcon(item.icon)}
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {item.hint ?? item.group}
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono text-[10px] text-zinc-500">
                <span>↑↓ Navigate · ↵ Select</span>
                <span className="inline-flex items-center gap-1">
                  <Command className="h-3 w-3" />K to toggle
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Copied email toast */}
      <AnimatePresence>
        {copiedToast ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full border border-white/20 bg-[#0c0c0e]/95 px-4 py-2.5 font-mono text-xs text-white shadow-[0_12px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Email copied: {profile.email}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
