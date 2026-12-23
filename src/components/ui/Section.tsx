import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type SectionTone = "white" | "sand" | "navy";

const tones: Record<SectionTone, string> = {
  white: "bg-white",
  sand: "bg-sand-50",
  navy: "bg-navy-900 text-navy-100 [&_h2]:text-white [&_h3]:text-white",
};

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  /** Beschriftung für Screenreader, verweist auf die ID der Überschrift. */
  labelledBy?: string;
};

export function Section({
  id,
  tone = "white",
  className,
  containerClassName,
  labelledBy,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-20 sm:py-24 lg:py-32", tones[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
