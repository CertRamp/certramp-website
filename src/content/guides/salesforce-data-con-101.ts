import type { ExamGuide } from "@/config/types";

/**
 * Salesforce Certified Data 360 Consultant (Data-Con-101) exam guide. Exam facts come from the verified
 * `exam` record in src/config/certifications.ts (Trailhead Academy exam page and the Salesforce Help exam
 * guide, read in the browser 2026-12-14).
 */
export const salesforceDataCon101Guide: ExamGuide = {
  slug: "salesforce-data-con-101",
  summary:
    "The Salesforce Certified Data 360 Consultant exam (Data-Con-101), formerly Data Cloud Consultant, tests whether you can implement and consult on Data 360: connecting and ingesting data, modelling and unifying it into profiles, building insights, and segmenting and activating audiences. It has 60 questions plus up to five unscored ones in 105 minutes, and you pass with 70%. Questions align to the Spring '26 release.",
  whoFor: [
    "Salesforce consultants who implement Data 360 for customers",
    "Data and CRM architects who design unified customer profiles",
    "Salesforce admins moving into data platform projects",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has six sections: Solution Positioning (14%); Data 360 Setup and Administration (13%); Data Source Connection and Ingestion (18%); Harmonization and Unification (17%); Data Enhancements, Sharing, and Analysis (18%); and Data Activations and Utilization (20%).",
        "The sections follow the life of customer data in Data 360: position the platform and its role in predictive and generative AI, set up permissions and governance, ingest and transform data from many sources (including Zero-Copy data collaboration), model and unify it, enhance it with insights and reports, and finally segment, activate and act on it, including in Salesforce flows.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 multiple-choice questions plus up to five unscored questions, 105 minutes, and a passing score of 70%. Exam questions align to the Spring '26 release. The registration fee is US$200 and the retake fee US$100, plus applicable taxes.",
        "There is no formal prerequisite. Salesforce recommends becoming a Certified Platform Administrator first, and lists the Trailhead trail 'Prepare for your Salesforce Data 360 Consultant Exam' and the courses SDC101 and SDC301 for preparation.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Learn the vocabulary",
          body: "Data streams, data lake and data model objects, identity resolution, unified profiles, calculated insights, segments and activations.",
        },
        {
          title: "Ingest real data",
          body: "Connect a CRM source and an external source, map fields and practise transformations.",
        },
        {
          title: "Build unified profiles",
          body: "Model data and configure match and reconciliation rules, then inspect the unified results.",
        },
        {
          title: "Segment and activate",
          body: "Build segments, publish activations to targets and trigger flows from Data 360 data.",
        },
        {
          title: "Cover setup and governance",
          body: "Permissions, permission sets, data governance, tooling for deployment and troubleshooting.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying old Data Cloud material without mapping it to the current Data 360 names and the Spring '26 exam version.",
        "Skipping unification: identity resolution is the step everything downstream depends on.",
        "Underestimating activations, the largest section at 20%.",
        "Treating ingestion as one connector instead of comparing options for different sources and freshness needs.",
        "Ignoring governance and permissions in the setup section.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does Data-Con-101 have?",
      answer: "60 multiple-choice questions plus up to five unscored questions in 105 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "70%.",
    },
    {
      question: "Is Data 360 the same as Data Cloud?",
      answer: "Yes. The credential was formerly called Data Cloud Consultant; Salesforce now calls the product and the credential Data 360.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Salesforce's published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Data-Con-101 Exam Guide 2026: Salesforce Data 360 Consultant",
    description:
      "Salesforce Data 360 Consultant (Data-Con-101) guide: six sections with weights, 60 questions in 105 minutes, 70% to pass, Spring '26, and a study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
