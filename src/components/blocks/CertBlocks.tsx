import { certNameFont } from "@/lib/cn";
import { ExamAlertSignup } from "@/components/blocks/ExamAlertSignup";
import { Icon } from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import type { CourseChangeKind, CourseData } from "@/content/course-data/types";
import { getCertification, type ResolvedCertification } from "@/lib/certifications";
import { comparePath } from "@/content/compare";
import {
  formatIsoDate,
  getComparison,
  getExamWatch,
  glossaryPath,
  questionsMadePath,
  readinessPath,
  sortedChangelog,
  t,
  type Locale,
} from "@/lib/course-data";
import { examChangesPath } from "@/lib/exam-changes";
import { readinessReviewPath } from "@/config/readiness-review";

/* ── Shared helpers ───────────────────────────────────────────────────── */

/** mailto link for reporting a mistake in a question (no form provider needed). */
export function reportErrorHref(certName: string, locale: Locale = "en"): string {
  const subject = locale === "de" ? `Fehler in einer Frage: ${certName}` : `Error in a question: ${certName}`;
  const body =
    locale === "de"
      ? `Kurs: ${certName}\nTest (1–6): \nFragennummer: \nWas ist falsch, und welche Quelle belegt es?\n\n`
      : `Course: ${certName}\nTest (1–6): \nQuestion number: \nWhat is wrong, and which source shows it?\n\n`;
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const kindLabel: Record<CourseChangeKind, { en: string; de: string }> = {
  launch: { en: "Course published", de: "Kurs veröffentlicht" },
  "new-questions": { en: "New questions", de: "Neue Fragen" },
  revision: { en: "Revision", de: "Überarbeitung" },
  correction: { en: "Correction", de: "Korrektur" },
  "exam-version": { en: "New exam version", de: "Neue Prüfungsversion" },
};

const domainName = (cert: ResolvedCertification, id: string) => cert.exam?.domains?.find((d) => d.id === id)?.name ?? id;

/* ── Baustein 1: exam watch on the detail page ────────────────────────── */

export function ExamWatchSection({ cert, tone = "white" }: { cert: ResolvedCertification; tone?: "white" | "surface" }) {
  const w = getExamWatch(cert);
  if (!w.lastChecked && w.entries.length === 0) return null;
  return (
    <Section tone={tone} labelledBy="watch-title" className="!py-16 sm:!py-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="watch-title"
            eyebrow="Exam changes"
            title={`${cert.name} change log`}
            intro={`Every change to the official ${cert.name} exam, recorded from the sources below.`}
          />
          <p className="mt-6 text-sm">
            <Link href={examChangesPath} className="font-semibold text-accent-600 hover:underline">
              All exam changes across vendors
            </Link>
          </p>
        </div>
        <div className="lg:col-span-7">
          <dl
            className={`grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line ${w.lastChecked && w.examVersion ? "sm:grid-cols-2" : ""}`}
          >
            {w.lastChecked && (
              <div className="bg-white p-5">
                <dt className="text-sm text-muted">Last checked</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-ink">
                  <time dateTime={w.lastChecked}>{formatIsoDate(w.lastChecked, "en")}</time>
                </dd>
              </div>
            )}
            {w.examVersion && (
              <div className="bg-white p-5">
                <dt className="text-sm text-muted">Exam version in force</dt>
                <dd className="mt-1 text-[0.9375rem] font-semibold leading-snug text-ink">{t(w.examVersion, "en")}</dd>
              </div>
            )}
          </dl>
          {w.entries.length === 0 ? (
            <p className="mt-5 rounded-xl bg-surface p-4 text-[0.9375rem] text-body">
              No changes to the official exam recorded.
              {w.source && (
                <>
                  {" "}
                  Source:{" "}
                  <a href={w.source.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
                    {w.source.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              )}
            </p>
          ) : (
            <ol className="mt-5 space-y-4">
              {w.entries.map((e) => (
                <li key={`${e.date}-${e.source.url}`} className="rounded-xl border border-line bg-white p-5">
                  <p className="text-sm font-semibold text-accent-600">
                    <time dateTime={e.date}>{formatIsoDate(e.date, "en")}</time>
                  </p>
                  <p className="mt-1 leading-relaxed text-body">{t(e.summary, "en")}</p>
                  <p className="mt-2 text-sm text-muted">
                    Domains affected: {e.domains.length ? e.domains.map((d) => domainName(cert, d)).join(", ") : "whole exam"}
                    {e.examVersion ? ` · Exam version: ${t(e.examVersion, "en")}` : ""}
                  </p>
                  <a href={e.source.url} target="_blank" rel="noopener nofollow" className="mt-2 inline-block text-sm text-muted underline underline-offset-2 hover:text-ink">
                    Official source: {e.source.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {e.trackerId && (
                    <Link href={`${examChangesPath}#change-${e.trackerId}`} className="ml-4 text-sm font-semibold text-accent-600 hover:underline">
                      What it means for you
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          )}
          <ExamAlertSignup slug={cert.slug} exam={cert.name} className="mt-5 rounded-[var(--radius-card)] border border-line bg-white p-6" />
        </div>
      </div>
    </Section>
  );
}

/* ── Baustein 2: blueprint coverage ───────────────────────────────────── */

export function BlueprintSection({ cert, data, tone = "surface" }: { cert: ResolvedCertification; data: CourseData; tone?: "white" | "surface" }) {
  const bp = data.blueprint;
  const domains = cert.exam?.domains;
  if (!bp || !domains) return null;
  const rows = bp.rows.map((r) => {
    const d = domains.find((x) => x.id === r.domain)!;
    const total = r.perTest.reduce((a, b) => a + b, 0);
    return { ...r, name: d.name, weight: d.weight ?? "–", total };
  });
  const grand = rows.reduce((a, r) => a + r.total, 0);
  const hasWeights = rows.every((r) => r.weight !== "–");
  // "40–45%" → [40, 45]; "37%" → [37, 37]; no weight → [null, null].
  const weightRange = (w: string): [number | null, number | null] => {
    const nums = (w.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
    return nums.length ? [nums[0], nums[nums.length - 1]] : [null, null];
  };
  // Common scale for all bars, so lengths compare across domains.
  const scale = Math.min(
    100,
    Math.ceil(Math.max(...rows.map((r) => Math.max((r.total / grand) * 100, weightRange(r.weight)[1] ?? 0))) / 10) * 10 + 5,
  );
  const sameMix = rows.every((r) => r.perTest.every((n) => n === r.perTest[0]));
  return (
    <Section tone={tone} labelledBy="blueprint-title" className="!py-16 sm:!py-20">
      <SectionHeader
        id="blueprint-title"
        eyebrow="Blueprint coverage"
        title={hasWeights ? "How the questions follow the official exam weights" : "How the questions cover the official exam domains"}
        intro={
          hasWeights
            ? `Every practice test mirrors the official ${cert.name} domain weights, so each result tells you something about the whole exam, not just one topic.`
            : `${cert.vendorName} does not publish weights for the ${cert.name} domains, so every practice test spreads its questions evenly across all of them.`
        }
      />
      {/* One picture of the weights: our share as a bar, the official range as a band behind it.
          The per-test table stays available (and crawlable) in a disclosure underneath. */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <ul className="space-y-7 lg:col-span-8">
          {rows.map((r) => {
            const share = (r.total / grand) * 100;
            const [lo, hi] = weightRange(r.weight);
            const perTest = sameMix ? r.perTest[0] : null;
            return (
              <li key={r.domain}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="font-semibold text-ink">{r.name}</p>
                  <p className="shrink-0 text-sm text-muted">
                    <span className="font-semibold text-ink tabular-nums">{r.total}</span> questions
                    {perTest !== null && <> · {perTest} per test</>}
                  </p>
                </div>
                <div className="relative mt-2.5 h-3 rounded-full bg-surface-2" aria-hidden="true">
                  {lo !== null && (
                    <span
                      className="absolute -inset-y-1 rounded bg-navy-900/15"
                      style={{ left: `${(lo / scale) * 100}%`, width: `${Math.max(((hi! - lo) / scale) * 100, 0.8)}%` }}
                    />
                  )}
                  <span className="absolute inset-y-0 left-0 rounded-full bg-accent-500" style={{ width: `${(share / scale) * 100}%` }} />
                </div>
                <p className="mt-1.5 text-sm text-muted">
                  Ours {Math.round(share)}%{hasWeights ? ` · official ${r.weight}` : ""}
                </p>
              </li>
            );
          })}
        </ul>
        <div className="space-y-5 text-sm leading-relaxed text-muted lg:col-span-4">
          {hasWeights && (
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-hidden="true">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3 w-5 rounded bg-navy-900/15" /> official range
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3 w-5 rounded-full bg-accent-500" /> share of our questions
              </span>
            </p>
          )}
          <p>
            {sameMix ? "Each test has the same domain mix" : "Each test has almost the same domain mix (within a question or two)"}, so you can
            compare your domain results from test to test. The difficulty rises from Test 1 to Test 6; the weighting stays the same.
          </p>
          <p>
            Exam version: {t(bp.examVersion, "en")}. Counted from the live course
            {bp.courseNote ? ` (${t(bp.courseNote, "en")})` : ""} on {formatIsoDate(bp.counted, "en")}.
          </p>
        </div>
      </div>

      <details className="group mt-10 rounded-[var(--radius-card)] border border-line bg-white">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display font-semibold text-ink [&::-webkit-details-marker]:hidden">
          Questions per domain in each test (table)
          <Icon name="chevron-down" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="overflow-x-auto border-t border-line px-5 pb-5">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9375rem]">
            <caption className="sr-only">
              Questions per domain in Test 1–6. Exam version: {t(bp.examVersion, "en")}.
            </caption>
            <thead>
              <tr className="border-b border-line-strong text-sm text-muted">
                <th scope="col" className="py-3 pr-3 font-semibold">Domain</th>
                <th scope="col" className="px-2 py-3 text-right font-semibold">Official weight</th>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <th key={n} scope="col" className="px-2 py-3 text-right font-semibold">
                    <abbr title={`Test ${n}`} className="no-underline">T{n}</abbr>
                  </th>
                ))}
                <th scope="col" className="py-3 pl-2 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.domain} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-3 font-semibold text-ink">{r.name}</th>
                  <td className="px-2 py-3 text-right">{r.weight}</td>
                  {r.perTest.map((n, i) => (
                    <td key={i} className="px-2 py-3 text-right tabular-nums">{n}</td>
                  ))}
                  <td className="py-3 pl-2 text-right font-semibold tabular-nums">
                    {r.total} <span className="font-normal text-muted">({Math.round((r.total / grand) * 100)}%)</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Section>
  );
}

/* ── Baustein 3: course changelog ─────────────────────────────────────── */

export function CourseChangelogSection({ cert, data, tone = "white" }: { cert: ResolvedCertification; data: CourseData; tone?: "white" | "surface" }) {
  const log = sortedChangelog(data);
  if (!log.length) return null;
  return (
    <Section tone={tone} labelledBy="changelog-title" className="!py-16 sm:!py-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="changelog-title"
            eyebrow="Course updates"
            title="What changed in these practice tests"
            intro={
              <>
                Last updated <time dateTime={log[0].date}>{formatIsoDate(log[0].date, "en")}</time>. Every question is written by
                CertRamp, never taken from exam dumps.
              </>
            }
          />
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href={questionsMadePath("en")} className="font-semibold text-accent-600 hover:underline">
              How our questions are made
            </Link>
            <a href={reportErrorHref(cert.name)} className="font-semibold text-accent-600 hover:underline">
              Report a mistake in a question
            </a>
          </p>
        </div>
        <ol className="space-y-3 lg:col-span-7">
          {log.map((c, i) => (
            <li key={`${c.date}-${i}`} className="rounded-xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <time dateTime={c.date} className="text-sm font-semibold text-accent-600">
                  {formatIsoDate(c.date, "en")}
                </time>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink ring-1 ring-inset ring-line">
                  {kindLabel[c.kind].en}
                </span>
                <span className="text-sm text-muted">
                  {c.tests.length === 6 ? "All six tests" : `${c.tests.length > 1 ? "Tests" : "Test"} ${c.tests.join(" and ")}`} · {c.questions} questions
                </span>
              </div>
              {c.note && <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{t(c.note, "en")}</p>}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ── Baustein 5: certification path ───────────────────────────────────── */

function PathList({
  items,
  locale,
  grid = false,
}: {
  items: NonNullable<CourseData["path"]>["after"];
  locale: Locale;
  grid?: boolean;
}) {
  return (
    <ul className={grid ? "mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3" : "mt-4 space-y-3"}>
      {items.map((p) => {
        const cert = p.slug ? getCertification(p.slug) : undefined;
        return (
          <li key={p.name} className="rounded-xl border border-line bg-white p-5">
            <p className="font-semibold text-ink">
              {cert ? (
                <Link href={cert.path} className="hover:underline">
                  {p.code ? `${p.code}: ` : ""}
                  {p.name}
                </Link>
              ) : (
                <a href={p.url} target="_blank" rel="noopener nofollow" className="hover:underline">
                  {p.code ? `${p.code}: ` : ""}
                  {p.name}
                  <span className="sr-only"> ({locale === "de" ? "öffnet in neuem Tab" : "opens in a new tab"})</span>
                </a>
              )}
            </p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{t(p.relation, locale)}</p>
            {cert && (
              <p className="mt-2 text-sm">
                <Link href={cert.path} className="font-semibold text-accent-600 hover:underline">
                  {locale === "de" ? `${cert.name} Übungsprüfungen` : `${cert.name} practice exams`}
                </Link>
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function CertPathSection({ cert, data, tone = "surface" }: { cert: ResolvedCertification; data: CourseData; tone?: "white" | "surface" }) {
  const p = data.path;
  if (!p) return null;
  const compares = (p.compare ?? []).map((id) => getComparison(id)).filter((c) => c !== undefined);
  return (
    <Section tone={tone} labelledBy="path-title" className="!py-16 sm:!py-20">
      <SectionHeader
        id="path-title"
        eyebrow="Certification path"
        title={`What comes before and after ${cert.name}?`}
        intro={p.note ? t(p.note, "en") : undefined}
      />
      {/* The path as a flow: before → this exam → after. Similar exams and comparisons follow underneath. */}
      <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_2rem_minmax(0,0.8fr)_2rem_minmax(0,1fr)]">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">Before</h3>
          {p.before.length ? (
            <PathList items={p.before} locale="en" />
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-line-strong p-5 text-[0.9375rem] text-muted">
              No earlier {cert.vendorName} certification is required.
            </p>
          )}
        </div>
        <div className="hidden place-items-center text-muted lg:grid" aria-hidden="true">
          <Icon name="arrow-right" className="size-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-accent-600">You are here</h3>
          <div className="mt-4 rounded-xl border-2 border-ramp-4 bg-accent-50 p-5">
            <p className={`${certNameFont(cert.name)} text-lg font-semibold text-ink`}>{cert.name}</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-body">{cert.fullName}</p>
          </div>
        </div>
        <div className="hidden place-items-center text-muted lg:grid" aria-hidden="true">
          <Icon name="arrow-right" className="size-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">After</h3>
          {p.after.length ? (
            <PathList items={p.after} locale="en" />
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-line-strong p-5 text-[0.9375rem] text-muted">
              No direct follow-on certification listed here. The source below shows the vendor’s full certification portfolio.
            </p>
          )}
        </div>
      </div>

      {(p.similar.length > 0 || compares.length > 0) && (
        <div className={`mt-10 grid gap-10 border-t border-line pt-8 ${p.similar.length > 0 && compares.length > 0 ? "lg:grid-cols-2" : ""}`}>
          {p.similar.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold">Similar certifications</h3>
              <PathList items={p.similar} locale="en" grid={compares.length === 0} />
            </div>
          )}
          {compares.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold">Side-by-side comparisons</h3>
              <ul className="mt-3 space-y-2">
                {compares.map((c) => {
                  const a = getCertification(c.a.slug)!;
                  const b = getCertification(c.b.slug)!;
                  return (
                    <li key={c.id}>
                      <Link href={comparePath(c.id)} className="font-semibold text-accent-600 hover:underline">
                        {a.name} vs {b.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}
      <p className="mt-8 text-xs text-muted">
        Source:{" "}
        <a href={p.source.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
          {p.source.label}
        </a>
        , checked {formatIsoDate(p.checked, "en")}.
      </p>
    </Section>
  );
}

/* ── Study tools strip (glossary + readiness check) ───────────────────── */

export function StudyToolsSection({ cert, data, tone = "white" }: { cert: ResolvedCertification; data: CourseData; tone?: "white" | "surface" }) {
  const items = [
    data.readiness && {
      href: readinessPath(cert.slug),
      title: "Readiness check and study planner",
      body: "Enter your practice test results and get an assessment along the six-test ramp, your weakest domains and a plan to exam day.",
      de: readinessPath(cert.slug, "de"),
    },
    data.glossary && {
      href: glossaryPath(cert.slug),
      title: `${cert.name} glossary`,
      body: `${data.glossary.terms.length} exam terms with short definitions, and the German equivalent for learners who study in German and sit the exam in English.`,
      de: glossaryPath(cert.slug, "de"),
    },
  ].filter((x): x is { href: string; title: string; body: string; de: string } => Boolean(x));
  if (!items.length) return null;
  return (
    <Section tone={tone} labelledBy="tools-title" className="!py-16 sm:!py-20">
      <SectionHeader id="tools-title" eyebrow="Free study tools" title={`Tools for your ${cert.name} preparation`} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.href} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
            <h3 className="text-lg font-semibold">
              <Link href={i.href} className="hover:underline">
                {i.title}
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{i.body}</p>
            <p className="mt-3 flex gap-4 text-sm">
              <Link href={i.href} className="font-semibold text-accent-600 hover:underline">
                Open
              </Link>
              <Link href={i.de} hrefLang="de" className="text-muted underline underline-offset-2 hover:text-ink">
                Auf Deutsch
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        Want a person to look at your results?{" "}
        <Link href={readinessReviewPath("en")} className="font-semibold text-accent-600 hover:underline">
          Personal Readiness Review
        </Link>{" "}
        (paid): a written verdict, your error patterns and a study plan by email.
      </p>
    </Section>
  );
}

