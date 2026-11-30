import type { ExamGuide } from "@/config/types";

/**
 * PMI-RMP exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const pmiRmpGuide: ExamGuide = {
  slug: "pmi-rmp",
  summary:
    "The PMI Risk Management Professional (PMI-RMP) certifies expertise in identifying, analyzing and responding to project risks. The exam has 115 questions in 150 minutes and includes multiple-select questions, with predictive, agile and hybrid approaches across all domains. The five domains are Risk Strategy and Planning (22%), Risk Identification (23%), Risk Analysis (23%), Risk Response (13%) and Monitor and Close Risk (19%).",
  whoFor: [
    "Project and program managers specializing in risk",
    "Risk managers and risk analysts in project environments",
    "PMP holders who want a risk specialization",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What PMI-RMP actually tests",
      paragraphs: [
        "The exam has five domains: Risk Strategy and Planning (22%); Risk Identification (23%); Risk Analysis (23%); Risk Response (13%); and Monitor and Close Risk (19%).",
        "Questions cover risk management plans, risk appetite and thresholds, identification techniques, qualitative and quantitative analysis, threat and opportunity responses, risk owners, reserves, monitoring and lessons learned. Predictive, agile and hybrid approaches appear in all domains.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 115 questions in 150 minutes and includes multiple-select questions. It is delivered at Pearson VUE test centers or online proctored, in English, Arabic and Chinese (Simplified). The current exam was released in April 2022.",
        "Eligibility depends on education: for example, a bachelor's degree, 24 months of project risk management experience in the last five years and 30 hours of risk management education.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read PMI's exam information",
          body: "Use the five domains as your checklist.",
        },
        {
          title: "Learn the risk process end to end",
          body: "Follow planning, identification, analysis, response, monitoring and closing.",
        },
        {
          title: "Practise analysis techniques",
          body: "Understand probability and impact matrices, expected monetary value, decision trees and Monte Carlo concepts.",
        },
        {
          title: "Cover opportunities, not just threats",
          body: "Know responses such as exploit, enhance, share and accept.",
        },
        {
          title: "Take timed practice exams",
          body: "Train for 115 questions in 150 minutes.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Focusing only on threats and forgetting opportunities.",
        "Confusing contingency reserves and management reserves.",
        "Mixing up risks and issues.",
        "Ignoring agile and hybrid scenarios.",
        "Not practising quantitative calculations like expected monetary value.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on PMI-RMP?",
      answer: "115 questions in 150 minutes.",
    },
    {
      question: "Which domain is largest?",
      answer: "Risk Identification and Risk Analysis, each 23%.",
    },
    {
      question: "Does the exam cover agile?",
      answer:
        "Yes. Predictive, agile and hybrid approaches appear across all domains.",
    },
    {
      question: "Are CertRamp's PMI-RMP questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PMI-RMP Exam Guide 2026: Domains, Format and Study Plan",
    description:
      "PMI-RMP guide: 115 questions in 150 minutes, five domains with weights, eligibility, common mistakes and a study plan for risk professionals.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
