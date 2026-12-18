"use client";

import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, mainNavDe } from "@/config/site";
import { usePageLang } from "@/components/i18n/ByLang";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

function isActive(pathname: string, href: string) {
  // "/de" is the German hub: only active on the hub itself, not on every German page.
  if (href === "/de") return pathname === "/de" || pathname === "/de/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useNav() {
  return usePageLang() === "de" ? mainNavDe : mainNav;
}

export function DesktopNav() {
  const pathname = usePathname();
  const nav = useNav();
  const de = usePageLang() === "de";
  return (
    <nav aria-label={de ? "Hauptnavigation" : "Main"} className="hidden lg:block">
    <ul className="flex items-center gap-1">
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9375rem] font-medium transition-colors xl:px-4",
                active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
    </nav>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const nav = useNav();
  const de = usePageLang() === "de";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigation (state derived from props, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        data-mobile-menu-toggle=""
        className="group grid size-11 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-white"
      >
        {/* Both icons are rendered and swapped via aria-expanded, so the static-page
            script (public/site.js) can toggle the menu without React. */}
        <Icon name="menu" className="size-6 group-aria-expanded:hidden" />
        <Icon name="close" className="hidden size-6 group-aria-expanded:block" />
        <span
          className="sr-only"
          data-open-label={de ? "Menü öffnen" : "Open menu"}
          data-close-label={de ? "Menü schließen" : "Close menu"}
        >
          {open ? (de ? "Menü schließen" : "Close menu") : de ? "Menü öffnen" : "Open menu"}
        </span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        // The header uses backdrop-filter, which makes it the containing block for
        // this fixed panel — so height is set explicitly instead of bottom: 0.
        className="fixed inset-x-0 top-[4.25rem] z-40 h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line bg-white"
      >
        <nav aria-label={de ? "Mobile Navigation" : "Mobile"} className="container-page flex flex-col py-6">
          <ul className="flex flex-col">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-lg font-semibold",
                      active ? "text-accent-600" : "text-ink",
                    )}
                  >
                    {item.label}
                    <Icon name="arrow-right" className="size-5 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/practice-exams" className={buttonClasses("primary", "lg", "mt-8 w-full")}>
            {de ? "Übungsprüfungen ansehen" : "Explore Practice Exams"}
          </Link>
        </nav>
      </div>
    </div>
  );
}
