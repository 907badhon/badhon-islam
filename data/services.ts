export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: "Globe" | "Layers" | "Database" | "Gauge";
}

export const services: ServiceItem[] = [
  {
    id: "nextjs-websites",
    number: "01",
    title: "Next.js & React Web Apps",
    description:
      "Custom, responsive web applications and landing pages built with App Router, TypeScript, and fluid motion that feel effortless on every screen.",
    deliverables: [
      "Pixel-perfect UI",
      "SEO & Open Graph",
      "Framer Motion & GSAP",
    ],
    icon: "Globe",
  },
  {
    id: "wordpress-integration",
    number: "02",
    title: "WordPress Theme Integration",
    description:
      "Transforming custom Figma or agency designs into clean, fast, and easy-to-manage WordPress themes with modular SCSS and reliable PHP.",
    deliverables: ["Custom Themes", "ACF & CPT Setup", "Responsive Polish"],
    icon: "Layers",
  },
  {
    id: "baas-backends",
    number: "03",
    title: "Firebase & Supabase Backends",
    description:
      "End-to-end authentication, real-time databases, file storage, and clean API integrations so your frontend is backed by fast, reliable cloud data.",
    deliverables: ["Auth & Roles", "Firestore / Postgres", "Cloud Storage"],
    icon: "Database",
  },
  {
    id: "performance-optimization",
    number: "04",
    title: "Performance & Core Web Vitals",
    description:
      "Auditing and eliminating bottlenecks through code splitting, lazy loading, next/image optimization, and clean bundle architecture for 95+ Lighthouse scores.",
    deliverables: ["95+ Lighthouse", "Bundle Splitting", "Image Pipelines"],
    icon: "Gauge",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Discovery & Figma Audit",
    description:
      "Align on goals, user flows, breakpoints, and component tokens before writing code.",
  },
  {
    step: "02",
    title: "Component Architecture",
    description:
      "Build clean, reusable React/Next.js modules with TypeScript and responsive styling.",
  },
  {
    step: "03",
    title: "Backend & Motion Polish",
    description:
      "Wire up Firebase/Supabase/REST APIs alongside 60fps Framer Motion & GSAP polish.",
  },
  {
    step: "04",
    title: "Vitals QA & Launch",
    description:
      "Audit Core Web Vitals, accessibility, and SEO before deploying smoothly to Vercel.",
  },
];
