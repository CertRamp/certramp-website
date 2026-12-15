import type { ExamGuide } from "@/config/types";

/**
 * Microsoft DP-750 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, skills as of 11 March 2026, verified 2026-11-04).
 */
export const dp750Guide: ExamGuide = {
  slug: "dp-750",
  summary:
    "Exam DP-750: Implementing Data Engineering Solutions Using Azure Databricks leads to Microsoft Certified: Azure Databricks Data Engineer Associate. It tests setting up Databricks compute, securing and governing Unity Catalog, preparing and processing data, and deploying and maintaining pipelines with Lakeflow Jobs. The exam takes 120 minutes and you pass with 700 or greater.",
  whoFor: [
    "Data engineers working with Azure Databricks",
    "Analytics engineers moving pipelines into Unity Catalog",
    "Azure data professionals adding Databricks skills",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide (skills measured as of 11 March 2026) has four areas: Prepare and process data (30–35%); Deploy and maintain data pipelines and workloads (30–35%); Set up and configure an Azure Databricks environment (15–20%); and Secure and govern Unity Catalog objects (15–20%).",
        "Unity Catalog runs through the whole exam: data modelling, ingestion, cleansing and loading, data quality constraints, permissions and governance. The pipeline half covers designing pipelines, Lakeflow Jobs, development lifecycle processes, and monitoring, troubleshooting and optimising workloads.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 120 minutes, is proctored and may include interactive components. You pass with 700 or greater. It is offered in English, Japanese, Chinese (Simplified and Traditional), Korean, German, French, Italian, Portuguese (Brazil) and Spanish.",
        "There are no formal prerequisites. Microsoft expects experience in integrating and modelling data, building and deploying pipelines and maintaining workloads in Azure Databricks, and in data quality and governance with Unity Catalog.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Set up the workspace", body: "Choose compute types, and organise catalogs, schemas, tables and volumes in Unity Catalog." },
        { title: "Lock it down", body: "Grants, ownership, row filters and column masks, lineage and auditing." },
        { title: "Ingest and transform", body: "Auto Loader, streaming tables, MERGE, and a medallion structure in Unity Catalog." },
        { title: "Enforce quality", body: "Constraints and expectations that keep bad data out of downstream tables." },
        { title: "Ship and run pipelines", body: "Lakeflow Jobs, Databricks Asset Bundles with Git, and monitoring and tuning workloads." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying generic Spark without Unity Catalog, which appears in almost every area.",
        "Underestimating deployment and maintenance, which is as heavy as data processing.",
        "Skipping data quality constraints.",
        "Granting broad permissions instead of least privilege.",
        "Not knowing which compute type fits which workload.",
      ],
    },
  ],
  faq: [
    { question: "How long is the DP-750 exam?", answer: "120 minutes." },
    { question: "What score do I need to pass DP-750?", answer: "700 or greater." },
    { question: "Which areas are the largest?", answer: "Prepare and process data, and Deploy and maintain data pipelines and workloads, at 30–35% each." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "DP-750 Exam Guide 2026: Azure Databricks Data Engineer",
    description: "Microsoft DP-750 guide: four skill areas with weights, 120 minutes, 700 to pass, 10 languages, and a five-step Databricks study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
