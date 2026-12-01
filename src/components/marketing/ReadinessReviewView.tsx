import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClasses } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Icon } from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { readinessReview, readinessReviewCopy, readinessReviewMailto, readinessReviewPath } from "@/config/readiness-review";
import { legalPages } from "@/config/legal";
import { absoluteUrl, siteConfig } from "@/config/site";
import { deHubPath } from "@/lib/content-de";
import { faqSchema } from "@/lib/schema";

type Locale = "en" | "de";

function RequestButton({ locale, invert }: { locale: Locale; invert?: boolean }) {
  const l = readinessReviewCopy[locale];
  return (
    <div>
      <a
        href={readinessReviewMailto(locale)}
        className={buttonClasses(invert ? "inverse" : "primary", "lg")}
      >
        <span>{l.cta}</span>
      </a>
      <p className={invert ? "mt-3 text-sm text-white/60" : "mt-3 text-sm text-muted"}>{l.ctaNote}</p>
    </div>
  );
}

function Mark({ on, label }: { on: boolean; label: string }) {
  return on ? (
    <Icon name="check" className="mx-auto size-5 text-accent-500" label={label} />
  ) : (
    <span className="text-muted" aria-label={label}>–</span>
  );
}

export function ReadinessReviewView({ locale }: { locale: Locale }) {
  const l = readinessReviewCopy[locale];
  const path = readinessReviewPath(locale);
  const other: Locale = locale === "de" ? "en" : "de";
  const yes = locale === "de" ? "enthalten" : "included";
  const no = locale === "de" ? "nicht enthalten" : "not included";
  const faqLd = faqSchema([...l.faq]);
  const price = readinessReview.introPrice ?? readinessReview.price;

  return (
    <div lang={locale}>
      <PageHero
        home={locale === "de" ? { name: "Auf Deutsch", path: deHubPath } : undefined}
        crumbs={[{ name: l.crumb, path }]}
        eyebrow={l.eyebrow}
        title={l.title}
        intro={<p>{l.intro}</p>}
      >
        <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4">
          <RequestButton locale={locale} invert />
          <div className="text-white">
            <p className="font-display text-2xl font-semibold">
              {readinessReview.introPrice ? (
                <>
                  {locale === "de" ? `${readinessReview.introPrice} €` : `€${readinessReview.introPrice}`} <s className="ml-1 text-base font-normal text-white/50">{l.price.regular}</s>
                </>
              ) : (
                l.price.regular
              )}
            </p>
            {l.price.intro && <p className="mt-1 text-sm text-white/60">{l.price.intro}</p>}
          </div>
        </div>
        <p className="mt-8 text-sm text-white/60">
          <Link href={readinessReviewPath(other)} hrefLang={other} className="underline underline-offset-2 hover:text-white">
            {l.other}
          </Link>
        </p>
      </PageHero>

      <Section labelledBy="rr-get">
        <SectionHeader id="rr-get" title={l.getTitle} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {l.get.map((g) => (
            <li key={g.title} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
              <Icon name={g.icon} className="size-6 text-accent-500" />
              <h3 className="mt-4 text-lg font-semibold">{g.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{g.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="rr-steps">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="rr-steps" title={l.stepsTitle} />
            <h3 className="mt-10 font-semibold">{l.notTitle}</h3>
            <p className="mt-2 leading-relaxed text-body">{l.not}</p>
          </div>
          <ol className="space-y-4 lg:col-span-7">
            {l.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="rr-vs">
        <SectionHeader id="rr-vs" title={l.vsFree.title} intro={l.vsFree.intro} />
        <div className="mt-10 max-w-3xl overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line-strong text-sm">
                <th scope="col" className="py-3 pr-4 font-semibold"><span className="sr-only">Feature</span></th>
                <th scope="col" className="w-28 py-3 text-center font-semibold">{l.vsFree.freeLabel}</th>
                <th scope="col" className="w-28 py-3 text-center font-semibold text-accent-600">{l.vsFree.reviewLabel}</th>
              </tr>
            </thead>
            <tbody>
              {l.vsFree.rows.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-normal text-body">{row.label}</th>
                  <td className="py-3 text-center"><Mark on={row.free} label={row.free ? yes : no} /></td>
                  <td className="py-3 text-center"><Mark on={row.review} label={row.review ? yes : no} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="surface" labelledBy="rr-faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="rr-faq" title={l.faqTitle} />
          </div>
          <div className="lg:col-span-7">
            <FaqList items={[...l.faq]} />
          </div>
        </div>
      </Section>

      <Section tone="navy" labelledBy="rr-cta">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader id="rr-cta" invert eyebrow={l.price.label} title={l.price.intro ?? l.price.regular} />
            <p className="mt-4 text-white/70">{l.price.capacity}</p>
            {legalPages.terms.reviewed && (
              <p className="mt-2 text-sm text-white/60">
                <Link href="/legal/terms" className="underline underline-offset-2 hover:text-white">
                  {locale === "de" ? "AGB und Widerrufsbelehrung" : "Terms and withdrawal policy"}
                </Link>
              </p>
            )}
          </div>
          <div className="lg:col-span-5">
            <RequestButton locale={locale} invert />
          </div>
        </div>
      </Section>

      {faqLd && <JsonLd data={faqLd} />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: l.eyebrow,
          description: l.description,
          url: absoluteUrl(path),
          inLanguage: locale,
          provider: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/") },
          offers: { "@type": "Offer", price, priceCurrency: "EUR" },
        }}
      />
    </div>
  );
}
