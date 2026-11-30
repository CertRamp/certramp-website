import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-900 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const ab900Guide: ExamGuide = {
  slug: "ab-900",
  summary:
    "Microsoft AB-900 (Microsoft 365 Copilot and Agent Administration Fundamentals) is an entry-level exam on Microsoft 365, data protection and administering Copilot and agents. It lasts 45 minutes and you need a scaled score of 700. The skills measured (as of 14 October 2026) cover core Microsoft 365 features and objects (30–35%), data protection and governance for Microsoft 365 and Copilot (35–40%) and basic administrative tasks for Copilot and agents (25–30%).",
  whoFor: [
    "IT staff starting with Microsoft 365 administration",
    "Former MS-900 candidates looking for the current fundamentals exam",
    "Business users who help roll out Copilot",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AB-900 actually tests",
      paragraphs: [
        "The skills outline has three areas: Identify the core features and objects of Microsoft 365 services (30–35%); Understand data protection and governance tasks for Microsoft 365 and Copilot (35–40%); and Perform basic administrative tasks for Copilot and agents (25–30%).",
        "Questions check fundamentals: what Exchange, SharePoint, OneDrive and Teams are for, identity and access basics in Microsoft Entra, how sensitivity labels, DLP and retention protect data, why Copilot respects existing permissions, and basic license and agent administration.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 45 minutes, and you need a scaled score of 700 or greater.",
        "There are no formal prerequisites. Microsoft expects familiarity with Microsoft 365 core services, security, identity and access, and Copilot concepts.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the skills outline",
          body: "Use the skills measured as of 14 October 2026 as your checklist.",
        },
        {
          title: "Learn the core services",
          body: "Know the purpose of Exchange Online, SharePoint, OneDrive, Teams and Microsoft Entra ID.",
        },
        {
          title: "Understand data protection",
          body: "Learn the basics of sensitivity labels, DLP, retention and oversharing.",
        },
        {
          title: "Learn Copilot administration basics",
          body: "Understand licensing, enabling Copilot, managing agents and usage reports.",
        },
        {
          title: "Practise and book",
          body: "Take timed practice exams; 45 minutes is short.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying the old MS-900 content only.",
        "Thinking Copilot can access data users cannot access.",
        "Mixing up sensitivity labels and retention labels.",
        "Ignoring agent administration.",
        "Running out of time in the short exam.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is AB-900?",
      answer: "45 minutes. You need a scaled score of 700 or greater.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 14 October 2026.",
    },
    {
      question: "Is AB-900 the successor of MS-900?",
      answer:
        "It is the current Microsoft 365 fundamentals exam focused on Copilot and agent administration; CertRamp's course lists it as the follow-up to MS-900.",
    },
    {
      question: "Are CertRamp's AB-900 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-900 Exam Guide 2026: Microsoft 365 Copilot & Agent Fundamentals",
    description:
      "Microsoft AB-900 guide: 45 minutes, 700 to pass, three skill areas with weights, Microsoft 365, data protection, Copilot and agents, plus a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
