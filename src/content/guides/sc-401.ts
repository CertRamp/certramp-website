import type { ExamGuide } from "@/config/types";

/**
 * Microsoft SC-401 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const sc401Guide: ExamGuide = {
  slug: "sc-401",
  summary:
    "Microsoft SC-401 (Administering Information Security in Microsoft 365) is the exam for the Information Security Administrator Associate certification. It tests Microsoft Purview skills in three equally weighted areas: information protection, data loss prevention and retention, and managing risks, alerts and activities (30–35% each). You get 100 minutes and need a scaled score of 700, based on the skills measured as of 28 October 2026.",
  whoFor: [
    "Microsoft 365 administrators responsible for data protection and compliance",
    "Security and compliance analysts working with Microsoft Purview",
    "SC-400 holders and candidates moving to the current exam",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SC-401 actually tests",
      paragraphs: [
        "The skills outline has three areas of equal weight. Implement information protection covers data classification, sensitive information types, trainable classifiers and sensitivity labels, including protection for Windows, file shares and Exchange. Implement data loss prevention and retention covers DLP policies, Endpoint DLP and retention policies and labels. Manage risks, alerts and activities covers insider risk management, alerts and investigating activity with audit and activity explorer.",
        "Expect configuration scenarios: which label setting, DLP condition, retention option or insider risk policy meets a requirement. Many questions test the difference between similar features, for example retention policies versus retention labels or manual versus automatic labeling.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 100 minutes and requires a scaled score of 700 or greater. It is a proctored exam scheduled through Pearson VUE and may include interactive components. It is offered in English, Portuguese (Brazil), French, German, Japanese, Chinese (Simplified) and Spanish.",
        "There are no formal prerequisites. Microsoft expects familiarity with Microsoft 365 services, PowerShell, Microsoft Entra, the Microsoft Defender portal and Defender for Cloud Apps. The certification is renewed every 12 months with a free online assessment on Microsoft Learn.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Use the current skills outline",
          body: "Download the study guide with the skills measured as of 28 October 2026 and work through each item.",
        },
        {
          title: "Build a lab",
          body: "Use a trial tenant with Microsoft Purview to create sensitive information types, labels, DLP and retention policies yourself.",
        },
        {
          title: "Master labeling",
          body: "Practise label scopes, encryption, content marking, default labels, mandatory labeling and auto-labeling policies.",
        },
        {
          title: "Compare DLP locations",
          body: "Understand DLP for Exchange, SharePoint, OneDrive, Teams and endpoints, including policy tips, overrides and simulation mode.",
        },
        {
          title: "Learn retention precisely",
          body: "Know retention policies versus retention labels, the principles of retention and how to apply labels automatically.",
        },
        {
          title: "Cover insider risk and investigation",
          body: "Practise insider risk policies, alerts, activity explorer and audit search, then take timed practice exams.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Mixing up sensitivity labels (protect content) and retention labels (keep or delete content).",
        "Enforcing DLP immediately instead of starting in simulation mode.",
        "Studying with SC-400 material without checking the current SC-401 outline.",
        "Ignoring Endpoint DLP and on-premises scenarios such as file shares.",
        "Underestimating the third area. Risks, alerts and activities carries the same weight as the other two.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is the SC-401 exam?",
      answer: "100 minutes. You need a scaled score of 700 or greater.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 28 October 2026.",
    },
    {
      question: "How do I renew the certification?",
      answer:
        "Every 12 months with a free online renewal assessment on Microsoft Learn.",
    },
    {
      question: "Are CertRamp's SC-401 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "SC-401 Exam Guide 2026: Microsoft Purview Information Security",
    description:
      "Microsoft SC-401 guide: 100 minutes, 700 to pass, three equal skill areas, sensitivity labels, DLP, retention and insider risk, plus a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
