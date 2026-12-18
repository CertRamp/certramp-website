import Image from "next/image";
import { TrackedLink } from "@/components/analytics/Tracked";
import { Icon } from "@/components/ui/Icon";
import Link from "@/components/ui/Link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { about } from "@/config/about";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { keyReasons } from "@/components/marketing/Sections";

type Lang = "en" | "de";

const copy = {
  en: {
    eyebrow: "Who writes the exams",
    title: "Written by a practitioner, not a question mill",
    bookEyebrow: "Also in print",
    bookCta: "View on Amazon",
    bookNote: "My CPRE Foundation Level exam-prep book (in German) follows the same progressive approach.",
    bookNoteProminent: "Prefer paper? The same progressive approach is available as a book (in German) with six practice exams and 270 questions.",
    credentialsLabel: "Selected certifications"
  },
  de: {
    eyebrow: "Wer die Prüfungen schreibt",
    title: "Geschrieben aus der Praxis, nicht aus der Fragenfabrik",
    bookEyebrow: "Auch als Buch",
    bookCta: "Bei Amazon ansehen",
    bookNote: "Mein Buch zur CPRE Foundation Level folgt demselben aufbauenden Prinzip.",
    bookNoteProminent: "Lieber auf Papier? Dasselbe aufbauende Prinzip gibt es als Buch mit sechs Übungsprüfungen und 270 Fragen.",
    credentialsLabel: "Ausgewählte Zertifizierungen"
  },
} as const;

function BookCover({ large = false }: { large?: boolean }) {
  return (
    <Image
      src={about.book.cover}
      alt={about.book.coverAlt}
      width={745}
      height={972}
      sizes="128px"
      className={cn(
        "h-auto shrink-0 rounded-r-md rounded-l-sm shadow-[6px_8px_18px_-6px_rgba(10,20,45,0.45)]",
        large ? "w-28 ring-1 ring-white/15" : "w-24",
      )}
    />
  );
}

