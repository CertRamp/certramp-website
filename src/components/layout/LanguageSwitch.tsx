"use client";

import { usePathname } from "next/navigation";
import Link from "@/components/ui/Link";
import { cn } from "@/lib/cn";

/** EN / DE switch in the header. The German section lives under /de/; its hub is the target from English pages. */
export function LanguageSwitch({ className }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const german = pathname === "/de" || pathname.startsWith("/de/");
  const item = "rounded-md px-1.5 py-1 font-display text-[0.8125rem] font-semibold";
  return (
    <nav aria-label="Language" className={cn("flex items-center text-white/50", className)}>
      {german ? (
        <Link href="/" hrefLang="en" lang="en" className={cn(item, "hover:text-white")}>
          EN
        </Link>
      ) : (
        <span aria-current="true" className={cn(item, "text-white")}>EN</span>
      )}
      <span aria-hidden="true">·</span>
      {german ? (
        <span aria-current="true" className={cn(item, "text-white")}>DE</span>
      ) : (
        <Link href="/de/" hrefLang="de" lang="de" className={cn(item, "hover:text-white")}>
          DE
        </Link>
      )}
    </nav>
  );
}
