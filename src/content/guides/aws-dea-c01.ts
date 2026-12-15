import type { ExamGuide } from "@/config/types";

/**
 * AWS Certified Data Engineer – Associate (DEA-C01) exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (AWS exam guide DEA-C01 v1.1, verified 2026-11-04).
 */
export const awsDeaC01Guide: ExamGuide = {
  slug: "aws-dea-c01",
  summary:
    "AWS Certified Data Engineer – Associate (DEA-C01) tests whether you can build and run data pipelines on AWS: ingest and transform data, choose and manage data stores, operate and monitor pipelines, and secure and govern data. The exam has 65 questions (50 scored, 15 unscored) in 130 minutes, and you pass with a scaled score of 720. Data ingestion and transformation is the largest domain at 34%.",
  whoFor: [
    "Data engineers building pipelines on AWS",
    "Analytics and BI engineers moving into data engineering",
    "Cloud engineers who support data platforms",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has four domains: Data Ingestion and Transformation (34%); Data Store Management (26%); Data Operations and Support (22%); and Data Security and Governance (18%).",
        "Questions are scenarios with constraints on latency, cost, scale and operational effort. Typical choices: batch or streaming ingestion, which transformation service, which store and file format for the access pattern, how to orchestrate and monitor a pipeline, and how to control access and protect sensitive data.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 multiple-choice and multiple-response questions in 130 minutes. 50 are scored and 15 are unscored. Scoring is pass/fail on a scale of 100 to 1,000, and you need 720. Scoring is compensatory, so you do not have to pass each domain separately.",
        "There are no formal prerequisites. AWS recommends 2 to 3 years of data engineering experience and 1 to 2 years of hands-on AWS experience.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Map the services to the pipeline", body: "Ingest, transform, store, serve: know which AWS services fit each stage and why." },
        { title: "Compare stores and formats", body: "Amazon S3, Redshift, DynamoDB and others, plus partitioning and columnar formats such as Parquet." },
        { title: "Build a pipeline", body: "Ingest data, transform it with AWS Glue, query it with Athena, and orchestrate the steps." },
        { title: "Operate it", body: "Monitoring, logging, data quality checks and troubleshooting failed runs." },
        { title: "Secure and govern", body: "IAM, encryption, Lake Formation permissions, masking of sensitive data and auditing." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Memorising service lists instead of learning which constraint picks which service.",
        "Ignoring cost and operational effort, which often decide between two technically valid answers.",
        "Skipping file formats and partitioning, which drive query cost and speed.",
        "Treating security and governance as an afterthought; it is 18% of the exam.",
        "Not practising multiple-response questions that need every correct option.",
      ],
    },
  ],
  faq: [
    { question: "How many questions does DEA-C01 have?", answer: "65 questions in 130 minutes: 50 scored and 15 unscored." },
    { question: "What score do I need to pass DEA-C01?", answer: "A scaled score of 720 on a scale of 100 to 1,000." },
    { question: "Which domain is the largest?", answer: "Data Ingestion and Transformation, at 34%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against the published AWS exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AWS DEA-C01 Exam Guide 2026: Data Engineer Associate",
    description: "AWS Data Engineer Associate (DEA-C01) guide: four domains with weights, 65 questions in 130 minutes, 720 to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
