import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparisonView, comparePathFor } from "@/components/blocks/ComparisonView";
import { getCertification } from "@/lib/certifications";
import { getAllComparisons, getComparison, t } from "@/lib/course-data";
import { buildMetadata } from "@/lib/seo";

type Params = { id: string };
const locale = "de" as const;

export function generateStaticParams(): Params[] {
  return getAllComparisons().map((c) => ({ id: c.id }));
}
export const dynamicParams = false;

function names(id: string) {
  const c = getComparison(id)!;
  return { c, a: getCertification(c.a.slug)!, b: getCertification(c.b.slug)! };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  if (!getComparison(id)) return {};
  const { c, a, b } = names(id);
  return buildMetadata({
    // Out of the index since 2026-12-23: too similar across certifications. Still reachable for visitors.
    noindex: true,
    title: `${a.name} vs ${b.name}: Prüfungen im Vergleich`,
    description: `${a.name} und ${b.name} im Vergleich: Zielgruppe, Niveau, Themen und Gewichtung, Format und Voraussetzungen. ${t(c.summary, locale).split(". ")[0]}.`.slice(0, 158),
    path: comparePathFor(id, locale),
    ogType: "article",
    locale,
    languages: { en: comparePathFor(id, "en"), de: comparePathFor(id, "de") },
  });
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  if (!getComparison(id)) notFound();
  const { c, a, b } = names(id);
  return <ComparisonView c={c} a={a} b={b} locale={locale} />;
}
