import Image from "next/image";
import { images } from "@/content/images";
import { contactHref } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

/* Werte statt Qualifikationen: Es werden keine Titel oder Zertifikate behauptet. */
const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "ruler",
    title: "Sorgfältige Vorbereitung",
    text: "Abdecken, Untergrund prüfen, spachteln – die Basis für ein langlebiges Ergebnis.",
  },
  {
    icon: "message",
    title: "Klare Absprachen",
    text: "Ein fester Ansprechpartner, verbindliche Termine und ein schriftliches Angebot.",
  },
  {
    icon: "leaf",
    title: "Emissionsarme Materialien",
    text: "Lösemittelfreie Farben – angenehm für Familien, Allergiker und Büros.",
  },
];

export function About() {
  return (
    <Section id="ueber-uns" tone="sand" labelledBy="ueber-uns-title">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Bildkomposition */}
        <Reveal className="relative order-last pb-10 lg:order-first lg:pb-0">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-card lg:aspect-[4/5]">
            <Image
              src={images.planning.src}
              alt={images.planning.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-4 -bottom-2 w-[42%] overflow-hidden rounded-2xl border-[6px] border-sand-50 shadow-card-hover lg:-right-10 lg:-bottom-10">
            <div className="relative aspect-square">
              <Image
                src={images.paintingTeam.src}
                alt={images.paintingTeam.alt}
                fill
                sizes="(min-width: 1024px) 240px, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute top-5 left-5 rounded-2xl bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm">
            <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <span className="size-2 rounded-full bg-orange-500" />
              Fiktives Beispiel-Unternehmen
            </p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="ueber-uns-title"
            eyebrow="Über uns"
            title="Gutes Handwerk beginnt mit Zuhören"
            intro="Malerei Müller ist ein fiktiver Malerbetrieb aus Bremen, der auf dieser Demo-Website zeigt, wie ein moderner Handwerksauftritt aussehen kann: persönlich, transparent und mit Blick fürs Detail."
          />

          <ul className="mt-10 grid gap-4">
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal
                  delay={index * 90}
                  className="flex gap-5 rounded-2xl bg-white p-5 ring-1 ring-sand-200 transition-shadow duration-300 hover:shadow-card"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-orange-400">
                    <Icon name={value.icon} className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg">{value.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{value.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Button href={contactHref} variant="secondary" icon="arrow-right" className="mt-10">
            Beratungstermin vereinbaren
          </Button>
        </div>
      </div>
    </Section>
  );
}
