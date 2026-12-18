import { levelLabel } from "@/config/levels";
import Link from "@/components/ui/Link";
import type { CertificationStatus } from "@/config/types";
import type { CertificationCardData } from "@/lib/certifications";
import { cn, certNameFont } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Section";
import { formatIsoDate } from "@/lib/date";
import { getCategory } from "@/config/categories";

export function StatusBadge({ status }: { status: CertificationStatus }) {
  if (status === "placeholder")
    return (
      <span className="rounded-full border border-dashed border-warn-600/50 bg-warn-50 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-warn-600">
        Placeholder
      </span>
    );
  if (status === "coming-soon") return <Badge tone="neutral">Coming soon</Badge>;
  return null;
}

export function LanguageList({ languages, className }: { languages: { code: string; label: string }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Available languages">
      {languages.map((l) => (
        <li key={l.code}>
          <abbr
            title={l.label}
            className="rounded-md bg-surface px-1.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-body no-underline ring-1 ring-inset ring-line"
          >
            {l.code}
          </abbr>
        </li>
      ))}
    </ul>
  );
}

export function CertificationCard({ cert, headingLevel = "h3" }: { cert: CertificationCardData; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const accent = getCategory(cert.categoryId)?.accent;
  return (
    <article
      className="group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {accent && <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />}
          {cert.vendorName} <span className="text-line-strong">·</span> {levelLabel[cert.level]}
        </p>
        <StatusBadge status={cert.status} />
      </div>

      <Heading className="mt-3 text-xl font-semibold leading-tight">
        <Link
          href={cert.path}
          className="rounded-sm after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-500"
        >
          <span className={`${certNameFont(cert.name)} font-semibold tracking-[-0.02em]`}>{cert.name}</span> Practice Exams
        </Link>
      </Heading>
      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{cert.fullName}</p>

      <dl className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-muted">
        <div className="flex items-baseline gap-1">
          <dt className="sr-only">Practice exams</dt>
          <dd>
            <span className="font-semibold text-ink">{cert.practiceExamCount}</span> tests
            {cert.questionCount ? (
              <>
                {" "}
                · <span className="font-semibold text-ink">{cert.questionCount}</span> questions
              </>
            ) : null}
          </dd>
        </div>
        {cert.rating && (
          <div className="flex items-center gap-1">
            <dt className="sr-only">Udemy rating</dt>
            <dd className="flex items-center gap-1">
              <svg viewBox="0 0 20 20" className="size-3.5 text-[#d97706]" fill="currentColor" aria-hidden="true">
                <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z" />
              </svg>
              <span className="font-semibold text-ink">{cert.rating.value.toLocaleString("en", { maximumFractionDigits: 2 })}</span>
              <span className="sr-only"> out of 5 from</span> ({cert.rating.count})
            </dd>
          </div>
        )}
        <div>
          <dt className="sr-only">Languages</dt>
          <dd>
            <LanguageList languages={cert.languages} />
          </dd>
        </div>
      </dl>

      {cert.lastUpdated && (
        <p className="mt-3 text-xs text-muted">
          Last updated <time dateTime={cert.lastUpdated}>{formatIsoDate(cert.lastUpdated, "en")}</time>
        </p>
      )}

      <span className="mt-5 inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold text-accent-600" aria-hidden="true">
        View Practice Exams
        <Icon name="arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
