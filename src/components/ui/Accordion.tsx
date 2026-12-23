import type { ReactNode } from "react";
import { Icon } from "./Icon";

type AccordionItem = { question: string; answer: ReactNode };

/**
 * Barrierefreies Akkordeon auf Basis von <details>/<summary>.
 * Funktioniert ohne JavaScript; Tastatur und Screenreader werden nativ unterstützt.
 */
export function Accordion({ items, name = "faq" }: { items: AccordionItem[]; name?: string }) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item) => (
        <details key={item.question} name={name} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold text-navy-900 transition-colors hover:text-navy-600 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-slate-200 transition-[transform,background-color] duration-300 ease-(--ease-soft) group-open:rotate-180 group-open:bg-orange-500 group-open:ring-orange-500">
              <Icon name="chevron-down" className="size-4 text-navy-800" />
            </span>
          </summary>
          <div className="pr-14 pb-6 leading-relaxed text-slate-600">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
