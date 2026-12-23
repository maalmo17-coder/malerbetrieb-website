import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/content/company";

export const metadata: Metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <p className="rounded-xl bg-orange-50 p-4 text-sm text-orange-700 ring-1 ring-orange-100">
        Platzhalter: {company.sampleNotice} Vor einer Veröffentlichung muss hier ein
        rechtlich geprüftes Impressum (§ 5 DDG) stehen.
      </p>
      <h2>Angaben zum Unternehmen</h2>
      <p>
        {company.legalName}
        <br />
        {company.address.street}
        <br />
        {company.address.zip} {company.address.city}
      </p>
      <h2>Kontakt</h2>
      <p>
        Telefon: {company.phone.display}
        <br />
        E-Mail: {company.email}
      </p>
    </LegalPage>
  );
}
