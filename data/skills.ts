export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export interface MarqueeTech {
  name: string;
  category: string;
}

export const marqueeTechs: MarqueeTech[] = [
  { name: "Next.js", category: "Framework" },
  { name: "React.js", category: "UI Library" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Firebase", category: "BaaS" },
  { name: "Supabase", category: "BaaS" },
  { name: "GSAP", category: "Motion" },
  { name: "Framer Motion", category: "Motion" },
  { name: "WordPress", category: "CMS" },
  { name: "SCSS", category: "Styling" },
  { name: "Vercel", category: "Deployment" },
  { name: "REST APIs", category: "Integration" },
  { name: "Git & GitHub", category: "Workflow" },
  { name: "Core Web Vitals", category: "Performance" },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Interfaces, motion & web vitals",
    accent: "from-violet-500/20 to-cyan-400/10",
    items: [
      "Next.js (App Router)",
      "React.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5 & Semantic Markup",
      "CSS3 & Modern Grid/Flex",
      "Tailwind CSS",
      "SCSS / Sass",
      "Core Web Vitals",
    ],
  },
  {
    id: "backend",
    title: "Backend & BaaS",
    subtitle: "Auth, databases & CMS",
    accent: "from-cyan-400/20 to-violet-500/10",
    items: [
      "Firebase Auth & Firestore",
      "Firebase Hosting",
      "Supabase Auth & Postgres",
      "Supabase Storage",
      "REST APIs",
      "WordPress Development",
      "Basic PHP",
    ],
  },
  {
    id: "tools",
    title: "Workflow & Deployment",
    subtitle: "Shipping fast & cleanly",
    accent: "from-violet-500/20 to-fuchsia-500/10",
    items: [
      "Vercel Edge Deployment",
      "Git & GitHub PR Workflows",
      "Code Splitting & Lazy Loading",
      "Image Optimization",
      "Component Architecture",
      "Responsive Mobile-First QA",
    ],
  },
  {
    id: "motion-ui",
    title: "UI/UX & Motion Craft",
    subtitle: "Interactive design systems & polish",
    accent: "from-emerald-400/15 to-cyan-400/10",
    items: [
      "Framer Motion",
      "GSAP & ScrollTrigger",
      "Figma-to-Code Precision",
      "Design Tokens & Systems",
      "Accessible UI (WCAG)",
      "Micro-Interactions",
    ],
  },
];
