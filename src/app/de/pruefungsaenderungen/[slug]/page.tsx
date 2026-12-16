import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamChangeCard } from "@/components/content/ExamChangeCard";
import { ExamAlertSignup } from "@/components/blocks/ExamAlertSignup";
import { getCertification } from "@/lib/certifications";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { absoluteUrl } from "@/config/site";
import { deExamChangeDetailPath, examChangeDetailPages, examChangeDetailPath } from "@/content/exam-changes/detail-pages";
import { deExamChangesPath, getExamChanges } from "@/lib/exam-changes";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return examChangeDetailPages.filter((p) => p.de).map((p) => ({ slug: p.de!.slug }));
}
export const dynamicParams = false;

function load(slug: string) {
  const en = examChangeDetailPages.find((p) => p.de?.slug === slug);
  if (!en || !en.de) return null;
  const page = { ...en.de, enSlug: en.slug, changeId: en.changeId };
  const change = getExamChanges().find((c) => c.id === page.changeId);
  if (!change) throw new Error(`exam-change detail page ${slug}: unknown change ${page.changeId}`);
  return { page, change };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const data = load((await params).slug);
  if (!data) return {};
  return buildMetadata({
    title: data.page.seoTitle,
    description: data.page.description,
    path: deExamChangeDetailPath(data.page.slug),
    ogType: "article",
    locale: "de",
    languages: { en: examChangeDetailPath(data.page.enSlug), de: deExamChangeDetailPath(data.page.slug) },
  });
}

export default async function PruefungsaenderungDetail({ params }: { params: Promise<Params> }) {
  const data = load((await params).slug);
  if (!data) notFound();
  const { page, change } = data;
  // Alert for the exam people should prepare for now: the successor if CertRamp covers it, else the first matching exam.
  const alertSlug =
    change.certramp.find((s) => change.successor && getCertification(s)?.name.includes(change.successor)) ?? change.certramp[0];
  const alertCert = alertSlug ? getCertification(alertSlug) : undefined;
  const path = deExamChangeDetailPath(page.slug);
  return (
    <div lang="de">
      <PageHero
        crumbs={[
          { name: "Prüfungsänderungen", path: deExamChangesPath },
          { name: change.exam, path },
        ]}
        eyebrow={`${change.vendor} · Prüfungsänderung`}
        title={page.title}
        intro={<p>{page.intro}</p>}
      />
      <Section>
        <div className="max-w-3xl">
          <ol>
            <ExamChangeCard c={change} locale="de" showDetailLink={false} />
          </ol>
          {alertCert && (
            <ExamAlertSignup slug={alertCert.slug} exam={alertCert.name} locale="de" className="mt-10 rounded-[var(--radius-card)] border border-line bg-white p-6" />
          )}
          <h2 className="mt-12 text-2xl font-semibold sm:text-3xl">Fragen und Antworten</h2>
          <dl className="mt-6 grid gap-6">
            {page.faq.map((f) => (
              <div key={f.q}>
                <dt className="text-lg font-semibold text-ink">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-body">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-sm text-muted">
            Weitere Einstellungen und neue Prüfungsversionen:{" "}
            <Link href={deExamChangesPath} className="font-semibold text-accent-600 hover:underline">
              alle Prüfungsänderungen 2026 bis 2027
            </Link>
            .
          </p>
        </div>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${absoluteUrl(path)}#article`,
              headline: page.title,
              description: page.description,
              url: absoluteUrl(path),
              dateModified: change.verified,
              inLanguage: "de",
              publisher: { "@id": `${absoluteUrl("/")}#organization` },
            },
            {
              "@type": "FAQPage",
              mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
    </div>
  );
}
