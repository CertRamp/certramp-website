import type { ExamGuide } from "@/config/types";

/**
 * Microsoft DP-700 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const dp700Guide: ExamGuide = {
  slug: "dp-700",
  summary:
    "Microsoft DP-700 (Implementing Data Engineering Solutions Using Microsoft Fabric) is the exam for the Fabric Data Engineer Associate certification and the successor path for former DP-203 candidates. It has three equally weighted areas: implementing and managing an analytics solution, ingesting and transforming data, and monitoring and optimizing an analytics solution (30–35% each). You get 100 minutes and need a score of 700 or greater.",
  whoFor: [
    "Data engineers building lakehouse and warehouse solutions in Microsoft Fabric",
    "Former Azure Data Engineer (DP-203) candidates moving to the Fabric track",
    "BI developers who take on data ingestion and transformation work",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What DP-700 actually tests",
      paragraphs: [
        "The skills outline has three areas of equal weight. Implementing and managing an analytics solution covers workspace settings, security, lifecycle management with Git and deployment pipelines, and orchestration. Ingesting and transforming data covers batch and streaming loads with pipelines, dataflows, notebooks, SQL and real-time features. Monitoring and optimizing covers monitoring Fabric items, fixing errors and optimizing performance.",
        "Questions are scenario-based: choose the right Fabric item or language for a task, design incremental loads, secure data at the right level, or diagnose why a pipeline or query is slow. Knowing when to use a lakehouse, warehouse or eventhouse, and Spark, T-SQL or KQL, is central.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 100 minutes, and you need a score of 700 or greater. Expect multiple question formats, including case studies with several questions about the same scenario.",
        "Use the official study guide on Microsoft Learn as your reference, and check it shortly before your exam date because Microsoft updates the skills measured regularly.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Get hands-on with a Fabric trial",
          body: "Create a workspace and build a lakehouse, a warehouse and an eventhouse so you know each item from practice.",
        },
        {
          title: "Learn the ingestion options",
          body: "Practise data pipelines, Dataflows Gen2, notebooks and shortcuts, and know when each fits.",
        },
        {
          title: "Practise the three languages",
          body: "Write PySpark, T-SQL and KQL for typical transformations and queries; the exam expects all three.",
        },
        {
          title: "Implement incremental and streaming loads",
          body: "Build an incremental load with watermarks and a simple eventstream into an eventhouse.",
        },
        {
          title: "Secure and deploy",
          body: "Configure workspace roles, item permissions and row- or column-level security, and practise Git integration and deployment pipelines.",
        },
        {
          title: "Monitor and optimize",
          body: "Use the monitoring hub and capacity metrics, and learn Delta table maintenance such as optimize and vacuum.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Preparing only with DP-203 Azure Synapse material. DP-700 is about Microsoft Fabric.",
        "Knowing only one language. Spark, SQL and KQL all appear.",
        "Copying data that a OneLake shortcut could reference instead.",
        "Ignoring lifecycle management with Git integration and deployment pipelines.",
        "Skipping the monitoring and optimization area, which carries the same weight as the others.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is DP-700?",
      answer: "100 minutes. You need a score of 700 or greater.",
    },
    {
      question: "Does DP-700 replace DP-203?",
      answer:
        "DP-203 was retired and DP-700 is the current Microsoft data engineering exam, focused on Microsoft Fabric.",
    },
    {
      question: "Which areas does the exam cover?",
      answer:
        "Implementing and managing an analytics solution, ingesting and transforming data, and monitoring and optimizing an analytics solution, each 30–35%.",
    },
    {
      question: "Are CertRamp's DP-700 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "DP-700 Exam Guide 2026: Microsoft Fabric Data Engineer",
    description:
      "Microsoft DP-700 guide: 100 minutes, 700 to pass, three equal skill areas, lakehouse, warehouse, pipelines, Spark, SQL and KQL, plus a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
