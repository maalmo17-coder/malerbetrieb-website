import { company } from "@/content/company";
import { contactHref } from "@/content/navigation";
import { Button } from "@/components/ui/Button";

/**
 * Feste Aktionsleiste am unteren Bildschirmrand (nur Smartphone/Tablet).
 * Handwerkskunden rufen mobil am häufigsten direkt an.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(11_31_51/0.2)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        <Button href={company.phone.href} variant="secondary" icon="phone" iconPosition="start" fullWidth>
          Anrufen
        </Button>
        <Button href={contactHref} fullWidth>
          Angebot
        </Button>
      </div>
    </div>
  );
}
