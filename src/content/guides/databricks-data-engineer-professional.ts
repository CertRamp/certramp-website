import type { ExamGuide } from "@/config/types";

/**
 * Databricks Certified Data Engineer Professional exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (Databricks certification page and exam guide Oct 2026,
 * verified 2026-11-16). The passing score is not stated in the record, so none is given.
 */
export const databricksDeProGuide: ExamGuide = {
  slug: "databricks-data-engineer-professional",
  summary:
    "Databricks Certified Data Engineer Professional tests advanced data engineering on the Databricks platform: writing Python and SQL for data processing, ingestion, data manipulation, monitoring, cost and performance optimisation, security, governance, debugging and deployment, and data modelling. The exam has 60 scored multiple-choice questions in 120 minutes. Developing code for data processing is the largest domain at 23%.",
  whoFor: [
    "Data engineers with hands-on Databricks experience",
    "Holders of the Data Engineer Associate moving to the next level",
    "Platform engineers who run production pipelines on Databricks",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide (October 2026) has nine domains: Developing Code for Data Processing using Python and SQL (23%); Cost & Performance Optimization (15%); Data Ingestion & Acquisition (12%); Data Manipulation (12%); Monitoring and Alerting (10%); Debugging and Deploying (10%); Ensuring Data Security and Compliance (8%); Data Governance (5%); and Data Modeling (5%).",
        "Questions are scenarios from production work: choosing between batch and streaming, handling late or changing data in Delta tables, tuning a slow job, finding why a pipeline failed, and controlling access with Unity Catalog.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 scored multiple-choice questions in 120 minutes; unscored items may be added. It is offered in English, Japanese, Portuguese (Brazil) and Korean.",
        "There are no prerequisites. Databricks recommends related training and hands-on experience. Check the current exam guide for the passing score.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Write real pipeline code", body: "PySpark and Spark SQL transformations, user-defined functions and Delta Lake operations such as MERGE." },
        { title: "Ingest batch and streaming", body: "Auto Loader, Structured Streaming, checkpoints and handling schema changes." },
        { title: "Tune cost and speed", body: "Cluster and compute choices, partitioning and data layout, caching and reading the Spark UI." },
        { title: "Operate in production", body: "Jobs and workflows, monitoring and alerts, debugging failures and deploying with Databricks Asset Bundles." },
        { title: "Secure and govern", body: "Unity Catalog permissions, data lineage, and protecting sensitive data." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying Associate-level material only; the Professional exam expects production judgement.",
        "Skipping cost and performance, the second-largest domain at 15%.",
        "Not knowing how streaming checkpoints and Delta transaction logs behave on failure.",
        "Reading about Unity Catalog without setting up permissions yourself.",
        "Ignoring monitoring, debugging and deployment, which are 20% together.",
      ],
    },
  ],
  faq: [
    { question: "How many questions does the exam have?", answer: "60 scored multiple-choice questions in 120 minutes; unscored items may be added." },
    { question: "Which domain is the largest?", answer: "Developing Code for Data Processing using Python and SQL, at 23%." },
    { question: "Are there prerequisites?", answer: "No. Databricks recommends related training and hands-on experience." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Databricks' published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Databricks Data Engineer Professional Exam Guide 2026",
    description: "Databricks Data Engineer Professional guide: nine domains with weights, 60 questions in 120 minutes, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
