import type { ExamGuide } from "@/config/types";

/**
 * ISACA CISM exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const cismGuide: ExamGuide = {
  slug: "cism",
  summary:
    "The ISACA CISM exam tests whether you can manage an enterprise information security program. It has 150 questions on the exam content outline in use since 3 November 2026, with four domains: Information Security Governance (18%), Information Security Risk Management (20%), Information Security Program (33%) and Incident Management (29%). Anyone can take the exam; certification needs five years of information security management experience.",
  whoFor: [
    "Information security managers and aspiring CISOs",
    "Security professionals moving from technical roles into management",
    "Risk and governance professionals responsible for security programs",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CISM exam actually tests",
      paragraphs: [
        "The updated content outline, available from 3 November 2026, has four domains: Information Security Governance (18%), Information Security Risk Management (20%), Information Security Program (33%) and Incident Management (29%). The program and incident management domains together make up 62%.",
        "CISM questions are written from the perspective of a security manager who supports business objectives. The best answer usually aligns security with the business, involves senior management and risk owners, and follows a structured process. Purely technical answers are rarely the best choice.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is delivered",
      paragraphs: [
        "The exam has 150 questions and is computer-based, at authorized PSI testing centers or with remote proctoring.",
        "There are no prerequisites to sit the exam. For certification you need at least five years of information security management experience across at least three of the four CISM domains, gained within the ten years before applying, and you must apply within five years of passing.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Plan by the weights",
          body: "Spend most time on the program and incident management domains, which together are 62%.",
        },
        {
          title: "Think like a manager",
          body: "For every scenario ask what the business needs, who owns the risk and what senior management must decide.",
        },
        {
          title: "Connect governance and risk",
          body: "Practise linking strategy, policies, risk appetite, risk treatment and metrics.",
        },
        {
          title: "Learn incident and continuity planning",
          body: "Know incident response plans, business impact analysis, BCP and DRP, and how they connect.",
        },
        {
          title: "Practise the best answer",
          body: "CISM options are often all reasonable; choose the most business-aligned, preventive or strategic one.",
        },
        {
          title: "Book when ready",
          body: "Book once you pass several timed practice exams clearly.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering as a technician instead of a security manager.",
        "Deciding risk acceptance yourself instead of involving the risk owner or senior management.",
        "Using material for the old outline without checking the November 2026 update.",
        "Underestimating the incident management domain at 29%.",
        "Starting with tools before strategy, policy and requirements.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CISM exam have?",
      answer: "150 questions.",
    },
    {
      question: "Which outline is current?",
      answer:
        "The updated CISM exam content outline available from 3 November 2026.",
    },
    {
      question: "Do I need experience before the exam?",
      answer:
        "No. For certification you need five years of information security management experience within the ten years before applying.",
    },
    {
      question: "Are CertRamp's CISM questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against ISACA's published content outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CISM Exam Guide 2026: New Outline, Domains & Study Plan",
    description:
      "CISM guide for the November 2026 outline: 150 questions, four domains with weights, delivery, experience requirements and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
