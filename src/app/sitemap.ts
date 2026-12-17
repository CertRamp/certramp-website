import type { MetadataRoute } from "next";
import { categoryList, categoryPath } from "@/config/categories";
import { legalPages } from "@/config/legal";
import { readinessReviewPath } from "@/config/readiness-review";
import { absoluteUrl } from "@/config/site";
import { getAllCertifications, isIndexable } from "@/lib/certifications";
import { getAllGuides, getAllQuestionSets, guidePath, guidesHubPath, questionsPath } from "@/lib/content";
import { deGuidePath, deHubPath, deQuestionsPath, getAllDe } from "@/lib/content-de";
import { deExamChangesPath, examChangesPath, getExamChanges, lastVerified } from "@/lib/exam-changes";
import { deExamChangeDetailPath, examChangeDetailPages, examChangeDetailPath } from "@/content/exam-changes/detail-pages";
import { comparePath } from "@/content/compare";
import { getAllComparisons, getAllCourseData, glossaryCanonical, glossaryPath, questionsMadePath } from "@/lib/course-data";

/**
 * sitemap.xml — generated from the certification catalogue.
 * Placeholder certifications and unreviewed legal pages are excluded automatically.
 */
/**
 * Last material change to a page TEMPLATE, as opposed to its data. A page's <lastmod> is the newer of
 * its own date and its template's, so template-wide content changes reach search engines and IndexNow
 * (scripts/indexnow.mjs only submits URLs whose <lastmod> changed). Bump only for changes readers see.
 *   examPage 2026-12-15: shared boilerplate cut (#45), guide summary and sample question (#60)
 *   guide    2026-12-15: inline course pointer after the study plan (#61)
 */
const TEMPLATE_UPDATED = { examPage: "2026-12-15", guide: "2026-12-15" } as const;

function newest(...dates: (string | Date | null | undefined)[]): string | undefined {
  const iso = dates
    .filter((d): d is string | Date => Boolean(d))
    .map((d) => (typeof d === "string" ? d : d.toISOString()).slice(0, 10))
    .sort();
  return iso.at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const certs = getAllCertifications().filter(isIndexable);
  const latest = certs
    .map((c) => c.lastReviewed)
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1);

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1, lastModified: latest },
    { url: absoluteUrl("/practice-exams"), changeFrequency: "weekly", priority: 0.9, lastModified: latest },
    ...categoryList
      .filter((cat) => certs.some((c) => c.categoryId === cat.id))
      .map((cat) => ({ url: absoluteUrl(categoryPath(cat.id)), changeFrequency: "weekly" as const, priority: 0.8, lastModified: latest })),
    { url: absoluteUrl(guidesHubPath), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl(examChangesPath), changeFrequency: "weekly", priority: 0.9, lastModified: lastVerified() },
    { url: absoluteUrl(deExamChangesPath), changeFrequency: "weekly", priority: 0.8, lastModified: lastVerified() },
    ...examChangeDetailPages.map((p) => ({
      url: absoluteUrl(examChangeDetailPath(p.slug)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      lastModified: getExamChanges().find((c) => c.id === p.changeId)?.verified,
    })),
    ...examChangeDetailPages
      .filter((p) => p.de)
      .map((p) => ({
        url: absoluteUrl(deExamChangeDetailPath(p.de!.slug)),
        changeFrequency: "weekly" as const,
        priority: 0.7,
        lastModified: "2026-12-16",
      })),
    { url: absoluteUrl("/how-it-works"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl(readinessReviewPath("en")), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl(readinessReviewPath("de")), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.5 },
    ...(getAllCertifications().some((c) => c.courses.some((k) => k.coupon))
      ? [{ url: absoluteUrl("/free-access-codes"), changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
  ];

  const certPages: MetadataRoute.Sitemap = certs.map((c) => ({
    url: absoluteUrl(c.path),
    lastModified: newest(c.lastReviewed, TEMPLATE_UPDATED.examPage),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const legal: MetadataRoute.Sitemap = Object.values(legalPages)
    .filter((p) => p.reviewed)
    .map((p) => ({ url: absoluteUrl(`/legal/${p.slug}`), changeFrequency: "yearly", priority: 0.1 }));

  const guides: MetadataRoute.Sitemap = getAllGuides().map(({ guide }) => ({
    url: absoluteUrl(guidePath(guide.slug)),
    lastModified: newest(guide.updated, TEMPLATE_UPDATED.guide),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  const questions: MetadataRoute.Sitemap = getAllQuestionSets().map(({ set }) => ({
    url: absoluteUrl(questionsPath(set.slug)),
    lastModified: set.updated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const de = getAllDe();
  const german: MetadataRoute.Sitemap = de.length
    ? [
        { url: absoluteUrl(deHubPath), changeFrequency: "monthly", priority: 0.7 },
        ...de.flatMap(({ de: d }) => [
          { url: absoluteUrl(deGuidePath(d.slug)), lastModified: newest(d.guide.updated, TEMPLATE_UPDATED.guide), changeFrequency: "monthly" as const, priority: 0.8 },
          { url: absoluteUrl(deQuestionsPath(d.slug)), lastModified: d.questions.updated, changeFrequency: "monthly" as const, priority: 0.8 },
        ]),
      ]
    : [];

  const blocks: MetadataRoute.Sitemap = [
    { url: absoluteUrl(questionsMadePath("en")), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl(questionsMadePath("de")), changeFrequency: "yearly", priority: 0.4 },
    ...getAllCourseData().flatMap((d) => [
      ...(d.glossary && !glossaryCanonical[d.slug]
        ? (["en", "de"] as const).map((l) => ({ url: absoluteUrl(glossaryPath(d.slug, l)), lastModified: d.glossary!.reviewed, changeFrequency: "monthly" as const, priority: 0.6 }))
        : []),
      // Readiness checks are noindex (near-identical across certifications), so they stay out of the sitemap.
    ]),
    ...getAllComparisons().map((c) => ({ url: absoluteUrl(comparePath(c.id)), lastModified: c.checked, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...getAllComparisons().map((c) => ({ url: absoluteUrl(`/de/vergleich/${c.id}`), lastModified: c.checked, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];

  return [...staticPages, ...certPages, ...guides, ...questions, ...german, ...blocks, ...legal];
}

/** Generated once at build time (static export). */
export const dynamic = "force-static";