export function AuthorSection({
  lang = "en",
  tone = "white",
  certSlug,
  location,
  compact = false,
  withReasons = false,
}: {
  lang?: Lang;
  tone?: "white" | "surface" | "navy";
  /** When this is the book's certification, the book is shown prominently. */
  certSlug?: string;
  location: string;
  /** Short byline with a link to the full profile, for pages where the full block would repeat site-wide. */
  compact?: boolean;
  /** Home page: three key reasons beside the author, the book as a small link (replaces the "Why CertRamp" section). */
  withReasons?: boolean;
}) {
  const t = copy[lang];
  const f = about.founder;
  const book = about.book;
  const prominent = certSlug === book.certSlug;
  const position = lang === "de" ? f.positionDe : f.position;
  const bio = lang === "de" ? f.bioDe : f.bio;
  const more = lang === "de" ? f.moreCredentialsDe : f.moreCredentials;

  if (compact && !prominent) {
    return (
      <Section tone={tone === "navy" ? "white" : tone} labelledBy={`author-title-${location}`} className="!py-10 sm:!py-12">
        <div lang={lang} className="flex items-center gap-4">
          {f.photo && (
            <Image src={f.photo} alt={f.photoAlt} width={96} height={96} className="size-14 shrink-0 rounded-xl object-cover" />
          )}
          <p id={`author-title-${location}`} className="text-[0.9375rem] leading-relaxed text-body">
            {lang === "de" ? "Erstellt und geprüft von " : "Written and reviewed by "}
            <span className="font-semibold text-ink">{f.name}</span>, {position}.{" "}
            <Link href="/about" className="font-semibold text-accent-600 hover:underline">
              {lang === "de" ? "Mehr zum Autor" : "About the author"}
            </Link>
          </p>
        </div>
      </Section>
    );
  }

  return (
    <Section tone={tone === "navy" ? "white" : tone} labelledBy={`author-title-${location}`} className="!py-16 sm:!py-20">
      <div lang={lang}>
        <SectionHeader id={`author-title-${location}`} eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Author */}
          <div className={cn("rounded-[1.5rem] border border-line bg-white p-6 sm:p-8", prominent ? "lg:col-span-7" : "lg:col-span-8")}>
            <div className="flex items-center gap-5">
              {f.photo && (
                <Image
                  src={f.photo}
                  alt={f.photoAlt}
                  width={160}
                  height={160}
                  className="size-20 shrink-0 rounded-2xl object-cover sm:size-24"
                />
              )}
              <div>
                <p className="font-display text-xl font-semibold text-ink sm:text-2xl">{f.name}</p>
                <p className="mt-1 font-medium text-accent-600">{position}</p>
                <p className="text-sm text-muted">{lang === "de" ? f.roleDe : f.role}</p>
                <p className="mt-1 text-sm text-muted">
                  {lang === "de"
                    ? `${f.udemyStats.learners.toLocaleString("de")} Lernende und ${f.udemyStats.reviews} Bewertungen auf Udemy (Stand: ${formatDate(f.udemyStats.asOf, "de")})`
                    : `${f.udemyStats.learners.toLocaleString("en")} learners and ${f.udemyStats.reviews} reviews on Udemy (as of ${formatDate(f.udemyStats.asOf)})`}
                </p>
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-body">{bio}</p>
            <p className="mt-5 text-sm font-medium text-muted">{t.credentialsLabel}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {(withReasons ? f.credentials.slice(0, 3) : f.credentials).map((c) => (
                <li key={c} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-body">
                  {c}
                </li>
              ))}
              {withReasons && f.credentials.length > 3 && (
                <li>
                  <Link href="/about" className="inline-block rounded-full border border-line px-3 py-1 text-sm font-semibold text-accent-600 hover:border-accent-200">
                    + {f.credentials.length - 3} more
                  </Link>
                </li>
              )}
            </ul>
            {!withReasons && <p className="mt-3 text-sm text-muted">{more}</p>}
            <p className="mt-5 text-xs text-muted">{lang === "de" ? f.trademarkNoteDe : f.trademarkNote}</p>
          </div>

          {withReasons && !prominent ? (
            <div className="flex flex-col gap-4 lg:col-span-4">
              <ul className="flex flex-col gap-4">
                {keyReasons.map((r) => (
                  <li key={r.title} className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600">
                      <Icon name={r.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-ink">{r.title}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{r.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <TrackedLink
                href={book.url}
                external
                event="book_clicked"
                eventProps={{ location, certification: certSlug ?? "" }}
                className="group flex items-center gap-4 rounded-[1.25rem] border border-line bg-white p-4 hover:border-accent-200"
              >
                <Image src={about.book.cover} alt="" width={745} height={972} sizes="48px" className="h-auto w-10 shrink-0 rounded-r-sm rounded-l-[2px] shadow-sm" />
                <span className="text-sm leading-snug text-body">
                  <span className="font-semibold text-ink">{t.bookEyebrow}:</span> {t.bookNote}
                </span>
                <Icon name="external" className="ml-auto size-4 shrink-0 text-muted group-hover:text-accent-600" />
              </TrackedLink>
            </div>
          ) : (
          /* Book */
          <div
            className={cn(
              "flex flex-col rounded-[1.5rem] p-6 sm:p-8",
              prominent ? "bg-navy-900 text-white/75 lg:col-span-5" : "border border-line bg-surface lg:col-span-4",
            )}
          >
            <p className={cn("eyebrow", prominent && "text-accent-300")}>{t.bookEyebrow}</p>
            <div className="mt-4 flex gap-5">
              <BookCover large={prominent} />
              <div className="min-w-0">
                <p lang="de" className={cn("hyphens-auto break-words font-display font-semibold leading-snug", prominent ? "text-lg text-white" : "text-ink")}>
                  {book.title}
                </p>
                <p lang="de" className={cn("mt-1 hyphens-auto break-words text-sm", prominent ? "text-white/70" : "text-muted")}>
                  {book.subtitle}
                </p>
                <p className={cn("mt-2 text-xs", prominent ? "text-white/60" : "text-muted")}>
                  {lang === "de" ? book.formatDe : book.format}
                </p>
              </div>
            </div>
            <p className={cn("mt-5 text-[0.9375rem] leading-relaxed", prominent ? "text-white/75" : "text-muted")}>
              {prominent ? t.bookNoteProminent : t.bookNote}
            </p>
            <TrackedLink
              href={book.url}
              external
              event="book_clicked"
              eventProps={{ location, certification: certSlug ?? "" }}
              className={cn(
                "mt-5 inline-flex items-center gap-1.5 self-start font-display font-semibold",
                prominent
                  ? "rounded-lg bg-white px-4 py-2.5 text-navy-900 hover:bg-white/90"
                  : "text-accent-600 hover:text-accent-700",
              )}
            >
              {t.bookCta} <Icon name="external" className="size-4" />
            </TrackedLink>
          </div>
          )}
        </div>
      </div>
    </Section>
  );
}
