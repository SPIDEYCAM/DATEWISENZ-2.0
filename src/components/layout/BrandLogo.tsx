import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className, size = 34 }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 540"
      role="img"
      aria-label="DateWiseNZ logo"
      className={cn("shrink-0 text-foreground transition-colors", className)}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="64" y="94" width="384" height="384" rx="24" strokeWidth="14" />
        <path d="M66.5 184 H445.5" strokeWidth="14" />
        <rect x="150" y="58" width="40" height="91" rx="18" strokeWidth="14" />
        <rect x="322" y="58" width="40" height="91" rx="18" strokeWidth="14" />
        <g strokeWidth="12">
          <rect x="94" y="216" width="62" height="62" />
          <rect x="184" y="216" width="62" height="62" />
          <rect x="274" y="216" width="62" height="62" />
          <rect x="364" y="216" width="62" height="62" />
          <rect x="94" y="298" width="62" height="62" />
          <rect x="184" y="298" width="62" height="62" />
          <rect x="274" y="298" width="62" height="62" />
          <rect x="364" y="298" width="62" height="62" />
          <rect x="94" y="380" width="62" height="62" />
          <rect x="184" y="380" width="62" height="62" />
          <rect x="274" y="380" width="62" height="62" />
          <rect x="364" y="380" width="62" height="62" />
        </g>
      </g>
    </svg>
  );
}
