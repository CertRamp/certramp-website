import type { ExamGuide } from "@/config/types";

/**
 * ServiceNow Certified System Administrator (CSA) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const servicenowCsaGuide: ExamGuide = {
  slug: "servicenow-csa",
  summary:
    "The ServiceNow Certified System Administrator (CSA) exam tests the skills to configure and administer a ServiceNow instance. It has 60 multiple-choice and multiple-select questions in 90 minutes. The blueprint (updated January 2026) has six domains, and the largest is Database Management and Platform Security (30%).",
  whoFor: [
    "New ServiceNow administrators",
    "IT staff who configure ServiceNow instances",
    "Consultants starting a ServiceNow career",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CSA exam actually tests",
      paragraphs: [
        "The mainline exam blueprint has six domains: Platform Overview and Navigation (7%); Instance Configuration (10%); Configuring Applications for Collaboration (20%); Self Service & Automation (20%); Database Management and Platform Security (30%); and Data Migration and Integration (13%).",
        "Questions cover navigation, lists and forms, notifications, knowledge management, the Service Catalog, Workflow Studio, tables and the data schema, access control, importing data, the CMDB and CSDM, UI policies, business rules and update sets.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 questions in 90 minutes, with single-answer multiple choice and multiple select. It is delivered at Pearson VUE test centers or online with OnVUE. ServiceNow does not publish the cut score.",
        "No prerequisites are stated. ServiceNow recommends the Welcome to ServiceNow and ServiceNow Administration Fundamentals courses plus three to six months of instance experience.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the blueprint",
          body: "Use the six domains as your checklist.",
        },
        {
          title: "Get a personal developer instance",
          body: "Practise every topic hands-on in a free instance.",
        },
        {
          title: "Focus on data and security",
          body: "Spend the most time on tables, access control, imports and the CMDB (30%).",
        },
        {
          title: "Practise configuration",
          body: "Build forms, lists, notifications, catalog items and flows.",
        },
        {
          title: "Learn update sets and scripting basics",
          body: "Know how to move configuration between instances.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying without a hands-on instance.",
        "Confusing UI policies and business rules.",
        "Mixing up roles, groups and access control rules.",
        "Ignoring update sets.",
        "Underestimating the largest domain, Database Management and Platform Security.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on the CSA exam?",
      answer: "60 questions in 90 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "ServiceNow does not publish the cut score.",
    },
    {
      question: "Which domain is largest?",
      answer: "Database Management and Platform Security (30%).",
    },
    {
      question: "Are CertRamp's CSA questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ServiceNow CSA Exam Guide 2026: Domains, Format, Study Plan",
    description:
      "ServiceNow Certified System Administrator guide: 60 questions in 90 minutes, six domains with weights (blueprint January 2026), common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
