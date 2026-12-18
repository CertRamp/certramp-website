/**
 * Builds the certification catalogue from:
 *   1. src/data/udemy-courses.json  (generated from data/udemy-courses.csv)
 *   2. src/config/certifications.ts (optional per-slug details)
 *   3. environment variables        (ClassMarker / Udemy URL overrides)
 *
 * Server-side only (reads non-public env vars).
 */
import { courseData, lastUpdatedFor } from "@/content/course-data";
import courses from "@/data/udemy-courses.json";
import { categoryList, getCategoryByCsvName } from "@/config/categories";
import { certificationDetails } from "@/config/certifications";
import { getVendor } from "@/config/vendors";
import { getLevel, type Level } from "@/config/levels";
import { coupons, siteWideCoupons, type CourseCoupon } from "@/config/coupons";
import bestPriceCourses from "@/config/best-price-courses.json";

import type {
  CertificationStatus,
  DeliveryMode,
  ExamFact,
  ExamInfo,
  FaqItem,
  Price,
  Text,
  Topic,
  UdemyCourse,
} from "@/config/types";

/**
 * Udemy ratings are shown from this many ratings on. One or two ratings say little
 * (and a lone 5.0 looks made up), so the same rule applies to every course, good or bad.
 */
export const MIN_RATING_COUNT = 3;

const BUILD_TIME = Date.now();

/** Applies an active coupon (src/config/coupons.ts) to a Udemy course URL. */
function withCoupon(url: string): { url: string; coupon: CourseCoupon | null } {
  if (!url) return { url, coupon: null };
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { url, coupon: null };
  }
  const coupon =
    coupons.find((k) => parsed.pathname === k.coursePath && Date.parse(k.endsAt) > BUILD_TIME) ??
    (() => {
      if (!bestPriceCourses.includes(parsed.pathname)) return null;
      // CERTRAMP-WINTER has no slot on the new DP-700 course (it keeps its free code until 2027-01-06).
      const site = siteWideCoupons.find(
        (k) =>
          (!k.startsAt || Date.parse(k.startsAt) <= BUILD_TIME) &&
          Date.parse(k.endsAt) > BUILD_TIME &&
          !(k.code === "CERTRAMP-WINTER" && parsed.pathname === "/course/dp-700-practice-exams-microsoft-fabric-data-engineer-e/"),
      );
      return site ? { ...site, coursePath: parsed.pathname } : null;
    })();
  if (!coupon) return { url, coupon: null };
  parsed.searchParams.set("couponCode", coupon.code);
  return { url: parsed.toString(), coupon };
}

/* ── Languages ─────────────────────────────────────────────────────────── */

const LANGUAGES: Record<string, { code: string; label: string; english: string }> = {
  English: { code: "en", label: "English", english: "English" },
  German: { code: "de", label: "Deutsch", english: "German" },
  French: { code: "fr", label: "Français", english: "French" },
  Spanish: { code: "es", label: "Español", english: "Spanish" },
  Portuguese: { code: "pt", label: "Português", english: "Portuguese" },
};

export function languageInfo(name: string) {
  return LANGUAGES[name] ?? { code: "und", label: name, english: name };
}

/* ── Types ─────────────────────────────────────────────────────────────── */

export interface ResolvedCourse {
  id: string;
  title: string;
  language: string;
  languageCode: string;
  languageLabel: string;
  questions: number | null;
  url: string;
  /** Udemy rating — only when rating, count and date are all known. */
  udemyRating: { value: number; count: number; asOf: string } | null;
  /** Active coupon at build time (already applied to `url`). */
  coupon: CourseCoupon | null;
}

export interface ResolvedCta {
  /** Where the button points. `null` = not configured. */
  href: string | null;
  external: boolean;
  mode: DeliveryMode;
  /** Raw ClassMarker URL (used by the embed page). */
  targetUrl: string | null;
}

export interface ResolvedCertification {
  slug: string;
  path: string;
  status: CertificationStatus;
  featured: boolean;
  name: string;
  fullName: string;
  vendorName: string;
  vendorKey: string;
  trademarkNotice: string | null;
  categoryId: string;
  categoryName: string;
  /** CertRamp level (src/config/levels.ts). */
  level: Level;

  description: string | null;
  /** Editorial content present → indexable. */
  enriched: boolean;
  outlineBadge: { en: string; de: string } | null;

  practiceExamCount: number;
  questionCount: number | null;
  questionsPerTest: number | null;
  price: Price | null;

  /** All Udemy courses for this certification, English first. */
  courses: ResolvedCourse[];
  /** The course the main Udemy button points to (English if available). */
  primaryCourse: ResolvedCourse | null;
  languages: { code: string; label: string }[];
  hasEnglishCourse: boolean;

  /** Structured, verified exam data — null when only free-text facts exist. */
  exam: ExamInfo | null;
  examOverview: ExamFact[];
  sources: { label: string; url: string }[];
  topics: Topic[];
  features: Text[];
  faq: FaqItem[];
  disclaimerNote: string | null;

