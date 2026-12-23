import { company } from "@/content/company";
import { faqs } from "@/content/home";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  return (
    <Section id="faq" tone="sand" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="Häufige Fragen"
            title="Gut zu wissen"
            intro="Ihre Frage ist nicht dabei? Rufen Sie uns einfach an – wir beraten Sie gern persönlich."
          />
          <Button
            href={company.phone.href}
            variant="outline"
            icon="phone"
            iconPosition="start"
            className="mt-8"
          >
            {company.phone.display}
          </Button>
        </div>
        <Accordion items={faqs} />
      </div>
    </Section>
  );
}
