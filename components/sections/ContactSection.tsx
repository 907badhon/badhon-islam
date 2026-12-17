"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please add a short subject."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("sending");
    setFeedback("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        `EmailJS keys are not configured in .env.local yet. You can reach me directly at ${profile.email}.`
      );
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_name: profile.name,
        },
        { publicKey }
      );

      setStatus("sent");
      setFeedback("Message sent! I will get back to you within 24 hours.");
      reset();
    } catch {
      setStatus("error");
      setFeedback(
        `Something went wrong sending via EmailJS. Please email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <section id="contact" className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="07"
          label="Get In Touch"
          title="Let’s Build Something"
          highlight="Extraordinary."
          subtitle="Have a Next.js app, WordPress integration, or full-stack product in mind? Send a message or reach out directly."
        />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Direct Contact & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-white">Direct Channels</h3>
              <div className="mt-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors hover:border-[#e2b96f]/40">
                  <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e2b96f]/25 bg-[#e2b96f]/[0.08] text-[#e2b96f]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-zinc-500">Email</p>
                      <p className="truncate text-xs font-medium text-white sm:text-sm">{profile.email}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-[#e2b96f]/45 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#e2b96f]" />
                        <span className="text-[#e2b96f]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors hover:border-[#e2b96f]/40"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#e2b96f]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-zinc-500">Phone</p>
                      <p className="truncate text-xs font-medium text-white">{profile.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-zinc-500">Location</p>
                      <p className="truncate text-xs font-medium text-white">{profile.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold tracking-wider text-zinc-300 uppercase">
                  Developer &amp; Professional Profiles
                </h3>
                <span className="font-mono text-[10px] text-[#e2b96f]">Priority</span>
              </div>

              {/* Primary focus: GitHub & LinkedIn */}
              <div className="mt-4 space-y-2.5">
                {socials
                  .filter((s) => s.id === "github" || s.id === "linkedin")
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#e2b96f]/25 bg-[#e2b96f]/[0.05] px-4 py-3 transition-colors hover:border-[#e2b96f]/60 hover:bg-[#e2b96f]/[0.09]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{s.label}</p>
                        <p className="font-mono text-[11px] text-[#e2b96f]/85">{s.handle}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#e2b96f] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
              </div>

              {/* Secondary: Facebook & WhatsApp */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {socials
                  .filter((s) => s.id !== "github" && s.id !== "linkedin")
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* EmailJS Form (Compact) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-3xl p-5 sm:p-6 lg:col-span-7"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="font-display text-base font-bold text-white">Send a Quick Message</h3>
              <span className="font-mono text-[11px] text-[#e2b96f]">Replies &lt; 24h</span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Doe"
                    {...register("name")}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#e2b96f]/60 focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1 font-mono text-[11px] text-rose-400">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#e2b96f]/60 focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1 font-mono text-[11px] text-rose-400">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Next.js Web App / Frontend Role"
                  {...register("subject")}
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#e2b96f]/60 focus:outline-none"
                />
                {errors.subject ? (
                  <p className="mt-1 font-mono text-[11px] text-rose-400">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] text-zinc-300"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  placeholder="Tell me about your timeline, goals, and tech stack..."
                  {...register("message")}
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#e2b96f]/60 focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 font-mono text-xs text-rose-400">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                    status === "sent"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                      : "border-amber-400/30 bg-amber-400/10 text-amber-200"
                  }`}
                >
                  {status === "sent" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              ) : null}

              <MagneticButton
                type="submit"
                disabled={status === "sending"}
                className="btn-premium w-full gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
              >
                <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
                <Send className="h-4 w-4" />
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
