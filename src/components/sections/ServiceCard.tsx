import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { contactHref } from "@/content/navigation";
import { Icon } from "@/components/ui/Icon";

type ServiceCardProps = { service: Service; index: number };

/**
 * Leistungskarte mit einheitlichem Bildformat (3:2) auf allen Bildschirmgrößen.
 * Die gesamte Karte ist klickbar (Link über ::after), bleibt aber semantisch ein <article>.
 */
export function ServiceCard({ service, index }: ServiceCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-200/70 transition-[box-shadow,transform] duration-500 ease-(--ease-soft) hover:-translate-y-1.5 hover:shadow-card-hover focus-within:-translate-y-1.5 focus-within:shadow-card-hover">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.06]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-navy-950/45 via-transparent to-transparent"
        />
        <span
          aria-hidden
          className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-bold tracking-wider text-navy-900 backdrop-blur-sm"
        >
          {number}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col px-6 pt-10 pb-6 sm:px-7">
        <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-2xl bg-orange-500 text-navy-900 shadow-lg ring-4 ring-white transition-transform duration-500 ease-(--ease-soft) group-hover:-rotate-6 sm:left-7">
          <Icon name={service.icon} className="size-6" />
        </span>

        <h3 className="text-h3">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>

        <ul aria-label="Schwerpunkte" className="mt-5 flex flex-wrap gap-2">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full bg-sand-50 px-3 py-1 text-sm text-slate-700 ring-1 ring-sand-200"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Link
            href={contactHref}
            className="inline-flex items-center gap-2 font-semibold text-navy-800 transition-colors after:absolute after:inset-0 after:rounded-3xl hover:text-orange-700"
          >
            Jetzt anfragen
            <span className="sr-only">: {service.title}</span>
            <Icon
              name="arrow-right"
              className="size-4 transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Akzentlinie, die beim Hover einläuft */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-orange-500 transition-transform duration-500 ease-(--ease-soft) group-hover:scale-x-100"
      />
    </article>
  );
}
