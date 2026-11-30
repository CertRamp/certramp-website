import type { ExamGuide } from "@/config/types";

/**
 * ISACA CRISC exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const criscGuide: ExamGuide = {
  slug: "crisc",
  summary:
    "ISACA CRISC (Certified in Risk and Information Systems Control) certifies professionals who identify and manage IT risk and implement information systems controls. The exam has 150 questions. The current exam content outline, available since 3 November 2025, has four domains: Governance (26%), Risk Assessment (22%), Risk Response and Reporting (32%) and Technology and Security (20%).",
  whoFor: [
    "IT risk managers and risk analysts",
    "Control owners and compliance professionals",
    "IT auditors and security managers moving into risk management",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CRISC actually tests",
      paragraphs: [
        "The exam content outline has four domains: Governance (26%), covering organizational and risk governance; Risk Assessment (22%), covering risk identification and analysis; Risk Response and Reporting (32%), covering risk response, control design and implementation, and risk monitoring and reporting; and Technology and Security (20%), covering technology and information security principles.",
        "Questions are written from the perspective of a risk practitioner. Many ask what you should do first or what is most important, so the best answer usually aligns with business objectives, risk appetite and the responsibilities of risk and control owners.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 150 questions and is delivered by computer at PSI testing centers or with remote proctoring.",
        "There is no prerequisite to sit the exam. To become certified you need at least three years of relevant work experience across at least two of the four domains, gained within the ten years before applying, and you must apply within five years of passing.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the content outline",
          body: "Use ISACA's current CRISC outline as your checklist.",
        },
        {
          title: "Learn the risk vocabulary",
          body: "Know risk appetite, tolerance, capacity, inherent and residual risk, KRIs and KCIs.",
        },
        {
          title: "Master risk response",
          body: "Spend the most time on Risk Response and Reporting, the largest domain at 32%.",
        },
        {
          title: "Think like a risk practitioner",
          body: "Practise choosing the answer that best supports business objectives and governance.",
        },
        {
          title: "Practise with exam-style questions",
          body: "Get used to first, best and most-important question styles.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering like a technician instead of a risk practitioner.",
        "Confusing risk owners with control owners.",
        "Mixing up key risk indicators and key performance indicators.",
        "Choosing technical fixes before understanding business impact.",
        "Using material for an older outline.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on the CRISC exam?",
      answer: "150 questions.",
    },
    {
      question: "Which outline is current?",
      answer: "The exam content outline in effect since 3 November 2025.",
    },
    {
      question: "What experience do I need?",
      answer:
        "At least three years across at least two of the four domains, within the ten years before applying.",
    },
    {
      question: "Are CertRamp's CRISC questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CRISC Exam Guide 2026: Domains, Format and Study Plan",
    description:
      "ISACA CRISC guide: 150 questions, four domains with weights (current outline since November 2025), experience requirements, common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
