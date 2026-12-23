"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { SiteImage } from "@/content/images";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

type BeforeAfterSliderProps = {
  /** Vorher-Bild. Ohne eigenes Foto wird das Nachher-Bild per Filter „gealtert“. */
  before?: SiteImage;
  after: SiteImage;
};

/**
 * Vorher/Nachher-Vergleich. Bedienung per Maus, Touch und Tastatur über ein
 * unsichtbares <input type="range"> – dadurch nativ barrierefrei.
 * `touch-action: pan-y` sorgt dafür, dass man auf Smartphones weiterhin
 * vertikal über den Regler scrollen kann.
 */
export function BeforeAfterSlider({ before, after }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [touched, setTouched] = useState(false);
  const inputId = useId();
  const beforeImage = before ?? after;

  return (
    <div className="group/slider relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy-800 shadow-card-hover ring-1 ring-white/10 select-none lg:aspect-[16/11]">
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(min-width: 1024px) 680px, 100vw"
        className="object-cover"
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden
      >
        <Image
          src={beforeImage.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 680px, 100vw"
          className={
            before
              ? "object-cover"
              : "object-cover brightness-[0.72] contrast-[0.82] grayscale-[0.9] sepia-[0.3]"
          }
        />
      </div>

      {/* Beschriftungen – blenden aus, wenn der Regler sie überdeckt */}
      <span
        className={cn(
          "absolute top-4 left-4 rounded-full bg-navy-950/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-md transition-opacity duration-300",
          position < 18 && "opacity-0",
        )}
      >
        Vorher
      </span>
      <span
        className={cn(
          "absolute top-4 right-4 rounded-full bg-orange-500 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-navy-900 uppercase transition-opacity duration-300",
          position > 82 && "opacity-0",
        )}
      >
        Nachher
      </span>

      {/* Trennlinie mit Griff */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white/90 shadow-[0_0_24px_rgb(0_0_0/0.35)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-white text-navy-900 shadow-xl ring-[6px] ring-white/35 transition-transform duration-300 ease-(--ease-soft) group-hover/slider:scale-110 group-has-[:focus-visible]/slider:ring-orange-500">
          <Icon name="chevrons-horizontal" className="size-6" />
        </span>
      </div>

      {/* Bedienhinweis, verschwindet nach der ersten Interaktion */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-navy-950/75 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-opacity duration-500",
          touched && "opacity-0",
        )}
      >
        Regler ziehen zum Vergleichen
      </span>

      <label htmlFor={inputId} className="sr-only">
        Vorher-Nachher-Vergleich verschieben
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => {
          setPosition(Number(event.target.value));
          setTouched(true);
        }}
        aria-valuetext={`${position} Prozent Vorher-Ansicht`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
