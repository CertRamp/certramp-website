import Link from "@/components/ui/Link";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { ResolvedCertification } from "@/lib/certifications";
import { getResources } from "@/lib/content";
import { deGuidePath, deQuestionsPath, getDe } from "@/lib/content-de";
import { cn } from "@/lib/cn";

type Current = "exam" | "guide" | "questions";

/**
 * Links between the three pages of a certification cluster:
 * practice exams ↔ exam guide ↔ practice questions. Renders nothing when the
 * certification has no free resources yet.
 */
export function StudyResources({
  cert,
  current,
  className,
}: {
  cert: ResolvedCertification;
  current: Current;
  className?: string;
}) {
  const r = getResources(cert.slug);
  const hasDe = current === "exam" && Boolean(getDe(cert.slug));
  if (!r.guide && !r.questions && !hasDe) return null;
  const items: {
    key: Current | "de-guide" | "de-questions";
    href: string;
    icon: IconName;
    title: string;
    body: string;
  }[] = [];
  if (r.guide)
    items.push({
      key: "guide",
      href: r.guide.path,
      icon: "book",
      title: `${cert.name} exam guide`,
      body: "Exam format, official domains, a six-step study plan and common mistakes.",
    });
  if (r.questions)
    items.push({
      key: "questions",
      href: r.questions.path,
      icon: "list",
      title: `${r.questions.count} free ${cert.name} practice questions`,
      body: "Original questions across every domain, each with the answer and an explanation for every option.",
    });
  items.push({
    key: "exam",
    href: cert.path,
    icon: "layers",
    title: `${cert.name} practice exams`,
    body: `${cert.practiceExamCount} full practice exams with rising difficulty, from a diagnostic to beyond exam level.`,
  });

  // On the practice-exam page, also point to the German guide and questions when they exist.
  // Without English resources the German pages are shown as the cards themselves.
  const de = current === "exam" ? getDe(cert.slug) : undefined;
  const deAsCards = Boolean(de) && !r.guide && !r.questions;
  if (de && deAsCards) {
    items.unshift(
      {
        key: "de-guide",
        href: deGuidePath(cert.slug),
        icon: "book",
        title: `${cert.name}: Leitfaden auf Deutsch`,
        body: "Prüfungsablauf, Kapitel mit Gewichtung, ein Lernplan in sechs Schritten und typische Fehler.",
      },
      {
        key: "de-questions",
        href: deQuestionsPath(cert.slug),
        icon: "list",
        title: `${de.de.questions.questions.length} kostenlose Übungsfragen auf Deutsch`,
        body: "Eigene Fragen aus allen Kapiteln, jede mit Lösung und einer Erklärung zu jeder Antwortoption.",
      },
    );
  }

  const visible = items.filter((i) => i.key !== current);
  return (
    <div className={className}>
      <ul className={cn("grid gap-4", visible.length === 2 ? "md:grid-cols-2" : visible.length >= 3 ? "md:grid-cols-3" : "")}>
        {visible
          .map((i) => (
            <li key={i.key}>
              <Link
                href={i.href}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-shadow hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Icon name={i.icon} className="size-5" />
                </span>
                <span className="mt-4 font-display text-lg font-semibold text-ink">
                  {i.title}
                </span>
                <span className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                  {i.body}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-accent-600">
                  Open
                  <Icon
                    name="arrow-right"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
      </ul>
      {de && !deAsCards && (
        <p className="mt-6 text-[0.9375rem] text-muted" lang="de">
          Auf Deutsch:{" "}
          <Link
            href={deGuidePath(cert.slug)}
            hrefLang="de"
            className="font-semibold text-accent-600 hover:underline"
          >
            {cert.name}-Leitfaden
          </Link>
          {" · "}
          <Link
            href={deQuestionsPath(cert.slug)}
            hrefLang="de"
            className="font-semibold text-accent-600 hover:underline"
          >
            {cert.name} Übungsfragen mit Lösungen
          </Link>
        </p>
      )}
    </div>
  );
}
