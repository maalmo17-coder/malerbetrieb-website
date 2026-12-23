import type { IconName } from "@/components/ui/Icon";
import { images, type SiteImage } from "./images";

/* Inhalte der Startseite. Alle Projekte und Bewertungen sind BEISPIELDATEN. */

export type ProcessStep = { title: string; text: string; icon: IconName };

export const processSteps: ProcessStep[] = [
  {
    title: "Anfrage",
    text: "Sie schildern uns Ihr Vorhaben per Telefon oder E-Mail – wir melden uns innerhalb von 24 Stunden.",
    icon: "message",
  },
  {
    title: "Beratung vor Ort",
    text: "Wir sehen uns die Räume an, messen auf und beraten Sie zu Farben, Materialien und Ablauf.",
    icon: "ruler",
  },
  {
    title: "Festpreis-Angebot",
    text: "Sie erhalten ein transparentes, schriftliches Angebot ohne versteckte Kosten.",
    icon: "file",
  },
  {
    title: "Ausführung & Abnahme",
    text: "Termintreu, sauber und mit festem Ansprechpartner – bis zur gemeinsamen Abnahme.",
    icon: "check-circle",
  },
];

export type Project = {
  title: string;
  category: "Innen" | "Außen" | "Gewerbe";
  location: string;
  image: SiteImage;
};

export const projects: Project[] = [
  {
    title: "Badezimmer mit Akzentwand in Petrol",
    category: "Innen",
    location: "Bremen-Schwachhausen",
    image: images.bathroom,
  },
  {
    title: "Fassadensanierung Einfamilienhaus",
    category: "Außen",
    location: "Lilienthal",
    image: images.whiteHouse,
  },
  {
    title: "Offener Wohnbereich",
    category: "Innen",
    location: "Bremen-Horn",
    image: images.livingBright,
  },
  {
    title: "Holzfassade & Lasur",
    category: "Außen",
    location: "Oberneuland",
    image: images.modernHouse,
  },
  {
    title: "Küche & Essbereich",
    category: "Innen",
    location: "Bremen-Findorff",
    image: images.kitchen,
  },
  {
    title: "Showroom in Naturtönen",
    category: "Gewerbe",
    location: "Bremen-Überseestadt",
    image: images.livingWarm,
  },
];

export type Testimonial = {
  name: string;
  location: string;
  project: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

/* Bewusst generische Namen: Es handelt sich nicht um echte Kundinnen und Kunden. */
export const testimonials: Testimonial[] = [
  {
    name: "Beispielkunde A",
    location: "Privathaushalt",
    project: "Innenanstrich, 4 Zimmer",
    text: "Pünktlich, freundlich und unglaublich sauber. Nach drei Tagen war die ganze Wohnung fertig – und kein einziger Farbspritzer auf dem Parkett.",
    rating: 5,
  },
  {
    name: "Beispielkunde B",
    location: "Einfamilienhaus",
    project: "Fassadenanstrich",
    text: "Das Angebot war klar und der Festpreis wurde exakt eingehalten. Unser Haus sieht aus wie neu. Absolut empfehlenswert.",
    rating: 5,
  },
  {
    name: "Beispielkunde C",
    location: "Gewerbekunde",
    project: "Büroräume",
    text: "Die Arbeiten wurden am Wochenende erledigt, damit unser Betrieb weiterlaufen konnte. Super Abstimmung und tolles Ergebnis.",
    rating: 5,
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Ist die Beratung und das Angebot kostenlos?",
    answer:
      "Ja. Die Besichtigung vor Ort in Bremen und Umgebung sowie das schriftliche Angebot sind für Sie unverbindlich und kostenlos.",
  },
  {
    question: "Wie schnell können Sie mit den Arbeiten beginnen?",
    answer:
      "In der Regel können wir innerhalb von zwei bis vier Wochen starten. Kleinere Aufträge oder Notfälle lassen sich oft auch kurzfristiger einplanen.",
  },
  {
    question: "Muss ich meine Möbel selbst ausräumen?",
    answer:
      "Nein. Wir rücken Möbel zur Seite, decken alles sorgfältig ab und räumen nach Abschluss wieder ein – auf Wunsch übernehmen wir auch die Demontage von Lampen und Leisten.",
  },
  {
    question: "Welche Farben verwenden Sie?",
    answer:
      "Wir arbeiten mit hochwertigen Markenfarben, bevorzugt emissionsarm und lösemittelfrei. Für Allergiker und Kinderzimmer empfehlen wir spezielle zertifizierte Produkte.",
  },
  {
    question: "Bieten Sie Festpreise an?",
    answer:
      "Ja. Nach der Besichtigung erhalten Sie ein transparentes Festpreis-Angebot. Zusätzliche Kosten entstehen nur, wenn Sie den Auftrag erweitern möchten.",
  },
];
