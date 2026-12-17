import Link from "@/components/ui/Link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { DesktopNav, MobileNav } from "./Nav";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950">
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" className="-m-1 rounded-lg p-1 focus-visible:outline-white" aria-label="CertRamp Learning: home">
          <Logo onDark />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-2">
          <LanguageSwitch className="hidden sm:flex lg:hidden xl:flex" />
          <div className="hidden sm:block">
            <ButtonLink href="/practice-exams">Explore Practice Exams</ButtonLink>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
