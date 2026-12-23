import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { company } from "@/content/company";
import "./globals.css";

// Schriften werden von next/font beim Build geladen und selbst gehostet:
// Keine Anfragen an Google-Server im Browser (DSGVO-freundlich).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} – Malerbetrieb in Bremen`,
    template: `%s | ${company.name}`,
  },
  description:
    "Demo-Website eines fiktiven Malerbetriebs aus Bremen: Innenanstrich, Fassade, Tapezier- und Lackierarbeiten.",
  robots: { index: false, follow: false }, // Demo-Website: nicht indexieren
};

export const viewport: Viewport = {
  themeColor: "#0b1f33",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body className="flex min-h-svh flex-col">
        {/* Ohne JavaScript: animierte Inhalte trotzdem sofort sichtbar */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#inhalt"
          className="sr-only z-[60] rounded-full bg-orange-500 px-5 py-3 font-semibold text-navy-900 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
