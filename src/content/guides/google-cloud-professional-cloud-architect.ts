import type { ExamGuide } from "@/config/types";

/**
 * Google Cloud Professional Cloud Architect exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const gcpCloudArchitectGuide: ExamGuide = {
  slug: "google-cloud-professional-cloud-architect",
  summary:
    "Google Cloud Professional Cloud Architect certifies the ability to design, build and manage secure, scalable and reliable solutions on Google Cloud. The exam has 50 to 60 multiple-choice and multiple-select questions in 2 hours, including case study questions that make up 20 to 30% of the exam. The largest section is designing and planning a cloud solution architecture (about 25%).",
  whoFor: [
    "Cloud architects and senior engineers on Google Cloud",
    "Architects from other clouds adding Google Cloud",
    "Technical leads responsible for cloud migrations",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has six sections: designing and planning a cloud solution architecture (about 25%); managing and provisioning a cloud solution infrastructure (about 17.5%); designing for security and compliance (about 17.5%); analyzing and optimizing technical and business processes (about 15%); managing implementation (about 12.5%); and ensuring solution and operations excellence (about 12.5%).",
        "Questions combine business and technical requirements: choosing compute, storage, database and network services, planning migrations, IAM and compliance, cost and reliability trade-offs, and operations. Case studies describe fictional companies, and several questions refer to each one.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 50 to 60 multiple-choice and multiple-select questions in 2 hours. Case study questions make up 20 to 30% of the exam. It is available online-proctored or at a testing center, in English and Japanese.",
        "There are no prerequisites. Google recommends three or more years of industry experience, including at least one year designing and managing solutions on Google Cloud.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide and case studies",
          body: "Know the six sections and read the published case studies in advance.",
        },
        {
          title: "Map services to requirements",
          body: "Know when to use Compute Engine, GKE, Cloud Run, Cloud SQL, Spanner, BigQuery and more.",
        },
        {
          title: "Learn security and networking",
          body: "Study IAM, organization policies, VPC design, Shared VPC and hybrid connectivity.",
        },
        {
          title: "Think in trade-offs",
          body: "Practise choosing based on cost, availability, latency and operations effort.",
        },
        {
          title: "Practise case study questions",
          body: "Read requirements carefully and match each answer to them.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Not reading the case studies before the exam.",
        "Choosing the most powerful service instead of the one that meets requirements.",
        "Ignoring business requirements such as cost or compliance.",
        "Confusing database options like Cloud SQL, Spanner, Bigtable and Firestore.",
        "Neglecting operations topics like SRE practices and monitoring.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on the exam?",
      answer:
        "50 to 60 multiple-choice and multiple-select questions in 2 hours.",
    },
    {
      question: "How much of the exam is case studies?",
      answer: "20 to 30% of the questions.",
    },
    {
      question: "Are there prerequisites?",
      answer:
        "No. Google recommends three or more years of experience, including one year on Google Cloud.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Google Professional Cloud Architect Exam Guide 2026",
    description:
      "Google Cloud Professional Cloud Architect guide: 50 to 60 questions in 2 hours, case studies, six sections with weights, common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
