import type { ExamGuide } from "@/config/types";

/**
 * SnowPro Core (COF-C03) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Snowflake certification page, verified 2026-11-25).
 */
export const snowproCoreGuide: ExamGuide = {
  slug: "snowpro-core-cof-c03",
  summary:
    "SnowPro Core (COF-C03) is Snowflake's foundational certification. It tests Snowflake's architecture and features, account management and governance, loading and unloading data, performance and transformation, and data collaboration. The exam has 100 multiple-choice and multiple-select questions in 115 minutes, and you pass with a scaled score of 750. COF-C03 replaced COF-C02, with the English exam launching on 16 February 2026.",
  whoFor: [
    "Data engineers, analysts and architects who work with Snowflake",
    "Database administrators moving to Snowflake",
    "Anyone planning one of the advanced SnowPro certifications",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam has five domains: Snowflake AI Data Cloud Features & Architecture (31%); Performance Optimization, Querying, and Transformation (21%); Account Management and Data Governance (20%); Data Loading, Unloading, and Connectivity (18%); and Data Collaboration (10%).",
        "Architecture is almost a third of the exam: the separation of storage and compute, virtual warehouses, micro-partitions, caching, Time Travel and Fail-safe. Many questions test exactly how a feature behaves, so hands-on practice in a trial account helps more than reading.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 100 multiple-choice and multiple-select questions in 115 minutes and may include unscored items. You pass with a scaled score of 750 on a scale of 0 to 1,000. It is offered in English, Japanese, Korean, French and Spanish.",
        "There are no prerequisites. Snowflake describes the candidate as having six or more months of experience using Snowflake.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Learn the architecture", body: "Storage, compute and cloud services layers, virtual warehouses, micro-partitions and the caches." },
        { title: "Load and unload data", body: "Stages, file formats, COPY INTO, Snowpipe and unloading to files." },
        { title: "Tune queries", body: "Warehouse sizing and multi-cluster warehouses, clustering, the query profile and result caching." },
        { title: "Govern access", body: "Role-based access control and the role hierarchy, resource monitors, and masking and row access policies." },
        { title: "Share data", body: "Secure data sharing, readers, listings and the Marketplace." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying COF-C02 material without checking it against the COF-C03 outline.",
        "Confusing Time Travel with Fail-safe and who can access each.",
        "Mixing up scaling up (warehouse size) with scaling out (multi-cluster warehouses).",
        "Reading about features without trying them in a trial account.",
        "Running out of time: 100 questions in 115 minutes is about a minute each.",
      ],
    },
  ],
  faq: [
    { question: "How many questions does SnowPro Core COF-C03 have?", answer: "100 multiple-choice and multiple-select questions in 115 minutes." },
    { question: "What score do I need to pass?", answer: "A scaled score of 750 on a scale of 0 to 1,000." },
    { question: "Is COF-C02 still available?", answer: "COF-C03 replaced COF-C02; the English COF-C03 exam launched on 16 February 2026." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Snowflake's published exam domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "SnowPro Core COF-C03 Exam Guide 2026",
    description: "SnowPro Core (COF-C03) guide: five domains with weights, 100 questions in 115 minutes, 750 to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
