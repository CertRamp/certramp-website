import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-650 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const ab650Guide: ExamGuide = {
  slug: "ab-650",
  summary:
    "Microsoft AB-650 (Administering Microsoft 365 and AI Services) is the exam for the Microsoft 365 AI services administrator. It is currently listed as a beta exam. The skills measured have three areas: configuring and managing Microsoft 365 tenants and workloads (20–25%), governing and securing tenants and workloads (40–45%) and managing and securing AI services in Microsoft 365, including Microsoft 365 Copilot and agents (35–40%). The passing score is 700.",
  whoFor: [
    "Microsoft 365 administrators who now also manage Copilot and agents",
    "Former MS-102 candidates looking for the current Microsoft 365 administration path",
    "Identity, security and compliance admins responsible for Microsoft 365 tenants",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AB-650 actually tests",
      paragraphs: [
        "The skills outline has three areas. Governing and securing Microsoft 365 tenants and workloads carries 40–45%: identities and authentication in Microsoft Entra, securing workloads and protecting data with Microsoft Purview. Managing and securing AI services carries 35–40%: enabling and managing Microsoft 365 Copilot, implementing agents, governing them with Agent 365 and monitoring AI services. Tenant and workload configuration makes up the remaining 20–25%.",
        "Expect administrative scenarios: which setting, policy or role solves a requirement with the least privilege and effort. Security and governance run through all areas, and AI questions often come back to the same basics, such as permissions, sensitivity labels and oversharing, because Copilot and agents work with the data users can already access.",
      ],
    },
    {
      id: "exam-structure",
      heading: "Exam status and requirements",
      paragraphs: [
        "The exam and certification pages still list AB-650 as a beta. Beta exams are not scored immediately; results arrive after the beta period. The passing score is 700, and the exam is offered in English.",
        "There are no formal prerequisites. Microsoft expects experience with Microsoft 365 workloads and Microsoft Entra ID, an understanding of Defender XDR capabilities and familiarity with Microsoft Graph PowerShell. Check the study guide before you book, because beta outlines can change.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the official study guide",
          body: "Use the skills measured on Microsoft Learn as your checklist and plan by the weights: governance and security plus AI services make up about 80%.",
        },
        {
          title: "Set up a test tenant",
          body: "Use a developer or trial tenant to practise tenant settings, roles, licensing and workload administration hands-on.",
        },
        {
          title: "Master Entra identity and access",
          body: "Practise Conditional Access, MFA and authentication methods, Privileged Identity Management and identity protection.",
        },
        {
          title: "Protect data with Purview",
          body: "Configure sensitivity labels, data loss prevention and retention, and understand how they affect what Copilot can surface.",
        },
        {
          title: "Manage Copilot and agents",
          body: "Learn Copilot licensing and enablement, agent management and governance, and the reports and logs for monitoring AI usage.",
        },
        {
          title: "Practise and book",
          body: "Take timed practice exams and book once you pass consistently across all three areas.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying only the AI part. Governance and security is the largest area.",
        "Forgetting that Copilot uses the permissions users already have. Oversharing problems are fixed in permissions and labels, not in Copilot itself.",
        "Granting permanent admin roles where just-in-time access with Privileged Identity Management fits.",
        "Relying on old MS-102 material without checking the current AB-650 skills outline.",
        "Ignoring PowerShell. Microsoft expects familiarity with Microsoft Graph PowerShell.",
      ],
    },
  ],
  faq: [
    {
      question: "Is AB-650 still in beta?",
      answer:
        "The exam and certification pages still show AB-650 as a beta exam. Check Microsoft Learn for the current status before booking.",
    },
    {
      question: "What score do I need?",
      answer:
        "700. Beta exams are not scored immediately; results come after the beta period ends.",
    },
    {
      question: "Which area carries the most weight?",
      answer:
        "Governing and securing Microsoft 365 tenants and workloads (40–45%), followed by managing and securing AI services (35–40%).",
    },
    {
      question: "Are CertRamp's AB-650 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-650 Exam Guide 2026: Microsoft 365 & AI Services Admin",
    description:
      "Microsoft AB-650 guide: beta status, 700 to pass, three skill areas with weights, Entra, Purview, Copilot and agent administration, and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
