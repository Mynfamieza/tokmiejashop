import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Low-opacity botanical chili & pucuk ubi line-art accents that give soft
 * cream and blush-peach surfaces a handcrafted boutique pantry texture.
 */
export function ChiliBotanicalAccent({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      {...props}
    >
      {/* Delicate curved stem */}
      <path d="M168 28c-16 14-24 31-26 48" />
      <path d="M142 76c-12-8-26-4-34 7" />
      {/* Stylized botanical chili pod */}
      <path d="M138 76c14 14 14 45-4 72-17 25-44 40-72 44 10-16 18-32 23-51 5-20 12-43 27-57 8-8 19-12 26-8Z" />
      <path d="M126 92c-10 14-16 33-22 50" strokeDasharray="3 6" />
      {/* Calyx leaves */}
      <path d="M132 71c5-7 13-11 22-9-2 8-7 14-14 17" />
      <path d="M142 77c9-2 18 2 23 10-8 4-17 4-24-1" />
      {/* Small spice blossom / leaf sprig */}
      <path d="M44 58c16-4 32 4 40 19-16 4-32-4-40-19Z" />
      <path d="M44 58c14 6 25 12 36 18" />
      <circle cx="176" cy="146" r="3" />
      <circle cx="188" cy="162" r="2" />
      <circle cx="52" cy="120" r="2.5" />
    </svg>
  );
}

export function LeafSprigAccent({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      {...props}
    >
      {/* Flowing pucuk ubi / botanical vine */}
      <path d="M28 206c38-44 82-84 146-138" />
      {/* Left leaves */}
      <path d="M84 148c-26-6-42-25-44-48 23 1 42 15 44 48Z" />
      <path d="M122 112c-22-9-34-28-34-49 21 3 36 18 34 49Z" />
      {/* Right leaves */}
      <path d="M104 130c25 6 43 22 48 45-23 0-43-13-48-45Z" />
      <path d="M144 94c24 3 41 16 48 37-22 2-41-9-48-37Z" />
      {/* Tip bud */}
      <path d="M174 68c4-19 16-32 34-36-2 19-14 33-34 36Z" />
      {/* Subtle spice dots */}
      <circle cx="62" cy="64" r="2.5" />
      <circle cx="192" cy="168" r="3" />
      <circle cx="176" cy="182" r="1.8" />
    </svg>
  );
}
