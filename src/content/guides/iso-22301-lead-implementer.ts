import type { ExamGuide } from "@/config/types";

/**
 * PECB ISO 22301 Lead Implementer exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (PECB course page and Candidate Handbook v5.3, verified 2026-12-15).
 * Duration is not stated on the pages read, so none is given.
 */
export const iso22301LeadImplementerGuide: ExamGuide = {
  slug: "iso-22301-lead-implementer",
  summary:
    "The PECB ISO 22301 Lead Implementer exam tests whether you can set up, run and improve a business continuity management system (BCMS) based on ISO 22301. It has 80 multiple-choice questions with three options each, standalone and scenario-based, across seven domains. The exam is open book and you pass with 70%. Planning and implementation together are 45% of the questions.",
  whoFor: [
    "Business continuity managers and coordinators",
    "Consultants who help organisations implement ISO 22301",
    "Risk, IT and operations managers responsible for resilience",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "PECB lists seven domains. By number of questions in the Candidate Handbook: fundamental principles and concepts of a BCMS (8 of 80); initiation of a BCMS implementation (7); planning (18); implementation (18); performance evaluation (12); continual improvement (10); and preparation for a certification audit (7).",
        "The heavy domains are planning and implementation: context and scope, business impact analysis, risk assessment, business continuity strategies and solutions, plans and procedures, and the exercise programme. Scenario questions ask you to choose the next correct step for a fictional organisation.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "80 multiple-choice questions, each with one correct answer and two distractors. The exam is open book: a hard copy of ISO 22301, the training course materials, your personal notes from the course and a hard copy dictionary are allowed. You pass with 70%.",
        "The exam is part of the five-day course, held on day 5, and one free retake within 12 months is included. The Lead Implementer credential then requires 5 years of professional experience, including 2 in business continuity management, and 300 hours of BCMS project activity. With less experience you can hold the Provisional Implementer or Implementer credential.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Know the clause structure", body: "Map ISO 22301 clauses 4 to 10 so you can find requirements fast in the open-book exam." },
        { title: "Master the BIA", body: "Prioritised activities, impacts over time, RTO, RPO and minimum business continuity objectives." },
        { title: "From risk to strategy", body: "Risk assessment, then strategies and solutions that meet the BIA results." },
        { title: "Plans and exercises", body: "Response structure, business continuity plans, recovery, and an exercise programme." },
        { title: "Evaluate and improve", body: "Monitoring, internal audit, management review, nonconformity and corrective action, then audit readiness." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Relying on open book instead of knowing where things are; time goes fast with scenario questions.",
        "Confusing RTO with RPO.",
        "Choosing strategies before the business impact analysis is done.",
        "Treating exercises as one-off tests instead of a programme.",
        "Underweighting performance evaluation and continual improvement, which together are 22 of 80 questions.",
      ],
    },
  ],
  faq: [
    { question: "How many questions are on the exam?", answer: "80 multiple-choice questions with three options each." },
    { question: "Is the exam open book?", answer: "Yes. A hard copy of ISO 22301, the course materials, personal notes and a hard copy dictionary are allowed." },
    { question: "What is the passing score?", answer: "70%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against PECB's published domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISO 22301 Lead Implementer Exam Guide 2026 (PECB)",
    description: "PECB ISO 22301 Lead Implementer guide: seven domains with question counts, 80 open-book questions, 70% to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
