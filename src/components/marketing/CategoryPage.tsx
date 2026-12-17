import { certNameFont } from "@/lib/cn";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import { categoryList, categoryPath, getCategory, type Category } from "@/config/categories";
import { levelHint, levelLabel, levelOrder } from "@/config/levels";
import { absoluteUrl } from "@/config/site";
import { getAllCertifications, isIndexable, type ResolvedCertification } from "@/lib/certifications";
import { getResources, guidesHubPath } from "@/lib/content";
import { examChangesPath, formatChangeDate, getExamChanges } from "@/lib/exam-changes";
import { buildMetadata } from "@/lib/seo";

/**
 * Category landing pages (/practice-exams/<category>). Static HTML without client JavaScript:
 * the provider "filter" is a row of anchor links to provider groups, so it works on pages
 * served without the React runtime. Every certification of the category is listed and linked.
 */

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function load(id: string) {
  const category = getCategory(id);
  if (!category) throw new Error(`Unknown category route "${id}": remove the folder or add the category`);
  const certs = getAllCertifications().filter((c) => c.categoryId === id);
  const byProvider = [...Map.groupBy(certs, (c) => c.vendorName).entries()]
    .map(([name, items]) => ({ name, anchor: `provider-${slugify(name)}`, items: items.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true })) }))
    .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
  const languages = new Set(certs.flatMap((c) => c.languages.map((l) => l.code)));
  return { category, certs, byProvider, languages };
}

export function categoryMetadata(id: string): Metadata {
  const { category, certs, byProvider } = load(id);
  // Keep the description within ~160 characters (what Google shows): name fewer providers if needed.
  const describe = (n: number) =>
    `Practice exams for ${certs.length} ${category.name} certifications from ${byProvider
      .slice(0, n)
      .map((p) => p.name)
      .join(", ")}${byProvider.length > n ? " and more" : ""}. Six progressive tests each, from diagnostic to beyond exam level.`;
  const description = [3, 2, 1].map(describe).find((d) => d.length <= 160) ?? describe(1);
  return buildMetadata({
    title: `${category.name} Certification Practice Exams`,
    description,
    path: categoryPath(id),
  });
}

