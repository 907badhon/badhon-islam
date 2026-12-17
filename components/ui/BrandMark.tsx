import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
}

/** Custom geometric gold monogram mark used in the navbar. */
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
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f5deb3" />
          <stop offset="50%" stopColor="#e2b96f" />
          <stop offset="100%" stopColor="#b08439" />
        </linearGradient>
      </defs>

      {/* Dark metallic container */}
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

      {/* Geometric B stem + bowls */}
      <path
        d="M21 18V46M21 18H34.5C39.2 18 42.5 20.8 42.5 24.8C42.5 28.8 39.2 31.5 34.5 31.5H21M21 31.5H36C41.2 31.5 44.5 34.6 44.5 38.8C44.5 43 41.2 46 36 46H21"
        stroke="url(#brand-gold-grad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle code-spark accent dot */}
      <circle cx="48" cy="17" r="2.75" fill="#e2b96f" />
    </svg>
  );
}
