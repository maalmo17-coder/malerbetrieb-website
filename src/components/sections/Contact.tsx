import Image from "next/image";
import type { ReactNode } from "react";
import { company } from "@/content/company";
import { images } from "@/content/images";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

function ContactItem({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-orange-400 ring-1 ring-white/15">
        <Icon name={icon} className="size-5" />
      </span>
      <div>
        <p className="text-sm text-navy-100/75">{label}</p>
        <div className="mt-0.5 font-semibold text-white">{children}</div>
      </div>
    </div>
  );
}

/**
 * Abschluss-Abschnitt mit Handlungsaufforderung und Kontaktdaten.
 * Phase 1 ohne Formular/Backend – Anfragen per Telefon oder E-Mail.
 */
export function Contact() {
  const mailHref = `mailto:${company.email}?subject=${encodeURIComponent("Anfrage über die Website")}`;

  return (
    <section
      id="kontakt"
      aria-labelledby="kontakt-title"
      className="relative isolate overflow-hidden bg-navy-900 py-20 md:py-28"
    >
      <Image
        src={images.facadePainters.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-navy-950 via-navy-900/95 to-navy-800/90" />

      <Container className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="kontakt-title"
            inverted
            eyebrow="Kontakt"
            title="Bereit für frische Farbe? Wir beraten Sie kostenlos."
            intro="Erzählen Sie uns von Ihrem Vorhaben. Wir melden uns innerhalb von 24 Stunden und vereinbaren einen Termin vor Ort – unverbindlich."
          />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={company.phone.href} size="lg" icon="phone" iconPosition="start">
              Jetzt anrufen
            </Button>
            <Button href={mailHref} size="lg" variant="outline-light" icon="mail" iconPosition="start">
              E-Mail schreiben
            </Button>
          </div>
        </div>

        <Reveal>
          <div className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/15 backdrop-blur-md sm:p-9">
            <div className="space-y-7">
              <ContactItem icon="phone" label="Telefon">
                <a href={company.phone.href} className="hover:text-orange-400">
                  {company.phone.display}
                </a>
              </ContactItem>
              <ContactItem icon="mail" label="E-Mail">
                <a href={`mailto:${company.email}`} className="break-all hover:text-orange-400">
                  {company.email}
                </a>
              </ContactItem>
              <ContactItem icon="map-pin" label="Adresse">
                {company.address.street}, {company.address.zip} {company.address.city}
              </ContactItem>
              <ContactItem icon="clock" label="Bürozeiten">
                <ul>
                  {company.openingHours.map((entry) => (
                    <li key={entry.days}>
                      <span className="inline-block w-20 text-navy-100/80">{entry.days}</span>
                      {entry.hours}
                    </li>
                  ))}
                </ul>
              </ContactItem>
            </div>
            <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-relaxed text-navy-100/70">
              Beispieldaten: Telefonnummer, E-Mail und Adresse sind fiktiv.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
