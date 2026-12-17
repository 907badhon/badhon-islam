import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
}

/** Coding-inspired `<B/>` gold SVG mark used in the navbar. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <defs>
        <linearGradient
          id="brand-gold-grad"
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f5deb3" />
          <stop offset="50%" stopColor="#e2b96f" />
          <stop offset="100%" stopColor="#b08439" />
        </linearGradient>
      </defs>

      {/* Dark container */}
      <rect width="64" height="64" rx="16" fill="#0B0B0F" />
      <rect
        x="1.75"
        y="1.75"
        width="60.5"
        height="60.5"
        rx="14.25"
        stroke="url(#brand-gold-grad)"
        strokeOpacity="0.45"
        strokeWidth="2"
      />

      {/* Left angle bracket `<` */}
      <path
        d="M16 24.5L9.5 32L16 39.5"
        stroke="#e2b96f"
        strokeOpacity="0.85"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Center geometric `B` */}
      <path
        d="M22 21V43M22 21H30.5C33.8 21 35.8 23 35.8 26.2C35.8 29.2 33.8 31.5 30.5 31.5H22M22 31.5H31.5C35 31.5 37 33.8 37 37.2C37 40.6 35 43 31.5 43H22"
        stroke="url(#brand-gold-grad)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Code slash `/` & right bracket `>` */}
      <path
        d="M44.5 22L39.5 42"
        stroke="#f5deb3"
        strokeOpacity="0.75"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M48.5 24.5L55 32L48.5 39.5"
        stroke="#e2b96f"
        strokeOpacity="0.85"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
