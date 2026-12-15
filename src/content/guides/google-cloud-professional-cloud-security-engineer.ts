import type { ExamGuide } from "@/config/types";

/**
 * Google Cloud Professional Cloud Security Engineer exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (Google certification page and exam guide, verified 2026-11-04).
 */
export const gcpPcseGuide: ExamGuide = {
  slug: "google-cloud-professional-cloud-security-engineer",
  summary:
    "Google Cloud Professional Cloud Security Engineer tests whether you can secure workloads on Google Cloud: configure access, protect network boundaries, protect data, run security operations and support compliance. The exam has 50 to 60 multiple-choice questions in 2 hours. Configuring access is the largest section at about 25%.",
  whoFor: [
    "Cloud security engineers working on Google Cloud",
    "Cloud and platform engineers who own IAM, networking and data protection",
    "Security architects responsible for compliance on Google Cloud",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has five sections: configuring access (about 25%); securing communications and establishing boundary protection (about 22%); ensuring data protection (about 23%); managing operations (about 19%); and supporting compliance requirements (about 11%).",
        "Questions are scenarios: who should get which role at which level of the resource hierarchy, how to keep data inside a perimeter, how to manage keys, how to detect and respond to threats, and how to meet a regulatory requirement with the least operational effort.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 50 to 60 multiple-choice questions in 2 hours, in English and Japanese.",
        "There are no prerequisites. Google recommends three or more years of industry experience, including more than one year designing and managing solutions on Google Cloud.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Master IAM and the hierarchy", body: "Organisation, folders, projects, predefined and custom roles, service accounts and organisation policies." },
        { title: "Draw the network boundaries", body: "VPC firewall rules, Private Google Access, VPC Service Controls and secure connectivity to on-premises." },
        { title: "Protect data", body: "Encryption options and Cloud KMS, Secret Manager, and Sensitive Data Protection for discovering and masking data." },
        { title: "Run security operations", body: "Logging, Security Command Center, alerting and incident response." },
        { title: "Map compliance requirements", body: "Data residency, audit logs and controls that support regulatory requirements." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Granting basic roles such as Owner or Editor in answers that call for least privilege.",
        "Confusing firewall rules (network traffic) with VPC Service Controls (data exfiltration from Google APIs).",
        "Using service account keys where workload identity or impersonation would avoid long-lived keys.",
        "Skipping operations and compliance, which are about 30% together.",
        "Ignoring the operational effort hidden in an answer.",
      ],
    },
  ],
  faq: [
    { question: "How many questions does the exam have?", answer: "50 to 60 multiple-choice questions in 2 hours." },
    { question: "Which section is the largest?", answer: "Configuring access, at about 25%." },
    { question: "Are there prerequisites?", answer: "No. Google recommends 3+ years of industry experience, including more than 1 year with Google Cloud." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Google's published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Google Cloud Security Engineer Exam Guide 2026",
    description: "Professional Cloud Security Engineer guide: five sections with weights, 50-60 questions in 2 hours, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
