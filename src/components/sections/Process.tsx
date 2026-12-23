import { processSteps } from "@/content/home";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Process() {
  return (
    <Section id="ablauf" labelledBy="ablauf-title">
      <SectionHeading
        id="ablauf-title"
        align="center"
        eyebrow="So arbeiten wir"
        title="In vier Schritten zum neuen Raumgefühl"
        intro="Klare Abläufe, feste Ansprechpartner und keine Überraschungen – von der ersten Anfrage bis zur Abnahme."
      />

      <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Verbindungslinie (Desktop) */}
        <span
          aria-hidden
          className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-orange-500/0 via-orange-500/60 to-orange-500/0 lg:block"
        />
        {processSteps.map((step, index) => (
          <li key={step.title} className="relative">
            <Reveal delay={index * 110} className="flex flex-col items-center text-center">
              <span className="relative grid size-16 place-items-center rounded-2xl bg-navy-900 text-white shadow-card">
                <Icon name={step.icon} className="size-7" />
                <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-orange-500 font-display text-sm font-bold text-navy-900 ring-4 ring-white">
                  {index + 1}
                </span>
              </span>
              <h3 className="mt-6 text-h3">{step.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-slate-600">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