  seo: { title: string; description: string };
  lastReviewed: string | null;

  cta: { freeTest: ResolvedCta; simulator: ResolvedCta };
}

/* ── Helpers ───────────────────────────────────────────────────────────── */

/** "az-900" → "AZ_900" */
export function envKeyForSlug(slug: string): string {
  return slug.toUpperCase().replace(/[^A-Z0-9]+/g, "_");
}

function envUrl(prefix: string, slug: string): string | null {
  const value = process.env[`${prefix}__${envKeyForSlug(slug)}`]?.trim();
  return value ? value : null;
}

function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function resolveCta(url: string | null, mode: DeliveryMode, embedPath: string, disabled: boolean): ResolvedCta {
  if (!url || disabled) return { href: null, external: false, mode, targetUrl: null };
  if (mode === "embed") return { href: embedPath, external: false, mode, targetUrl: url };
  return { href: url, external: true, mode, targetUrl: url };
}

/** Standard bullets — true for every CertRamp product by design of the methodology. */
const STANDARD_FEATURES: Text[] = [
  "Six practice exams with progressively increasing difficulty",
  "A diagnostic first test to find your starting point",
  "An exam-level test to check real readiness",
  "A CertRamp Challenge test set above exam level",
];

/** Display facts derived from structured exam data (only fields that are set). */
export function examFacts(exam: ExamInfo, vendorName: string): ExamFact[] {
  const facts: ExamFact[] = [{ label: "Exam provider", value: vendorName }];
  const add = (label: string, value?: string) => value && facts.push({ label, value });
  add("Exam code", exam.examCode);
  add("Format", exam.format);
  add("Questions", exam.questionCount);
  add("Duration", exam.duration);
  add("Passing score", exam.passingScore);
  add("Question types", exam.questionTypes);
  add("Exam languages", exam.languages?.join(", "));
  add("Delivery", exam.delivery);
  add("Prerequisites", exam.prerequisites);
  add("Exam version", exam.examVersion);
  add("Retirement date", exam.retirementDate);
  return facts;
}

/* ── Build ─────────────────────────────────────────────────────────────── */

function build(): ResolvedCertification[] {
  const groups = new Map<string, UdemyCourse[]>();
  for (const c of courses as UdemyCourse[]) {
    const list = groups.get(c.slug) ?? [];
    list.push(c);
    groups.set(c.slug, list);
  }

  for (const slug of Object.keys(certificationDetails)) {
    if (!groups.has(slug)) throw new Error(`src/config/certifications.ts: slug "${slug}" does not exist in data/udemy-courses.csv`);
  }

  const result: ResolvedCertification[] = [];
  for (const [slug, list] of groups) {
    const first = list[0];
    const d = certificationDetails[slug] ?? {};
    const category = getCategoryByCsvName(first.category);
    const vendor = getVendor(first.provider);
    const path = `/practice-exams/${slug}`;
    const status = d.status ?? "live";
    const comingSoon = status === "coming-soon";

    const envUdemy = safeUrl(envUrl("UDEMY_URL", slug));
    const resolvedCourses: ResolvedCourse[] = list
      .map((c) => {
        const lang = languageInfo(c.language);
        return {
          id: c.id,
          title: c.title,
          language: c.language,
          languageCode: lang.code,
          languageLabel: lang.label,
          questions: c.questions,
          ...withCoupon(safeUrl(c.referralUrl) ?? safeUrl(c.udemyUrl) ?? ""),
          udemyRating:
            c.rating && c.ratingCount && c.ratingCount >= MIN_RATING_COUNT && c.ratingDate
              ? { value: c.rating, count: c.ratingCount, asOf: c.ratingDate }
              : null,
        };
      })
      .filter((c) => c.url)
      .sort((a, b) => Number(b.language === "English") - Number(a.language === "English") || a.languageLabel.localeCompare(b.languageLabel));

    let primaryCourse = resolvedCourses[0] ?? null;
    if (envUdemy && primaryCourse) primaryCourse = { ...primaryCourse, url: envUdemy };
    if (primaryCourse) resolvedCourses[0] = primaryCourse;

    // Fallback: the blueprint table counts every question in the live course (per domain and test).
    const blueprintTotal =
      courseData.find((x) => x.slug === slug)?.blueprint?.rows.reduce((sum, r) => sum + r.perTest.reduce((a, b) => a + b, 0), 0) ||
      null;
    const questionCount =
      d.questionCount ?? primaryCourse?.questions ?? resolvedCourses.find((c) => c.questions)?.questions ?? blueprintTotal ?? null;
    const fullName = d.fullName ?? first.descriptor ?? first.name;
    const languages = [...new Map(resolvedCourses.map((c) => [c.languageCode, { code: c.languageCode, label: c.languageLabel }])).values()];

    const free = safeUrl(envUrl("CLASSMARKER_FREE_TEST_URL", slug) ?? d.freeTestUrl);
    const premium = safeUrl(envUrl("CLASSMARKER_PREMIUM_TEST_URL", slug) ?? d.premiumUrl);

    result.push({
      slug,
      path,
      status,
      featured: Boolean(d.featured),
      name: first.name,
      fullName,
      vendorName: vendor.name,
      vendorKey: first.provider,
      trademarkNotice: d.trademarkNotice ?? vendor.trademarkNotice ?? null,
      categoryId: category.id,
      categoryName: category.name,
      level: getLevel(slug),
      description: d.description ?? null,
      enriched: Boolean(d.description),
      outlineBadge: d.outlineBadge ?? null,
      practiceExamCount: d.practiceExamCount ?? 6,
      questionCount,
      questionsPerTest: d.questionsPerTest ?? null,
      price: d.price ?? null,
      courses: resolvedCourses,
      primaryCourse,
      languages,
      hasEnglishCourse: resolvedCourses.some((c) => c.language === "English"),
      exam: d.exam ?? null,
      examOverview: d.examOverview ?? (d.exam ? examFacts(d.exam, vendor.name) : []),
      sources:
        d.sources ??
        (d.exam?.sources.filter((s): s is { label: string; url: string } => Boolean(s.url)) ?? []),
      topics:
        d.topics ??
        d.exam?.domains?.map((dom) => ({ title: dom.name, ...(dom.weight ? { description: `${dom.weight} of the exam` } : {}) })) ??
        [],
      features: [...STANDARD_FEATURES, ...(d.features ?? [])],
      faq: d.faq ?? [],
      disclaimerNote: d.disclaimerNote ?? null,
      seo: {
        title: d.seo?.title ?? `${first.name} Practice Exams`,
        description:
          d.seo?.description ??
          `${first.name} practice exams by CertRamp: six progressive tests for the ${fullName} exam, from a diagnostic start to beyond exam level.`,
      },
      lastReviewed: d.lastReviewed ?? d.exam?.lastVerified ?? null,
      cta: {
        freeTest: resolveCta(free, d.delivery?.freeTest ?? "redirect", `${path}/free-test`, comingSoon),
        simulator: resolveCta(premium, d.delivery?.simulator ?? "redirect", `${path}/exam-simulator`, comingSoon),
      },
    });
  }

  // Stable order: category order, then name.
  const catIndex = new Map(categoryList.map((c, i) => [c.id, i]));
  return result.sort(
    (a, b) => (catIndex.get(a.categoryId) ?? 99) - (catIndex.get(b.categoryId) ?? 99) || a.name.localeCompare(b.name, "en", { numeric: true }),
  );
}

