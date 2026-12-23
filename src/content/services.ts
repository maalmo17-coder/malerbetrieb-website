import type { IconName } from "@/components/ui/Icon";
import { images, type SiteImage } from "./images";

export type Service = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  icon: IconName;
  image: SiteImage;
};

export const services: Service[] = [
  {
    slug: "innenanstrich",
    title: "Innenanstrich",
    description:
      "Saubere Kanten, gleichmäßige Flächen und emissionsarme Farben für Wohn- und Geschäftsräume.",
    highlights: ["Wände & Decken", "Allergikerfreundliche Farben", "Möbelschutz inklusive"],
    icon: "roller",
    image: images.roller,
  },
  {
    slug: "fassade",
    title: "Fassadenanstrich",
    description:
      "Langlebiger Schutz und frische Optik für Ihr Haus – inklusive Untergrundprüfung und Gerüststellung.",
    highlights: ["Rissbeseitigung", "Wetterfeste Systeme", "Gerüst aus einer Hand"],
    icon: "building",
    image: images.facadePainters,
  },
  {
    slug: "tapezieren",
    title: "Tapezieren & Wandgestaltung",
    description:
      "Von Vlies- und Mustertapeten bis zur Akzentwand: Wir setzen Ihre Raumidee präzise um.",
    highlights: ["Vliestapete & Glasfaser", "Akzentwände", "Farbberatung vor Ort"],
    icon: "layers",
    image: images.darkBedroom,
  },
  {
    slug: "lackierarbeiten",
    title: "Lackierarbeiten",
    description:
      "Türen, Fenster, Treppen und Heizkörper – fachgerecht geschliffen, grundiert und lackiert.",
    highlights: ["Türen & Zargen", "Fenster & Heizkörper", "Holz- und Metallschutz"],
    icon: "brush",
    image: images.paintTray,
  },
  {
    slug: "kreativtechniken",
    title: "Spachtel- & Kreativtechniken",
    description:
      "Edle Oberflächen mit Charakter: Kalkputz, Betonoptik, Lasuren und fugenlose Spachteltechniken.",
    highlights: ["Betonoptik", "Kalk- & Lehmputz", "Lasurtechniken"],
    icon: "sparkles",
    image: images.colorStripes,
  },
  {
    slug: "bodenbelaege",
    title: "Bodenbeläge",
    description:
      "Vinyl, Designbelag oder Teppich – fachgerecht verlegt, passend zum neuen Raumkonzept.",
    highlights: ["Designbelag & Vinyl", "Teppichboden", "Untergrundvorbereitung"],
    icon: "floor",
    image: images.hallFloor,
  },
];
