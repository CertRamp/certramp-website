import { readinessReviewPath } from "@/config/readiness-review";
import Link from "@/components/ui/Link";
import { Logo } from "@/components/brand/Logo";
import { NewsletterSignup } from "@/components/blocks/NewsletterSignup";
import { newsletterEnabled } from "@/config/newsletter";
import { Val } from "@/components/ui/Placeholder";
import { categoryList, categoryPath } from "@/config/categories";
import { legalNav, mainNav, mainNavDe, siteConfig } from "@/config/site";
import { ByLang } from "@/components/i18n/ByLang";
import { deHubPath, getAllDe } from "@/lib/content-de";
import { isPlaceholder } from "@/lib/placeholder";

/** German labels for the legal pages (the pages themselves are in English). */
const legalLabelDe: Record<string, string> = {
  "/legal/imprint": "Impressum",
  "/legal/privacy": "Datenschutz",
  "/legal/cookies": "Cookies",
  "/legal/terms": "AGB",
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white/65" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        <ByLang en="Footer" de="Fußbereich" />
      </h2>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block rounded-lg">
            <Logo invert />
          </Link>
          <p className="mt-5 max-w-xs font-display text-lg font-semibold leading-snug text-white">
            <ByLang
              en={<>Practice harder.<br />Enter confident.</>}
              de={<>Härter üben.<br />Sicher in die Prüfung.</>}
            />
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            <ByLang
              en="Independent, progressive practice exams for professional certifications."
              de="Unabhängige, aufbauende Übungsprüfungen für berufliche Zertifizierungen."
            />
          </p>
        </div>

        <nav aria-labelledby="footer-exams" className="lg:col-span-3">
          <h3 id="footer-exams" className="font-display text-sm font-semibold tracking-normal text-white">
            <ByLang en="Practice exams" de="Übungsprüfungen" />
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link className="hover:text-white" href="/practice-exams">
                <ByLang en="All practice exams" de="Alle Übungsprüfungen" />
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/free-access-codes">
                <ByLang en="Free access codes" de="Kostenlose Zugangscodes" />
              </Link>
            </li>
            {categoryList.map((c) => (
              <li key={c.id}>
                <Link className="hover:text-white" href={categoryPath(c.id)}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h3 className="font-display text-sm font-semibold tracking-normal text-white">CertRamp</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <ByLang
              en={mainNav
                .filter((i) => i.href !== "/practice-exams")
                .map((i) => (
                  <li key={i.href}>
                    <Link className="hover:text-white" href={i.href}>
                      {i.label}
                    </Link>
                  </li>
                ))}
              de={mainNavDe
                .filter((i) => i.href !== "/practice-exams")
                .map((i) => (
                  <li key={i.href}>
                    <Link className="hover:text-white" href={i.href}>
                      {i.label}
                    </Link>
                  </li>
                ))}
            />
            <li>
              <ByLang
                en={
                  <Link className="hover:text-white" href={readinessReviewPath("en")}>
                    Readiness Review
                  </Link>
                }
                de={
                  <Link className="hover:text-white" href={readinessReviewPath("de")}>
                    Readiness-Auswertung
                  </Link>
                }
              />
            </li>
            {getAllDe().length > 0 && (
              <li>
                <ByLang
                  en={
                    <Link className="hover:text-white" href={deHubPath} lang="de" hrefLang="de">
                      Auf Deutsch
                    </Link>
                  }
                  de={
                    <Link className="hover:text-white" href="/" lang="en" hrefLang="en">
                      In English
                    </Link>
                  }
                />
              </li>
            )}
            {!isPlaceholder(siteConfig.social.linkedin) && (
              <li>
                <a className="hover:text-white" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <ByLang en="Follow us on LinkedIn" de="Folge uns auf LinkedIn" />
                </a>
              </li>
            )}
            <li>
              {isPlaceholder(siteConfig.contact.email) ? (
                <span className="text-xs">
                  Contact: <Val value={siteConfig.contact.email} />
                </span>
              ) : (
                <a className="hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                  <ByLang en="Contact" de="Kontakt" />
                </a>
              )}
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal" className="lg:col-span-3">
          <h3 id="footer-legal" className="font-display text-sm font-semibold tracking-normal text-white">
            <ByLang en="Legal" de="Rechtliches" />
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {legalNav.map((i) => (
              <li key={i.href}>
                <Link className="hover:text-white" href={i.href}>
                  <ByLang en={i.label} de={legalLabelDe[i.href] ?? i.label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {newsletterEnabled && (
        <div className="border-t border-white/10">
          <div className="container-page py-12">
            <ByLang
              en={<NewsletterSignup tone="dark" location="footer" className="max-w-xl" />}
              de={<NewsletterSignup locale="de" tone="dark" location="footer" className="max-w-xl" />}
            />
          </div>
        </div>
      )}

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-8 text-xs leading-relaxed sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-3xl">
            <ByLang
              en="CertRamp Learning is an independent provider of practice exams and exam-preparation material. We are not affiliated with, endorsed by or sponsored by any certification body, and we do not issue certifications. All certification names and trademarks belong to their respective owners and are used for identification only."
              de="CertRamp Learning ist ein unabhängiger Anbieter von Übungsprüfungen und Material zur Prüfungsvorbereitung. Wir sind mit keiner Zertifizierungsstelle verbunden, werden von keiner unterstützt oder gesponsert und stellen keine Zertifikate aus. Alle Zertifizierungsnamen und Marken gehören ihren jeweiligen Inhabern und dienen nur der Bezeichnung."
            />
          </p>
          <p className="shrink-0">© {year} CertRamp Learning</p>
        </div>
      </div>
    </footer>
  );
}
