import { testimonials } from "@/content/home";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Rating } from "@/components/ui/Rating";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  return (
    <Section labelledBy="stimmen-title">
      <SectionHeading
        id="stimmen-title"
        align="center"
        eyebrow="Beispiel-Bewertungen"
        title="So könnten Kundenstimmen aussehen"
        intro="Alle Bewertungen auf dieser Seite sind erfunden und dienen nur als Demo-Beispiele – es handelt sich nicht um echte Kundinnen und Kunden."
      />

      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <li key={testimonial.name} className={index === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
            <Reveal delay={index * 100} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl bg-sand-50 p-7 ring-1 ring-sand-200 transition-[box-shadow,transform] duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:bg-white hover:shadow-card md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <Rating value={testimonial.rating} />
                  <Badge tone="light">Demo-Bewertung</Badge>
                </div>
                <Icon name="quote" className="mt-6 size-8 text-orange-500" />
                <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-navy-900">
                  <p>{testimonial.text}</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-sand-200 pt-5">
                  <p className="font-display font-bold text-navy-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">
                    {testimonial.project} · {testimonial.location}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
