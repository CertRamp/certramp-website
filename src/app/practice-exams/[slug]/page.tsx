import type { Metadata } from "next";
import { AuthorSection } from "@/components/marketing/AuthorSection";
import { RampSteps } from "@/components/marketing/Methodology";
import { CertJumpNav } from "@/components/certification/CertJumpNav";
import { notFound } from "next/navigation";
import {
  CertHero,
  CertOffer,
  hasDirectOffer,
  LastReviewed,
  MobileStickyCta,
} from "@/components/certification/CertSections";
import { ExamChangeNotice } from "@/components/certification/ExamChangeNotice";
import {
  BlueprintSection,
  CertPathSection,
  CourseChangelogSection,
  ExamWatchSection,
  StudyToolsSection,
} from "@/components/blocks/CertBlocks";
import { getCourseData, getExamWatch } from "@/lib/course-data";
import { VendorDisclaimer } from "@/components/certification/VendorDisclaimer";
import { StudyResources } from "@/components/content/StudyResources";
import { CertificationCard } from "@/components/marketing/CertificationCard";
import Link from "@/components/ui/Link";
import { FinalCta } from "@/components/marketing/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/FaqList";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderBanner, Val } from "@/components/ui/Placeholder";
import { Section, SectionHeader } from "@/components/ui/Section";
import { certificationFaqTemplate } from "@/config/faq";
import { getAllCertifications, getCertification, isIndexable, toCardData } from "@/lib/certifications";
import { fill, formatDate } from "@/lib/format";
import { getGuide, getQuestionSet, getResources } from "@/lib/content";
import { getDe } from "@/lib/content-de";
import { getExamChanges } from "@/lib/exam-changes";
import { certificationProductSchema, credentialSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

/** Pre-render one page per certification; unknown slugs return 404. */
export function generateStaticParams(): Params[] {
  return getAllCertifications().map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertification(slug);
  if (!cert) return {};
  return buildMetadata({
    title: cert.seo.title,
    description: cert.seo.description,
    path: cert.path,
    noindex: !isIndexable(cert),
  });
}

export default async function CertificationPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cert = getCertification(slug);
  if (!cert) notFound();

  const direct = hasDirectOffer(cert);
  // Certification-specific FAQ only; the generic template is a fallback for exams without their own questions,
  // so the same answers do not repeat across 130+ exam pages.
  const faq =
    cert.faq.length > 0
      ? cert.faq
      : certificationFaqTemplate.map((f) => ({
          question: fill(f.question, { name: cert.name }),
          answer: fill(f.answer, { name: cert.name }),
        }));
  const faqLd = faqSchema(faq);
  const productLd = certificationProductSchema(cert);
  const credentialLd = credentialSchema(cert);
  const resources = getResources(cert.slug);
  // Exam-specific text for the resources block: the guide summary and one sample question (the first of
  // the free set), so each exam page carries content of its own instead of only shared template text.
  const guide = getGuide(cert.slug);
  const sample = getQuestionSet(cert.slug)?.questions[0];
  const data = getCourseData(cert.slug);
  const hasResources = Boolean(resources.guide || resources.questions || getDe(cert.slug));
  // Sections below the overview alternate surface/white. Each call happens only for a section that renders,
  // so two grey (or two white) sections never meet.
  const watch = getExamWatch(cert);
  const shows = {
    watch: Boolean(watch.lastChecked || watch.entries.length),
    blueprint: Boolean(data?.blueprint && cert.exam?.domains),
    tools: Boolean(data && (data.readiness || data.glossary)),
    changelog: Boolean(data?.changelog?.length),
    path: Boolean(data?.path),
  };
  let toneIndex = 0;
  const nextTone = (): "white" | "surface" => (toneIndex++ % 2 === 0 ? "surface" : "white");
  // Rotate through the category (the next certs after this one, wrapping around) so every exam page
  // receives "related" links, not only the first few in config order. Same-vendor neighbours come first.
  const sameCategory = getAllCertifications().filter((c) => c.categoryId === cert.categoryId && isIndexable(c));
  const ownIndex = sameCategory.findIndex((c) => c.slug === cert.slug);
  const rotated = [...sameCategory.slice(ownIndex + 1), ...sameCategory.slice(0, Math.max(ownIndex, 0))].filter(
    (c) => c.slug !== cert.slug,
  );
  // Predecessor or successor exams (listed together on one exam-change entry) always come first,
  // e.g. COBIT 2019 Foundation <-> COBIT 7 Foundation.
  const versionSlugs = new Set(getExamChanges().filter((c) => c.certramp.includes(cert.slug)).flatMap((c) => c.certramp));
  const versions = sameCategory.filter((c) => c.slug !== cert.slug && versionSlugs.has(c.slug));
  const related = [
    ...versions,
    ...rotated.filter((c) => !versionSlugs.has(c.slug) && c.vendorKey === cert.vendorKey).slice(0, 1),
    ...rotated.filter((c) => !versionSlugs.has(c.slug) && c.vendorKey !== cert.vendorKey),
    ...rotated.filter((c) => !versionSlugs.has(c.slug) && c.vendorKey === cert.vendorKey).slice(1),
  ].slice(0, 3);

  const facts =
    cert.examOverview.length > 0
      ? cert.examOverview
      : [
          { label: "Provider", value: cert.vendorName },
          { label: "Area", value: cert.categoryName },
          { label: "Practice exam languages", value: cert.languages.map((l) => l.label).join(", ") },
        ];

  return (
    <>
      {cert.status === "placeholder" && (
        <PlaceholderBanner title="Placeholder product page.">
          This page is hidden from search engines and the sitemap until its status is set to <code>live</code>.
        </PlaceholderBanner>
      )}

      <CertHero cert={cert} />
      <CertJumpNav
        cert={cert}
        showUdemy={Boolean(cert.primaryCourse) && !hasDirectOffer(cert)}
        items={[
          { href: "#overview-title", label: "Overview" },
          { href: "#offer-title", label: "Get the exams" },
          ...(shows.watch ? [{ href: "#watch-title", label: "Exam changes" }] : []),
          ...(shows.blueprint
            ? [{ href: "#blueprint-title", label: "Blueprint" }]
            : cert.topics.length > 0
              ? [{ href: "#topics-title", label: "Topics" }]
              : []),
          ...(hasResources ? [{ href: "#resources-title", label: "Free prep" }] : []),
          ...(shows.path ? [{ href: "#path-title", label: "Certification path" }] : []),
          { href: "#cert-faq-title", label: "FAQ" },
        ]}
      />
      <ExamChangeNotice slug={cert.slug} />

      {/* Exam overview */}
      <Section labelledBy="overview-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="overview-title" eyebrow="Exam overview" title={<>About the <span className="whitespace-nowrap">{cert.name}</span> exam</>} intro={cert.fullName} />
            <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-muted">
              <Icon name="info" className="mt-0.5 size-4 shrink-0" />
              <span>
                Exam format, length, pass mark and fees are set by {cert.vendorName} and can change. Always confirm the
                current details in the official exam guide before booking.
              </span>
            </p>
            {cert.sources.length > 0 && (
              <div className="mt-5 text-sm text-muted">
                <p className="font-semibold text-ink">
                  Official sources{cert.lastReviewed ? `, checked ${formatDate(cert.lastReviewed)}` : ""}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {cert.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="noopener nofollow" target="_blank" className="underline decoration-line-strong underline-offset-2 hover:text-ink">
                        {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <dl className="grid self-start gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-white p-6 sm:[&:last-child:nth-child(odd)]:col-span-2">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold text-ink">
                  <Val value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* How to get it: directly after the exam facts, so the course is reachable without scrolling the whole page */}
      <Section tone={nextTone()} labelledBy="offer-title">
        <SectionHeader
          id="offer-title"
          eyebrow={direct ? "Start free, then go all the way" : "Get the practice exams"}
          title={direct ? "Measure first. Then prepare properly." : `Start your ${cert.name} ramp`}
          align="center"
        />
        <div className="mt-12">
          <CertOffer cert={cert} />
        </div>
      </Section>

      {shows.watch && <ExamWatchSection cert={cert} tone={nextTone()} />}

      {data && shows.blueprint && <BlueprintSection cert={cert} data={data} tone={nextTone()} />}
      {data && shows.tools && <StudyToolsSection cert={cert} data={data} tone={nextTone()} />}

      {/* Free study resources — only when a guide or question set exists */}
      {hasResources && (
        <Section tone={nextTone()} labelledBy="resources-title" className="!py-16 sm:!py-20">
          <SectionHeader
            id="resources-title"
            eyebrow="Free study resources"
            title={`Free ${cert.name} exam prep`}
            intro={guide?.summary ?? "Start with the exam guide and free practice questions before you take the full practice exams."}
          />
          <StudyResources cert={cert} current="exam" className="mt-10" />
          {sample && (
            <div className="mt-4 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
              <p className="font-display text-sm font-semibold text-accent-600">Sample question</p>
              <p className="mt-3 text-lg font-semibold text-ink">{sample.question}</p>
              <ol className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-body">
                {sample.options.map((o) => (
                  <li key={o.id}>
                    <span className="font-semibold">{o.id}.</span> {o.text}
                  </li>
                ))}
              </ol>
              <details className="mt-5">
                <summary className="cursor-pointer font-display font-semibold text-accent-600">Show answer</summary>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-body">
                  <span className="font-semibold text-ink">Answer {sample.answer}.</span> {sample.explanation}
                </p>
              </details>
            </div>
          )}
        </Section>
      )}

      {/* What you'll practice: only when topics exist and the blueprint chart does not already show the domains */}
      {cert.topics.length > 0 && !shows.blueprint && (
        <Section tone={nextTone()} labelledBy="topics-title">
          <SectionHeader
            id="topics-title"
            eyebrow="What you'll practice"
            title="Every area of the syllabus, tested"
            intro={`Questions across the ${cert.name} exam areas, so you find out where you are strong and where you are not.`}
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cert.topics.map((t, i) => (
              <li key={i} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                <span className="font-display text-sm font-semibold text-accent-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">
                  <Val value={t.title} />
                </h3>
                {t.description && (
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    <Val value={t.description} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Method in brief: the full explanation lives on /how-it-works and /how-our-questions-are-made */}
      <Section tone={nextTone()} labelledBy="progression-title" className="!py-14 sm:!py-16">
        <SectionHeader
          id="progression-title"
          eyebrow="Six tests that grow with you"
          title={`Your ${cert.name} ramp, test by test`}
          intro={`Test 1 shows where you start, Test 4 matches the level of the real ${cert.name} exam, and Tests 5 and 6 go beyond it.`}
        />
        <RampSteps className="mt-10" />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-display font-semibold">
          <Link href="/how-it-works" className="text-accent-600 hover:underline">
            How the six-test ramp works
          </Link>
          <Link href="/how-our-questions-are-made" className="text-accent-600 hover:underline">
            How our questions are written
          </Link>
        </p>
      </Section>

      {data && shows.changelog && <CourseChangelogSection cert={cert} data={data} tone={nextTone()} />}
      {data && shows.path && <CertPathSection cert={cert} data={data} tone={nextTone()} />}

      {/* FAQ */}
      <Section tone={nextTone()} labelledBy="cert-faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="cert-faq-title" eyebrow="FAQ" title={`${cert.name} practice exam questions`} />
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faq} />
          </div>
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone={nextTone()} labelledBy="related-title">
          <SectionHeader id="related-title" eyebrow={cert.categoryName} title="Related practice exams" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <CertificationCard cert={toCardData(r)} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Disclaimer */}
      <AuthorSection tone={nextTone()} certSlug={cert.slug} location="exam-page" compact />

      <section aria-label="Disclaimer" className="bg-white pb-4 pt-16 sm:pt-20">
        <div className="container-page">
          <VendorDisclaimer
            vendorName={cert.vendorName}
            trademarkNotice={cert.trademarkNotice}
            certificationName={cert.name}
            note={cert.disclaimerNote}
          />
          <div className="mt-4">
            <LastReviewed cert={cert} />
          </div>
        </div>
      </section>

      <FinalCta
        title={`Are you ready for ${cert.name}?`}
        body={
          direct
            ? "Take the free practice test and find out where you stand today."
            : "Six tests, rising difficulty, one clear answer. Start with Test 1 and find out where you stand."
        }
        primary={
          cert.cta.freeTest.href && !cert.cta.freeTest.external
            ? { label: "Start Free Practice Test", href: cert.cta.freeTest.href }
            : direct
              ? { label: "Start Free Practice Test", href: `${cert.path}#free-test` }
              : { label: "Get the practice exams", href: `${cert.path}#udemy` }
        }
        secondary={{ label: "All practice exams", href: "/practice-exams" }}
      />

      <MobileStickyCta cert={cert} />

      {faqLd && <JsonLd data={faqLd} />}
      {credentialLd && <JsonLd data={{ "@context": "https://schema.org", ...credentialLd }} />}
      {productLd && <JsonLd data={productLd} />}
    </>
  );
}
