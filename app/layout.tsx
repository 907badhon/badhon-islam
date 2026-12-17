import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://badhonislam.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Badhon Islam — Full-Stack Web Developer & Frontend Specialist",
    template: "%s | Md. Badhon Islam",
  },
  description:
    "Portfolio of Md. Badhon Islam, a Dhaka-based Full-Stack Web Developer (Next.js, React, TypeScript, Firebase, Supabase) with 3+ years of experience building fast, modern web applications.",
  keywords: [
    "Md. Badhon Islam",
    "Next.js Developer",
    "React Specialist",
    "Full-Stack Web Developer",
    "Frontend Developer Dhaka",
    "Tailwind CSS",
    "Firebase",
    "Supabase",
    "WordPress Theme Developer",
  ],
  authors: [{ name: "Md. Badhon Islam", url: siteUrl }],
  creator: "Md. Badhon Islam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Md. Badhon Islam Portfolio",
    title: "Md. Badhon Islam — Full-Stack Web Developer & Frontend Specialist",
    description:
      "Crafting high-velocity, pixel-perfect Next.js & React web applications with clean architecture.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Badhon Islam — Full-Stack Web Developer",
    description:
      "Next.js, React, TypeScript, Firebase, Supabase & Modern Frontend Engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#050505] text-[#fafafa] font-sans antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
