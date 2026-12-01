import type { Metadata } from "next";
import { ReadinessReviewView } from "@/components/marketing/ReadinessReviewView";
import { readinessReviewCopy, readinessReviewPath } from "@/config/readiness-review";
import { buildMetadata } from "@/lib/seo";

const l = readinessReviewCopy.de;

export const metadata: Metadata = buildMetadata({
  title: l.seoTitle,
  description: l.description,
  path: readinessReviewPath("de"),
  locale: "de",
  languages: { en: readinessReviewPath("en"), de: readinessReviewPath("de") },
});

export default function ReadinessAuswertungPage() {
  return <ReadinessReviewView locale="de" />;
}
