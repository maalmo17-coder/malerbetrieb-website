import { images } from "@/content/images";
import { contactHref } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

const points = [
  "Untergrund prüfen, spachteln und schleifen",
  "Präzise Kanten ohne Abklebespuren",
  "Endreinigung – besenrein übergeben",
];

export function Transformation() {
  return (
    <Section tone="navy" labelledBy="vorher-nachher-title" className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-orange-500/10 blur-3xl"
      />
      <div className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="vorher-nachher-title"
            inverted
            eyebrow="Vorher / Nachher"
            title="Der Unterschied liegt im Detail"
            intro="Ein frischer Anstrich verändert die Wirkung eines Raumes komplett. Ziehen Sie den Regler und sehen Sie selbst."
          />
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-navy-100">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-orange-500 text-navy-900">
                  <Icon name="check" className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Button href={contactHref} className="mt-10" icon="arrow-right">
            Ihr Projekt anfragen
          </Button>
        </div>

        <Reveal>
          <BeforeAfterSlider after={images.livingYellowChair} />
          <p className="mt-4 text-sm text-navy-100/70">
            Visualisierung mit Platzhalterfoto – „Vorher“ ist simuliert.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
