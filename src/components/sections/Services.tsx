import { services } from "@/content/services";
import { contactHref } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <Section id="leistungen" labelledBy="leistungen-title" className="pt-24 md:pt-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="leistungen-title"
          eyebrow="Leistungen"
          title="Alles aus einer Hand – innen wie außen"
          intro="Ob einzelnes Zimmer oder komplettes Mehrfamilienhaus: Wir planen, koordinieren und führen aus. Sauber, termintreu und zum vereinbarten Preis."
        />
        <Button href={contactHref} variant="outline" icon="arrow-right" className="self-start md:self-auto">
          Projekt besprechen
        </Button>
      </div>

      <ul className="mt-14 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <li key={service.slug}>
            <Reveal delay={(index % 3) * 90} className="h-full">
              <ServiceCard service={service} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
