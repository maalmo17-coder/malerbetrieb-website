import Image from "next/image";
import { company } from "@/content/company";
import { images } from "@/content/images";
import { contactHref } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

const promises = ["Kostenlose Beratung vor Ort", "Transparentes Festpreis-Angebot", "Saubere Baustelle"];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[680px] items-end overflow-hidden bg-navy-900 pt-32 pb-36 sm:min-h-[760px] md:items-center lg:min-h-[min(100svh,58rem)] lg:pb-44"
    >
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 animate-hero-zoom object-cover object-[72%_center] motion-reduce:animate-none"
      />
      {/* Zweistufige Überlagerung: Verlauf für Lesbarkeit + dunkle Vignette oben für den Header */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/80 to-navy-900/35 md:bg-linear-to-r md:from-navy-950/95 md:via-navy-950/75 md:to-navy-900/10"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-navy-950/60 to-transparent" />

      <Container className="grid items-end gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
            <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-bold text-navy-900">
              Demo
            </span>
            {company.tagline}
          </p>

          <h1 id="hero-title" className="mt-7 text-display text-white">
            Malerarbeiten, die Räume{" "}
            <span className="relative whitespace-nowrap text-orange-400">
              verwandeln
              <svg
                aria-hidden
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-orange-500/80"
              >
                <path
                  d="M3 11C60 5 130 3 297 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-100 sm:text-xl">
            Innenanstrich, Fassade, Tapezier- und Lackierarbeiten in Bremen und Umgebung –
            sorgfältig geplant, sauber ausgeführt und mit einem festen Ansprechpartner.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={contactHref} size="lg" icon="arrow-right">
              Kostenloses Angebot anfordern
            </Button>
            <Button href="/#leistungen" size="lg" variant="outline-light">
              Leistungen entdecken
            </Button>
          </div>

          <ul className="mt-9 grid gap-2.5 text-sm text-navy-100 sm:flex sm:flex-wrap sm:gap-x-6">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-orange-500/20">
                  <Icon name="check" className="size-3 text-orange-400" />
                </span>
                {promise}
              </li>
            ))}
          </ul>
        </div>

        {/* Direkter Kontakt (nur Desktop – mobil übernimmt die Aktionsleiste) */}
        <aside
          aria-label="Schnellkontakt"
          className="hidden w-80 rounded-3xl bg-white/10 p-6 text-white ring-1 ring-white/20 backdrop-blur-xl lg:block"
        >
          <p className="text-sm font-medium text-navy-100">Fragen zu Ihrem Projekt?</p>
          <a
            href={company.phone.href}
            className="group mt-3 flex items-center gap-4 rounded-2xl bg-white p-4 text-navy-900 transition-transform duration-300 ease-(--ease-soft) hover:-translate-y-0.5"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-orange-500 text-navy-900">
              <Icon name="phone" className="size-5" />
            </span>
            <span>
              <span className="block text-xs text-slate-600">Rufen Sie uns an</span>
              <span className="font-display text-lg font-bold">{company.phone.display}</span>
            </span>
          </a>
          <p className="mt-4 flex items-center gap-2 text-sm text-navy-100">
            <Icon name="clock" className="size-4 text-orange-400" />
            {company.openingHours[0].days}, {company.openingHours[0].hours}
          </p>
        </aside>
      </Container>
    </section>
  );
}