const resolved = build();

export function getAllCertifications(): ResolvedCertification[] {
  return resolved;
}

export function getCertification(slug: string): ResolvedCertification | undefined {
  return resolved.find((c) => c.slug === slug);
}

export function getFeaturedCertifications(): ResolvedCertification[] {
  return resolved.filter((c) => c.featured);
}

/** Indexed by search engines only when live and editorially enriched. */
export function isIndexable(cert: ResolvedCertification): boolean {
  return cert.status !== "placeholder" && cert.enriched;
}

export function getFirstFreeTest(): ResolvedCertification | undefined {
  return resolved.find((c) => c.cta.freeTest.href);
}

/** Real, derived catalogue numbers — safe to show because they come from your own data. */
export function getCatalogueStats() {
  const vendors = new Set(resolved.map((c) => c.vendorKey));
  const langs = new Set(resolved.flatMap((c) => c.languages.map((l) => l.code)));
  const courseCount = resolved.reduce((n, c) => n + c.courses.length, 0);
  return { certifications: resolved.length, providers: vendors.size, languages: langs.size, courses: courseCount };
}

/** Slim, serialisable card data for client components. */
export interface CertificationCardData {
  slug: string;
  path: string;
  name: string;
  fullName: string;
  vendorName: string;
  categoryId: string;
  level: Level;
  status: CertificationStatus;
  practiceExamCount: number;
  questionCount: number | null;
  languages: { code: string; label: string }[];
  /** Date of the latest course update (course changelog), when recorded. */
  lastUpdated?: string | null;
  /** Udemy rating of the primary course, only when Udemy has published one. */
  rating?: { value: number; count: number } | null;
}

export function toCardData(c: ResolvedCertification): CertificationCardData {
  return {
    slug: c.slug,
    path: c.path,
    name: c.name,
    fullName: c.fullName,
    vendorName: c.vendorName,
    categoryId: c.categoryId,
    level: c.level,
    status: c.status,
    practiceExamCount: c.practiceExamCount,
    questionCount: c.questionCount,
    languages: c.languages,
    lastUpdated: lastUpdatedFor(c.slug),
    rating: c.primaryCourse?.udemyRating
      ? { value: c.primaryCourse.udemyRating.value, count: c.primaryCourse.udemyRating.count }
      : null,
  };
}
