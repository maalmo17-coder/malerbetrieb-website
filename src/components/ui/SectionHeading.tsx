import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  /** Für dunkle Abschnitte (Section tone="navy") */
  inverted?: boolean;
  className?: string;
};

/**
 * Überschrift mit dem Marken-Detail „Pinselstrich“: ein kurzer orangefarbener
 * Strich vor der Dachzeile (Eyebrow).
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  inverted = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <p
        className={cn(
          "flex items-center gap-3 text-sm font-semibold tracking-[0.14em] uppercase",
          centered && "justify-center",
          inverted ? "text-orange-400" : "text-orange-700",
        )}
      >
        <span aria-hidden className="h-[3px] w-8 rounded-full bg-orange-500" />
        {eyebrow}
      </p>
      <h2 id={id} className={cn("mt-4 text-h2", inverted ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            inverted ? "text-navy-100/85" : "text-slate-600",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
