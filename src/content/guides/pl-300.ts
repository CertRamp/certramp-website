import type { ExamGuide } from "@/config/types";

/**
 * Microsoft PL-300 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, skills as of 20 April 2026, verified 2026-12-15).
 */
export const pl300Guide: ExamGuide = {
  slug: "pl-300",
  summary:
    "Exam PL-300: Microsoft Power BI Data Analyst tests whether you can prepare data with Power Query, build a semantic model with DAX, create and enhance reports, and manage and secure Power BI content. The exam takes 100 minutes and you pass with 700 or greater. Preparing, modelling and visualising data are 25–30% each; managing and securing Power BI is 15–20%.",
  whoFor: [
    "Data analysts who build Power BI reports and semantic models",
    "Excel power users moving to Power BI",
    "Business intelligence developers who want the Power BI Data Analyst Associate certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide (skills measured as of 20 April 2026) has four areas: Prepare the data (25–30%); Model the data (25–30%); Visualize and analyze the data (25–30%); and Manage and secure Power BI (15–20%).",
        "Expect questions on choosing Import, DirectQuery or Direct Lake, cleaning and reshaping data in Power Query, star schemas with fact and dimension tables, DAX with CALCULATE and time intelligence, report features such as bookmarks and drillthrough, Copilot in reports, and row-level security and workspace roles.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "You have 100 minutes and need 700 or greater on a scaled score. The exam is offered in English, Japanese, Chinese (Simplified and Traditional), Korean, German, French, Spanish, Portuguese (Brazil) and Italian.",
        "There are no formal prerequisites. The certification is renewed every 12 months with a free online assessment on Microsoft Learn. If you fail, you can retake the exam after 24 hours.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Shape data in Power Query", body: "Connect to sources, profile columns, fix errors, unpivot, merge and append, and set data types." },
        { title: "Model a star schema", body: "Fact and dimension tables, relationships, cardinality and cross-filter direction, and a date table." },
        { title: "Write DAX measures", body: "CALCULATE, filter context, time intelligence, semi-additive measures and calculation groups." },
        { title: "Build reports that tell a story", body: "Visual choice, conditional formatting, bookmarks, drillthrough, tooltips, accessibility and Copilot." },
        { title: "Publish and secure", body: "Workspaces and apps, refresh and gateways, row-level security, sensitivity labels and endorsement." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Learning DAX syntax without understanding filter context.",
        "Building flat tables instead of a star schema.",
        "Skipping the Power BI service: workspaces, apps and security are 15–20% of the exam.",
        "Confusing row-level security with workspace roles.",
        "Ignoring newer items in the outline such as Direct Lake, visual calculations and Copilot.",
      ],
    },
  ],
  faq: [
    { question: "How long is the PL-300 exam?", answer: "100 minutes." },
    { question: "What score do I need to pass PL-300?", answer: "700 or greater on a scaled score." },
    { question: "Does the certification expire?", answer: "It is renewed every 12 months with a free online assessment on Microsoft Learn." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PL-300 Exam Guide 2026: Power BI Data Analyst",
    description: "Microsoft PL-300 guide: four skill areas with weights, 100 minutes, 700 to pass, 10 languages, and a five-step Power BI study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
