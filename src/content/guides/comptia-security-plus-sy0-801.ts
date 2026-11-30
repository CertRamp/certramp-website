import type { ExamGuide } from "@/config/types";

/**
 * CompTIA Security+ SY0-801 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const comptiaSecurityPlus801Guide: ExamGuide = {
  slug: "comptia-security-plus-sy0-801",
  summary:
    "CompTIA Security+ SY0-801 (Security+ V8) is the entry-level security certification that tests core skills for a security administrator role. The exam has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and you pass with 750 on a scale of 100 to 900. The five domains are General Security Concepts (16%), Threats, Vulnerabilities, and Attacks (24%), Security Architecture (19%), Security Operations (27%) and Security Program Management and Oversight (14%).",
  whoFor: [
    "Aspiring security administrators and SOC analysts",
    "IT professionals moving into security",
    "Candidates who need a baseline security certification for their job",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SY0-801 actually tests",
      paragraphs: [
        "The exam objectives (document version 2.0) have five domains: General Security Concepts (16%); Threats, Vulnerabilities, and Attacks (24%); Security Architecture (19%); Security Operations (27%); and Security Program Management and Oversight (14%).",
        "Security Operations is the largest domain, so hardening, identity and access management, monitoring and incident response deserve the most time. V8 also adds objectives on threats and vulnerabilities linked to the use of artificial intelligence.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has a maximum of 90 questions in 90 minutes, mixing multiple-choice and performance-based questions. The passing score is 750 on a scale of 100 to 900.",
        "There is no formal prerequisite. CompTIA recommends about two years of hands-on experience as a security administrator. SY0-801 launched on 17 November 2026.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Download the objectives",
          body: "Use the SY0-801 objectives as a checklist and mark weak areas.",
        },
        {
          title: "Learn the concepts",
          body: "Cover controls, cryptography, threat actors, attack types and architecture models.",
        },
        {
          title: "Focus on operations",
          body: "Spend the most time on Security Operations, the largest domain at 27%.",
        },
        {
          title: "Practise performance-based tasks",
          body: "Practise reading logs, configuring rules and matching controls to scenarios.",
        },
        {
          title: "Take timed practice exams",
          body: "Aim to finish 90 questions in 90 minutes with time to review.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with SY0-701 material only and missing V8 changes such as AI-related threats.",
        "Memorizing port numbers and acronyms without understanding scenarios.",
        "Spending too long on performance-based questions at the start.",
        "Underestimating governance, risk and compliance topics in domain 5.",
        "Confusing similar controls, for example detective and preventive controls.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on SY0-801?",
      answer: "A maximum of 90 questions in 90 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "750 on a scale of 100 to 900.",
    },
    { question: "When did SY0-801 launch?", answer: "On 17 November 2026." },
    {
      question: "Are CertRamp's Security+ questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Security+ SY0-801 Exam Guide 2026: Domains, Format, Study Plan",
    description:
      "CompTIA Security+ SY0-801 (V8) guide: up to 90 questions in 90 minutes, 750 to pass, five domains with weights, common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
