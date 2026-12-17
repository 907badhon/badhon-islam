export interface StatCounter {
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpa?: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  title: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  availability: string;
  resumeUrl: string;
  avatarUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutSummary: string;
  aboutEngineeringNote: string;
  currentlyExploring: string[];
  stats: StatCounter[];
  education: EducationItem[];
  languages: { name: string; level: string }[];
}

export const profile: ProfileData = {
  name: "Md. Badhon Islam",
  shortName: "Badhon Islam",
  monogram: "BI",
  title: "Full-Stack Web Developer (Next.js & React) | Frontend Specialist",
  roles: [
    "Next.js Developer",
    "React Specialist",
    "Full-Stack Builder",
    "UI & Motion Engineer",
  ],
  location: "Dhaka, Bangladesh",
  email: "Badhonislam891@gmail.com",
  phone: "+8801758-445614",
  whatsappUrl: "https://wa.me/8801758445614",
  availability: "Available for freelance & full-time roles",
  resumeUrl: "/resume-badhon-islam.pdf",
  avatarUrl: "/images/avatar.jpg",
  heroHeadline: "Crafting High-Velocity, Pixel-Perfect Web Experiences.",
  heroSubheadline:
    "Full-Stack Web Developer with 3+ years of experience shipping fluid Next.js & React interfaces, scalable Firebase/Supabase backends, and fast, production-ready digital products.",
  aboutSummary:
    "I'm Md. Badhon Islam, a Dhaka-based Full-Stack Web Developer specializing in Next.js, React, and modern TypeScript architectures. Over the past 3+ years, I've delivered end-to-end web applications—from Figma-accurate responsive UIs and WordPress theme integrations to authenticated cloud backends and Core Web Vitals optimization.",
  aboutEngineeringNote:
    "Currently building production interfaces at BoomDevs, I focus on turning complex product ideas into clean, reusable component systems with fluid motion, strict TypeScript safety, and fast initial loads across every device.",
  currentlyExploring: [
    "Next.js App Router & RSC",
    "GSAP & Framer Motion",
    "Supabase Edge Workflows",
    "Design Systems",
  ],
  stats: [
    {
      label: "Years Building",
      value: 3,
      suffix: "+",
      detail: "React, Next.js & Full-Stack",
    },
    {
      label: "Projects Built",
      value: 20,
      suffix: "+",
      detail: "Web apps, UIs & themes",
    },
    {
      label: "Core Stack",
      value: 15,
      suffix: "+",
      detail: "Frontend, BaaS & Motion",
    },
    {
      label: "Full-Time Roles",
      value: 2,
      suffix: "",
      detail: "BoomDevs & Digicon",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering (CSE)",
      institution: "Daffodil International University",
      period: "2019 – 2023",
      location: "Dhaka, Bangladesh",
      gpa: "GPA: 3.09 / 4.00",
    },
    {
      degree: "Diploma in Computer Technology",
      institution: "TMSS Technical Institute",
      period: "2015 – 2019",
      location: "Bogura, Bangladesh",
    },
  ],
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Professional" },
  ],
};
