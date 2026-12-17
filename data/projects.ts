export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  year: string;
  role: string;
  metrics: string;
  highlights: string[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "darkhaven",
    title: "DARKHAVEN",
    tagline: "Dark anime-inspired streetwear e-commerce & lookbook",
    description:
      "A Dhaka-based dark anime-inspired streetwear storefront built with Next.js App Router—featuring a full-screen video intro splash, editorial lookbooks, drop collections, and smooth motion transitions.",
    image: "/images/project-darkhaven-thumb.jpg",
    category: "Next.js E-Commerce",
    year: "2026",
    role: "Full-Stack & UI",
    metrics: "Next.js · Video Intro · Lookbook",
    highlights: [
      "Crafted a cinematic full-screen video splash intro with clip-path reveals and Japanese typography.",
      "Built interactive streetwear lookbooks, drop collections, and shop product flows.",
      "Integrated Meta Pixel & Google Analytics alongside responsive mobile-first layouts.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "E-Commerce"],
    liveUrl: "https://darkhaven-silk.vercel.app",
    githubUrl: "",
    featured: true,
  },
  {
    id: "storyhub-next",
    title: "StoryHub",
    tagline: "Full-stack publishing platform with TipTap & Cloudinary",
    description:
      "A modern story and article publishing web application built with Next.js App Router, TipTap rich-text editor, Firebase backend, and Cloudinary media pipelines.",
    image: "/images/project-storyhub-thumb.jpg",
    category: "Next.js Full-Stack",
    year: "2026",
    role: "Full-Stack Developer",
    metrics: "Next.js 16 · TipTap · Firebase",
    highlights: [
      "Integrated TipTap rich-text editor with custom image, link, and typography extensions.",
      "Wired up Cloudinary media uploads alongside Firebase data persistence and slugified URLs.",
      "Built responsive editorial reading and authoring views with Tailwind CSS Typography.",
    ],
    tech: ["Next.js", "TypeScript", "TipTap", "Firebase", "Cloudinary", "Tailwind CSS"],
    liveUrl: "https://storyhub-chi.vercel.app",
    githubUrl: "https://github.com/907badhon/storyhub-next",
    featured: true,
  },
  {
    id: "real-time-quiz",
    title: "QuizArena",
    tagline: "Real-time multiplayer quiz app with live timer & leaderboard",
    description:
      "A fast, real-time multiplayer quiz platform built with React 19, TypeScript, Vite, and Firebase—featuring room creation, Game PIN joining, live timers, leaderboards, and confetti celebrations.",
    image: "/images/project-quiz-thumb.jpg",
    category: "React & Firebase",
    year: "2026",
    role: "Frontend & BaaS",
    metrics: "React 19 · TypeScript · Firebase",
    highlights: [
      "Synced live quiz state and scoring in real time using Firebase.",
      "Added responsive micro-interactions, toast notifications, and confetti effects on completion.",
      "Engineered clean TypeScript state flows bundled with Vite and Tailwind CSS v4.",
    ],
    tech: ["React", "TypeScript", "Firebase", "Tailwind CSS", "Vite"],
    liveUrl: "https://real-time-quiz-ecru.vercel.app",
    githubUrl: "https://github.com/907badhon/real-time-quiz",
    featured: true,
  },
  {
    id: "social-media-app",
    title: "ConnectZone",
    tagline: "Social networking app with Google Auth & Firebase",
    description:
      "A full-stack social networking web application built with React 19, React Router, Firebase, and Tailwind CSS—supporting email & Google authentication, user feeds, and instant toast notifications.",
    image: "/images/project-social-thumb.jpg",
    category: "React & Firebase",
    year: "2026",
    role: "Full-Stack Builder",
    metrics: "React 19 · Router · Firebase",
    highlights: [
      "Implemented multi-view client routing with React Router DOM and responsive layouts.",
      "Connected Firebase authentication and cloud data for live user posts and interactions.",
      "Built clean notification feedback with React Toastify and Tailwind CSS v4.",
    ],
    tech: ["React", "JavaScript", "Firebase", "React Router", "Tailwind CSS"],
    liveUrl: "https://social-media-app-gold-omega.vercel.app",
    githubUrl: "https://github.com/907badhon/social-media-app",
    featured: true,
  },
];
