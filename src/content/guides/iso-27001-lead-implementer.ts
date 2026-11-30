import type { ExamGuide } from "@/config/types";

/**
 * PECB ISO/IEC 27001 Lead Implementer exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const iso27001LeadImplementerGuide: ExamGuide = {
  slug: "iso-27001-lead-implementer",
  summary:
    "The PECB Certified ISO/IEC 27001 Lead Implementer exam tests whether you can plan, implement, monitor and improve an information security management system (ISMS) based on ISO/IEC 27001:2022. It has 80 multiple-choice questions in 3 hours, open book, and you pass with 70%. The largest competency domains are planning an ISMS implementation (22.5%), fundamental principles and concepts (18.75%) and implementation (17.5%).",
  whoFor: [
    "Information security managers who build or run an ISMS",
    "Consultants who support ISO/IEC 27001 certification projects",
    "IT and compliance professionals responsible for information security",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The PECB candidate handbook lists seven competency domains: fundamental principles and concepts of an ISMS (18.75%); ISMS requirements (15%); planning an ISMS implementation (22.5%); implementing an ISMS (17.5%); monitoring and measurement (12.5%); continual improvement (7.5%); and preparing for a certification audit (6.25%).",
        "Questions are scenario-based and follow the implementation journey: defining scope and context, leadership and policy, risk assessment and treatment, the Statement of Applicability, implementing controls from Annex A, monitoring, internal audit, management review, corrective actions and audit readiness.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 80 multiple-choice questions in 3 hours. It is open book: a hard copy of ISO/IEC 27001, the training course materials and personal notes are allowed. You pass with 70%.",
        "The exam follows PECB's candidate handbook (version 1.5) and certification scheme for ISO/IEC 27001:2022.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the standard clause by clause",
          body: "Know clauses 4 to 10 of ISO/IEC 27001:2022 and the structure of Annex A.",
        },
        {
          title: "Follow the implementation journey",
          body: "Practise each step from scope and context to certification readiness.",
        },
        {
          title: "Master risk assessment and treatment",
          body: "Understand risk criteria, assessment, treatment options and the Statement of Applicability.",
        },
        {
          title: "Learn monitoring and improvement",
          body: "Study metrics, internal audit, management review, nonconformities and corrective action.",
        },
        {
          title: "Practise with the open book",
          body: "Know where things are in the standard so you can look them up quickly, and practise timed scenarios.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Treating Annex A as a checklist to implement completely instead of selecting controls based on risk.",
        "Forgetting that the Statement of Applicability must justify inclusions and exclusions.",
        "Mixing up corrections and corrective actions.",
        "Relying too much on the open book and running out of time.",
        "Using material for ISO/IEC 27001:2013.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the exam have?",
      answer: "80 multiple-choice questions in 3 hours.",
    },
    { question: "What is the pass mark?", answer: "70%." },
    {
      question: "Is the exam open book?",
      answer:
        "Yes. A hard copy of ISO/IEC 27001, the training materials and personal notes are allowed.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PECB's published competency domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISO 27001 Lead Implementer Exam Guide 2026 (PECB)",
    description:
      "PECB ISO/IEC 27001 Lead Implementer guide: 80 questions in 3 hours, open book, 70% to pass, seven competency domains with weights and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
