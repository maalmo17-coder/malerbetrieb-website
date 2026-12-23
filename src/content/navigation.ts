export type NavItem = { label: string; href: string };

/**
 * Hauptnavigation. In Phase 1 verweisen die Einträge auf Abschnitte der
 * Startseite. Sobald die Unterseiten existieren, werden nur die hrefs
 * angepasst (z. B. "/#leistungen" → "/leistungen").
 */
export const mainNav: NavItem[] = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Über uns", href: "/#ueber-uns" },
  { label: "Ablauf", href: "/#ablauf" },
  { label: "Projekte", href: "/#projekte" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/#kontakt" },
];

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

export const contactHref = "/#kontakt";