function ExamRow({ cert }: { cert: ResolvedCertification }) {
  return (
    <li>
      <Link
        href={cert.path}
        className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors hover:bg-surface sm:grid-cols-[9.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-6"
      >
        <span className={`${certNameFont(cert.name)} text-[0.9375rem] font-semibold tracking-[-0.02em] text-ink`}>{cert.name}</span>
        <span className="col-start-1 row-start-2 text-[0.9375rem] text-body sm:col-start-auto sm:row-start-auto">{cert.fullName}</span>
        <span className="col-start-1 row-start-3 text-sm text-muted sm:col-start-auto sm:row-start-auto sm:text-right">
          {levelLabel[cert.level]} · {cert.questionCount ? `${cert.questionCount.toLocaleString("en")} questions · ` : ""}
          {cert.languages.map((l) => l.code.toUpperCase()).join(" · ")}
        </span>
        <Icon
          name="arrow-right"
          className="col-start-2 row-span-3 row-start-1 size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent-600 sm:col-start-auto sm:row-span-1 sm:row-start-auto"
        />
      </Link>
    </li>
  );
}

export function CategoryPage({ id }: { id: string }) {
  const { category, certs, byProvider, languages } = load(id);
  const slugs = new Set(certs.map((c) => c.slug));
  const guides = certs
    .map((c) => ({ cert: c, res: getResources(c.slug) }))
    .filter((x) => x.res.guide)
    .slice(0, 4);
  const changes = getExamChanges()
    .filter((c) => c.upcoming && c.certramp.some((s) => slugs.has(s)))
    .slice(0, 3);
  const others: Category[] = categoryList.filter(
    (c) => c.id !== id && getAllCertifications().some((x) => x.categoryId === c.id),
  );
  const indexable = certs.filter(isIndexable);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Practice Exams", path: "/practice-exams" },
          { name: category.name, path: categoryPath(id) },
        ]}
        eyebrow="Practice exams"
        title={`${category.name} certification practice exams`}
        intro={`${category.description} Every one follows the same six-test ramp, from a diagnostic start to a challenge beyond exam level.`}
      >
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {[
            [certs.length, certs.length === 1 ? "certification" : "certifications"],
            [byProvider.length, byProvider.length === 1 ? "provider" : "providers"],
            [languages.size, languages.size === 1 ? "Udemy language" : "Udemy languages"],
          ].map(([n, label]) => (
            <div key={label as string} className="flex flex-col-reverse">
              <dt className="text-sm text-white/65">{label}</dt>
              <dd className="font-display text-3xl font-semibold text-white">{n}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <div className="bg-white py-14 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            {/* Where to start: the category's exams by CertRamp level. */}
            <section aria-labelledby="by-level" className="mb-12">
              <h2 id="by-level" className="sr-only">
                Exams by level
              </h2>
              <ol className="grid gap-3 md:grid-cols-3">
                {levelOrder.map((lvl, i) => {
                  const items = certs.filter((c) => c.level === lvl).sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
                  const shown = items.slice(0, 6);
                  return (
                    <li key={lvl} className="rounded-xl border border-line bg-white p-5">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        <span className="flex items-end gap-0.5" aria-hidden="true">
                          {[0, 1, 2].map((b) => (
                            <span
                              key={b}
                              className={`w-1.5 rounded-sm ${b <= i ? "bg-accent-500" : "bg-line-strong"}`}
                              style={{ height: `${6 + b * 4}px` }}
                            />
                          ))}
                        </span>
                        {levelHint[lvl]}
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold text-ink">
                        {levelLabel[lvl]} <span className="font-sans text-sm font-medium text-muted">{items.length}</span>
                      </p>
                      {items.length ? (
                        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                          {shown.map((c) => (
                            <li key={c.slug} className="min-w-0 max-w-full">
                              <Link href={c.path} className={`${certNameFont(c.name)} block truncate font-semibold text-accent-600 hover:underline`}>
                                {c.name}
                              </Link>
                            </li>
                          ))}
                          {items.length > shown.length && <li className="text-muted">+{items.length - shown.length} more below</li>}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted">None in this category.</p>
                      )}
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 text-xs text-muted">
                Levels are CertRamp’s own scale, based on each provider’s tiers and experience requirements.
              </p>
            </section>

            {byProvider.length > 1 && (
              <nav aria-label="Providers" className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">Jump to provider</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {byProvider.map((p) => (
                    <li key={p.anchor}>
                      <a
                        href={`#${p.anchor}`}
                        className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong bg-white px-3.5 text-sm font-medium text-body transition-colors hover:border-accent-500 hover:text-accent-700"
                      >
                        {p.name} <span className="text-muted tabular-nums">{p.items.length}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="space-y-12">
              {byProvider.map((p) => (
                <section key={p.anchor} aria-labelledby={p.anchor}>
                  <h2 id={p.anchor} className="flex items-baseline gap-3 text-2xl font-semibold">
                    {p.name}
                    <span className="font-sans text-base font-medium text-muted">
                      {p.items.length} {p.items.length === 1 ? "exam" : "exams"}
                    </span>
                  </h2>
                  <ul
                    className="mt-4 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line border-t-[3px]"
                    style={{ borderTopColor: category.accent }}
                  >
                    {p.items.map((c) => (
                      <ExamRow key={c.slug} cert={c} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:sticky lg:top-24">
              <p className="font-display text-lg font-semibold text-ink">Start free with an exam guide</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                Format, official domains, a study plan and free practice questions.
              </p>
              {guides.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {guides.map(({ cert, res }) => (
                    <li key={cert.slug}>
                      <Link href={res.guide!.path} className="font-semibold text-accent-600 hover:underline">
                        {cert.name} exam guide
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link href={guidesHubPath} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent-700">
                All free exam guides <Icon name="arrow-right" className="size-4" />
              </Link>

              {changes.length > 0 && (
                <div className="mt-6 border-t border-line pt-6">
                  <p className="font-display font-semibold text-ink">Upcoming exam changes</p>
                  <ul className="mt-3 space-y-3 text-[0.9375rem]">
                    {changes.map((c) => (
                      <li key={c.id}>
                        <span className="font-mono font-semibold text-ink">{c.exam}</span>{" "}
                        <span className="text-muted">· {formatChangeDate(c.keyDate, "en")}</span>
                        <p className="text-muted">{c.dates.find((d) => d.date === c.keyDate)?.label ?? c.summary}</p>
                      </li>
                    ))}
                  </ul>
                  <Link href={examChangesPath} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent-700">
                    All exam changes <Icon name="arrow-right" className="size-4" />
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="other-categories" className="border-t border-line bg-surface py-14">
        <div className="container-page">
          <h2 id="other-categories" className="text-xl font-semibold">
            Other categories
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c.id}>
                <Link
                  href={categoryPath(c.id)}
                  className="inline-flex h-9 items-center rounded-full border border-line-strong bg-white px-3.5 text-sm font-medium text-body transition-colors hover:border-accent-500 hover:text-accent-700"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/practice-exams"
                className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-accent-600 hover:text-accent-700"
              >
                All practice exams <Icon name="arrow-right" className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {indexable.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${category.name} certification practice exams`,
            itemListElement: indexable.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(c.path),
              name: `${c.name} Practice Exams`,
            })),
          }}
        />
      )}
    </>
  );
}
