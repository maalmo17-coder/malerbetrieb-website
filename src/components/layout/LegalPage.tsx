import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SampleBadge } from "@/components/ui/Badge";

/** Einfaches Layout für Textseiten wie Impressum und Datenschutz. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-sand-50 pt-36 pb-24 md:pt-44">
      <Container width="narrow">
        <SampleBadge />
        <h1 className="mt-4 text-h2">{title}</h1>
        <div className="mt-10 space-y-6 rounded-3xl bg-white p-7 leading-relaxed shadow-card ring-1 ring-slate-200/70 sm:p-10 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:first:mt-0">
          {children}
        </div>
      </Container>
    </div>
  );
}
