import { company } from "@/content/company";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

/** Kennzahlen-Leiste, die leicht in den Hero hineinragt. Alle Werte sind Demo-Werte. */
export function TrustBar() {
  return (
    <div className="relative z-10 -mt-20 md:-mt-24">
      <Container>
        <Reveal>
          <section
            aria-label="Demo-Kennzahlen"
            className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-200/70 sm:p-8 lg:px-12"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:divide-x md:divide-slate-200">
              {company.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col md:px-5 md:first:pl-0 md:last:pr-0 lg:px-8">
                  <dt className="text-sm text-slate-600">{stat.label}</dt>
                  <dd className="order-first mb-1 font-display text-3xl font-extrabold tracking-tight text-navy-900 md:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <span className="rounded-full bg-navy-50 px-2 py-0.5 font-semibold text-navy-700">
                Demo
              </span>
              Alle Kennzahlen sind erfundene Beispielwerte.
            </p>
          </section>
        </Reveal>
      </Container>
    </div>
  );
}
