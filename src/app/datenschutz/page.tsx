import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/content/company";

export const metadata: Metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p className="rounded-xl bg-orange-50 p-4 text-sm text-orange-700 ring-1 ring-orange-100">
        Platzhalter: {company.sampleNotice} Vor einer Veröffentlichung muss hier eine
        vollständige, rechtlich geprüfte Datenschutzerklärung (DSGVO) stehen.
      </p>
      <h2>Schriftarten</h2>
      <p>
        Die Schriftarten dieser Website werden lokal vom eigenen Server ausgeliefert. Beim
        Aufruf der Seite werden keine Verbindungen zu Google-Servern aufgebaut.
      </p>
      <h2>Bilder</h2>
      <p>
        Die Platzhalterfotos stammen von Unsplash und werden über die Bildoptimierung des
        eigenen Servers ausgeliefert.
      </p>
    </LegalPage>
  );
}
