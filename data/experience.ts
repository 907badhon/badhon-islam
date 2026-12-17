export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  stack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "boomdevs",
    role: "Frontend Developer",
    company: "BoomDevs",
    location: "Dhaka, Bangladesh",
    period: "May 2025 – Present",
    type: "Full-Time",
    highlights: [
      "Architect responsive, pixel-perfect user interfaces using React, Next.js, Tailwind CSS, and SCSS.",
      "Design reusable component systems that accelerate feature delivery across client and internal products.",
      "Integrate Firebase and Supabase backends for real-time data, authentication, and cloud storage.",
      "Convert custom UI/UX designs into clean, maintainable WordPress themes with basic PHP.",
      "Drive Core Web Vitals and performance optimization via lazy loading, code splitting, and image pipelines.",
      "Collaborate through structured Git/GitHub pull request reviews and CI-ready workflows.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SCSS", "Firebase", "Supabase", "WordPress"],
  },
  {
    id: "digicon-333",
    role: "Cyber Security & Technical Support Executive",
    company: "Digicon Technologies Limited (National Helpline 333 Project)",
    location: "Dhaka, Bangladesh",
    period: "Nov 2023 – Apr 2025",
    type: "Full-Time",
    highlights: [
      "Performed frontline cyber incident triage for citizens facing online fraud, social engineering, and account compromises.",
      "Investigated phishing vectors and guided users through account recovery, 2FA hardening, and device hygiene.",
      "Documented and escalated high-severity security incidents with clear technical reproduction notes.",
      "Translated complex security concepts into actionable, calm guidance under high-volume helpline SLAs.",
    ],
    stack: ["Incident Triage", "2FA & Auth Hardening", "Phishing Defense", "Risk Documentation"],
  },
  {
    id: "fullstack-practice",
    role: "Full-Stack Web Developer (Independent & Freelance)",
    company: "Self-Driven Practice & Client Delivery",
    location: "Remote / Dhaka",
    period: "2022 – Present (3+ Years)",
    type: "End-to-End Delivery",
    highlights: [
      "Designed, built, and deployed live full-stack web applications using Next.js, React, Firebase, Supabase, and Vercel.",
      "Implemented secure authentication flows, role-based access, REST API integrations, and responsive dashboards.",
      "Managed end-to-end delivery from architecture planning and UI polish to custom domain DNS and production monitoring.",
    ],
    stack: ["Next.js", "React", "REST APIs", "Vercel", "Auth & DB", "Git/GitHub"],
  },
];
