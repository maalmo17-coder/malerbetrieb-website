import Link from "next/link";
import { cn } from "@/lib/cn";
import { company } from "@/content/company";

type LogoProps = { inverted?: boolean; className?: string; onClick?: () => void };

/** Wort-Bild-Marke: dunkelblaues Signet mit orangefarbenem Pinselstrich. */
export function Logo({ inverted = false, className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label={`${company.name} – zur Startseite`}
    >
      <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden>
        <rect width="40" height="40" rx="10" className={inverted ? "fill-white" : "fill-navy-800"} />
        <path
          d="M9 27V13l6.5 9L22 13v14"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={inverted ? "stroke-navy-900" : "stroke-white"}
        />
        <path
          d="M25 29c2.5-1 4.2-4.6 5.4-9.4.4-1.7 1.3-5.2 1.6-6.6"
          fill="none"
          strokeWidth="3.4"
          strokeLinecap="round"
          className="stroke-orange-500 transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-0.5"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-tight",
            inverted ? "text-white" : "text-navy-900",
          )}
        >
          Malerei Müller
        </span>
        <span
          className={cn(
            "mt-1 text-[0.7rem] font-medium tracking-[0.16em] uppercase",
            inverted ? "text-navy-100/80" : "text-slate-500",
          )}
        >
          Bremen · seit {company.foundedYear}
        </span>
      </span>
    </Link>
  );
}
