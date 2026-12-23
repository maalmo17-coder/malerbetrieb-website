import Link from "next/link";
import { company } from "@/content/company";
import { legalNav, mainNav } from "@/content/navigation";
import { services } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

/** Aktuelles Jahr – mit "use cache" prerender-fähig (Cache Components). */
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: string }) {
  return (
    <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">
      {children}
    </h2>
  );
}

const linkClass = "text-navy-100/80 transition-colors hover:text-orange-400";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 text-navy-100 lg:pb-0">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="max-w-sm">
          <Logo inverted />
          <p className="mt-6 leading-relaxed text-navy-100/80">
            {company.tagline} – mit Sorgfalt, Termintreue und einem sauberen Ergebnis. Für
            Privatkunden, Hausverwaltungen und Gewerbe in {company.serviceArea}.
          </p>
        </div>

        <div>
          <FooterHeading>Leistungen</FooterHeading>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href="/#leistungen" className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Unternehmen</FooterHeading>
          <ul className="mt-5 space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Kontakt</FooterHeading>
          <address className="mt-5 space-y-4 not-italic">
            <p className="flex gap-3">
              <Icon name="map-pin" className="mt-1 size-5 shrink-0 text-orange-500" />
              <span>
                {company.address.street}
                <br />
                {company.address.zip} {company.address.city}
              </span>
            </p>
            <a href={company.phone.href} className={`flex gap-3 ${linkClass}`}>
              <Icon name="phone" className="mt-1 size-5 shrink-0 text-orange-500" />
              {company.phone.display}
            </a>
            <a href={`mailto:${company.email}`} className={`flex gap-3 break-all ${linkClass}`}>
              <Icon name="mail" className="mt-1 size-5 shrink-0 text-orange-500" />
              {company.email}
            </a>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-sm text-navy-100/70 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {company.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
        <Container className="pb-8 text-xs leading-relaxed text-navy-100/60">
          <p>
            {company.sampleNotice} Fotos: Unsplash (lizenzfreie Platzhalter).
          </p>
        </Container>
      </div>
    </footer>
  );
}
