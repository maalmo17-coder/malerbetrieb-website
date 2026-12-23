"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company } from "@/content/company";
import { contactHref, mainNav } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

const SCROLL_THRESHOLD = 24;
const DESKTOP_QUERY = "(min-width: 1024px)";

/** Liefert true, sobald die Seite ein Stück gescrollt wurde. */
function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [threshold]);

  return scrolled;
}

/** Ermittelt den Abschnitt der Startseite, der gerade im Blick ist (Scroll-Spy). */
function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!enabled) return;
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // Aktiv ist der Abschnitt, der die Bildschirmmitte schneidet.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key, enabled]);

  return enabled ? active : null;
}

const sectionIds = mainNav.map((item) => item.href.split("#")[1] ?? "");

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const activeSection = useActiveSection(sectionIds, isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Auf der Startseite liegt der Header transparent über dem Hero-Bild.
  const overlay = isHome && !scrolled && !menuOpen;
  const closeMenu = () => setMenuOpen(false);

  // Mobiles Menü: Scrollen sperren, Fokus setzen, Escape & Desktop-Wechsel schließen.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  const isActive = (href: string) => activeSection !== null && href.endsWith(`#${activeSection}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-(--ease-soft)",
        overlay
          ? "bg-transparent"
          : "bg-white/95 shadow-[0_1px_0_rgb(11_31_51/0.06),0_8px_24px_-12px_rgb(11_31_51/0.15)] backdrop-blur-md",
      )}
    >
      <Container
        className={cn(
          "flex h-18 items-center justify-between gap-6 transition-[height] duration-300 ease-(--ease-soft)",
          scrolled ? "lg:h-20" : "lg:h-24",
        )}
      >
        <Logo inverted={overlay} onClick={closeMenu} />

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors duration-200",
                      "after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-orange-500 after:transition-transform after:duration-300 after:ease-(--ease-soft)",
                      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                      overlay
                        ? "text-white/85 hover:text-white"
                        : active
                          ? "text-navy-900"
                          : "text-slate-600 hover:text-navy-900",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={company.phone.href}
            className={cn(
              "hidden items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors xl:inline-flex",
              overlay ? "text-white hover:bg-white/10" : "text-navy-800 hover:bg-navy-50",
            )}
          >
            <Icon name="phone" className="size-4 text-orange-500" />
            {company.phone.display}
          </a>
          <div className="hidden sm:block">
            <Button href={contactHref} size="sm">
              Angebot anfordern
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            className={cn(
              "grid size-11 place-items-center rounded-full transition-colors lg:hidden",
              overlay ? "text-white hover:bg-white/10" : "text-navy-900 hover:bg-navy-50",
            )}
          >
            <span aria-hidden className="relative block h-3.5 w-5">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-(--ease-soft)",
                  menuOpen ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute top-1.5 left-0 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-(--ease-soft)",
                  menuOpen ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* Mobiles Menü (Smartphone & Tablet) – bleibt im DOM, ist geschlossen aber inert */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!menuOpen}
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white transition-[opacity,transform,visibility] duration-300 ease-(--ease-soft) lg:hidden",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <Container className="flex min-h-full flex-col py-4">
          <nav aria-label="Mobile Navigation">
            <ul>
              {mainNav.map((item, index) => (
                <li
                  key={item.href}
                  className={cn(
                    "border-b border-slate-200 transition-[opacity,transform] duration-500 ease-(--ease-soft)",
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                  style={{ transitionDelay: menuOpen ? `${80 + index * 40}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.href) ? "location" : undefined}
                    className="flex items-center justify-between py-4 font-display text-xl font-semibold text-navy-900 aria-[current]:text-orange-700"
                  >
                    {item.label}
                    <Icon name="arrow-right" className="size-5 text-orange-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-8 pb-4">
            <div className="rounded-3xl bg-sand-50 p-5 ring-1 ring-sand-200">
              <p className="text-sm text-slate-600">Kostenlose Beratung – rufen Sie uns an:</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Button
                  href={company.phone.href}
                  variant="secondary"
                  icon="phone"
                  iconPosition="start"
                  fullWidth
                >
                  {company.phone.display}
                </Button>
                <Button href={contactHref} onClick={closeMenu} fullWidth>
                  Angebot anfordern
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
