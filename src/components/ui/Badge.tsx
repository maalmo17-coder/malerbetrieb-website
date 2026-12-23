import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "orange" | "navy" | "light" | "glass";

const tones: Record<BadgeTone, string> = {
  orange: "bg-orange-50 text-orange-700 ring-orange-100",
  navy: "bg-navy-50 text-navy-700 ring-navy-100",
  light: "bg-white text-navy-800 ring-slate-200",
  glass: "bg-white/10 text-white ring-white/25 backdrop-blur-sm",
};

type BadgeProps = { children: ReactNode; tone?: BadgeTone; className?: string };

export function Badge({ children, tone = "orange", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Kennzeichnung für fiktive Inhalte (Bewertungen, Kennzahlen, Projekte). */
export function SampleBadge({ className, tone = "navy" }: { className?: string; tone?: BadgeTone }) {
  return (
    <Badge tone={tone} className={className}>
      Beispieldaten
    </Badge>
  );
}
