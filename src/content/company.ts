/**
 * BEISPIELDATEN – „Malerei Müller“ ist ein fiktives Unternehmen.
 * Telefonnummer, Adresse, E-Mail und Kennzahlen sind frei erfunden.
 * - Die Rufnummer ist absichtlich ungültig (Ortsrufnummern beginnen nie mit 0).
 * - Die Domain endet auf „.example“ (für Beispiele reserviert, RFC 2606).
 * - Es werden bewusst keine Qualifikationen (z. B. Meistertitel) behauptet.
 */
export const company = {
  name: "Malerei Müller",
  legalName: "Malerei Müller (fiktives Demo-Unternehmen)",
  tagline: "Fiktiver Malerbetrieb aus Bremen",
  description: "Maler- und Lackierarbeiten für Wohnungen, Häuser und Gewerbeflächen",
  sampleNotice:
    "Demo-Website: Malerei Müller ist ein fiktives Unternehmen. Alle Kontaktdaten, Kennzahlen, Projekte und Bewertungen sind Beispieldaten.",
  foundedYear: 1998,
  phone: { display: "0421 000 000-0", href: "tel:+4942100000000" },
  email: "info@malerei-mueller.example",
  address: {
    street: "Musterstraße 12",
    zip: "28195",
    city: "Bremen",
  },
  openingHours: [
    { days: "Mo – Fr", hours: "7:00 – 17:00 Uhr" },
    { days: "Sa", hours: "nach Vereinbarung" },
  ],
  serviceArea: "Bremen, Delmenhorst, Achim, Lilienthal und Umgebung",
  /** Demo-Kennzahlen – werden auf der Seite als Beispielwerte gekennzeichnet. */
  stats: [
    { value: "25+", label: "Jahre Erfahrung" },
    { value: "1.800+", label: "Projekte" },
    { value: "14", label: "Personen im Team" },
    { value: "4,9 / 5", label: "Bewertung" },
  ],
} as const;
