"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** "de" on the German section (/de/…), otherwise "en". Resolved per page at build time (static export). */
export function usePageLang(): "en" | "de" {
  const pathname = usePathname() ?? "/";
  return pathname === "/de" || pathname.startsWith("/de/") ? "de" : "en";
}

/**
 * Renders `de` on German pages and `en` everywhere else. For shared layout parts
 * (header, footer) that live in the root layout and cannot take a language prop.
 * Only the matching language ends up in each page's HTML.
 */
export function ByLang({ en, de }: { en: ReactNode; de: ReactNode }) {
  return <>{usePageLang() === "de" ? de : en}</>;
}
