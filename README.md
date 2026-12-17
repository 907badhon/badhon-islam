# Md. Badhon Islam — Developer Portfolio

A dark-themed, motion-driven personal portfolio built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis**, **Three.js**, **React Hook Form + Zod**, and **EmailJS**.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your EmailJS credentials:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Your production domain (used for Open Graph metadata).
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`: Your EmailJS service ID.
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`: Your EmailJS template ID (expects `from_name`, `from_email`, `subject`, `message`, `to_name`).
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`: Your EmailJS public key.

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build check**
   ```bash
   npm run build
   ```

## Customizing Content (`/data`)

All portfolio content is separated from UI components inside `/data`:

- `data/profile.ts`: Name, rotating roles, bio, security story, stat counters, education, languages, and `resumeUrl` / `avatarUrl`.
- `data/experience.ts`: Career timeline items rendered by `ExperienceSection`.
- `data/skills.ts`: Infinite marquee items and grouped skill cards.
- `data/projects.ts`: Project cards (title, tagline, description, image path, tech stack, `liveUrl`, `githubUrl`).
- `data/services.ts`: Four service cards and deliverables.
- `data/testimonials.ts`: Carousel quotes, authors, roles, and metrics.
- `data/socials.ts`: Social links rendered in the Contact section and Footer.

### Replacing Placeholders
- **Profile Photo**: Replace `/public/images/avatar-placeholder.svg` (or add `/public/images/avatar.jpg` and update `avatarUrl` in `data/profile.ts`).
- **Resume PDF**: Place your PDF at `/public/resume-badhon-islam.pdf` (matching `resumeUrl` in `data/profile.ts`).
- **Project Screenshots**: Add images to `/public/images/` and update each project's `image` field in `data/projects.ts`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Click **Deploy** — Next.js App Router, `next/image`, and Open Graph image generation work out of the box.
