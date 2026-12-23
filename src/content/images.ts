/**
 * Platzhalterfotos von Unsplash (lizenzfrei, https://unsplash.com/license).
 * Werden später durch echte Projektfotos des Betriebs ersetzt.
 */
export type SiteImage = { src: string; alt: string };

/** Muss exakt zu images.remotePatterns[].search in next.config.ts passen. */
const UNSPLASH_QUERY = "?auto=format&fit=crop&w=2400&q=80";

function unsplash(id: string): string {
  return `https://images.unsplash.com/photo-${id}${UNSPLASH_QUERY}`;
}

export const images = {
  hero: {
    src: unsplash("1615873968403-89e068629265"),
    alt: "Wohnzimmer mit frisch gestrichener, dunkelgrüner Akzentwand und Bildergalerie",
  },
  roller: {
    src: unsplash("1562259949-e8e7689d7828"),
    alt: "Farbroller trägt hellblaue Wandfarbe auf eine weiße Wand auf",
  },
  facadePainters: {
    src: unsplash("1574359411659-15573a27fd0c"),
    alt: "Zwei Maler streichen auf Leitern eine Hausfassade",
  },
  paintTray: {
    src: unsplash("1599619585752-c3edb42a414c"),
    alt: "Farbwanne mit weißer Farbe und Roller auf einer Arbeitsfläche",
  },
  planning: {
    src: unsplash("1503387762-592deb58ef4e"),
    alt: "Handwerksmeister plant ein Projekt anhand von Grundrisszeichnungen",
  },
  paintingTeam: {
    src: unsplash("1595814433015-e6f5ce69614e"),
    alt: "Zwei Personen mit Farbroller und Pinsel bei Malerarbeiten auf abgedecktem Boden",
  },
  colorStripes: {
    src: unsplash("1525909002-1b05e0c869d8"),
    alt: "Farbroller in Grün, Rot, Orange und Blau malen kräftige Farbstreifen",
  },
  darkBedroom: {
    src: unsplash("1617104678098-de229db51175"),
    alt: "Schlafzimmer mit dunkel gestrichener Wand und hellem Holzboden",
  },
  bathroom: {
    src: unsplash("1595514535415-dae8580c416c"),
    alt: "Badezimmer mit petrolfarben gestrichener Wand und Holz-Waschtisch",
  },
  livingYellowChair: {
    src: unsplash("1586023492125-27b2c045efd7"),
    alt: "Helles Wohnzimmer mit weißen Wänden, gelbem Sessel und Eichenparkett",
  },
  livingBright: {
    src: unsplash("1600607687939-ce8a6c25118c"),
    alt: "Offener Wohnbereich mit hellen Wänden und Holzverkleidung",
  },
  livingWarm: {
    src: unsplash("1616486338812-3dadae4b4ace"),
    alt: "Wohnzimmer in warmen Naturtönen mit dekorierter Wand",
  },
  hallFloor: {
    src: unsplash("1581858726788-75bc0f6a952d"),
    alt: "Heller Flur mit weißen Wänden und neu verlegtem Holzboden",
  },
  whiteHouse: {
    src: unsplash("1570129477492-45c003edd2be"),
    alt: "Weiß gestrichenes Einfamilienhaus mit Veranda und gepflegtem Rasen",
  },
  modernHouse: {
    src: unsplash("1600585154340-be6161a56a0c"),
    alt: "Moderne Villa mit dunkler Holzfassade in der Abenddämmerung",
  },
  kitchen: {
    src: unsplash("1484154218962-a197022b5858"),
    alt: "Helle Küche mit weißen Wänden und dunklen Akzenten",
  },
} satisfies Record<string, SiteImage>;
