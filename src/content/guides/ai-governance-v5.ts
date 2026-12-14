import type { ExamGuide } from "@/config/types";

/**
 * ITIL AI Governance (Version 5) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (PeopleCert exam page, checked 2026-12-14). PeopleCert lists eight syllabus
 * modules but no weights on that page, so none are stated. Content about the ITIL AI capability and
 * improvement models stays at the level of the module titles.
 */
export const aiGovernanceV5Guide: ExamGuide = {
  slug: "ai-governance-v5",
  summary:
    "ITIL AI Governance (Version 5) from PeopleCert tests whether you understand how organisations govern AI: its opportunities and threats, AI in organisational contexts, good governance, ITIL's AI capability and governance improvement models, regulation and other frameworks. The exam has 40 multiple-choice questions in 90 minutes, is open book, and you pass with 70%.",
  whoFor: [
    "IT and service managers who introduce or oversee AI in their organisation",
    "Risk, compliance and governance professionals working on AI",
    "ITIL practitioners extending service management to AI",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "PeopleCert lists eight syllabus modules: ITIL, AI governance and AI fundamentals; AI opportunities and threats; AI in organizational contexts; good AI governance; the ITIL AI capability model; the ITIL AI governance improvement model; how regulation shapes AI governance; and AI governance and other frameworks. The exam page does not give weights per module.",
        "The thread through all eight is balance: getting value from AI while managing its risks, with clear accountability, appropriate controls, and governance that improves over time and fits regulation and other frameworks the organisation already uses.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 40 multiple-choice questions in 90 minutes and is open book. You pass with 70%, which means 28 correct answers. It is available in English.",
        "PeopleCert does not state a prerequisite for the first attempt. For a retake, training must come through an accredited partner or ITIL Official eLearning. Certifications are renewed every three years with 60 CPD points or by passing another exam from the same product suite.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Get the fundamentals straight",
          body: "What AI is, how it differs from conventional software, and why it needs its own governance.",
        },
        {
          title: "Weigh opportunities and threats",
          body: "Value, bias, privacy, security, reliability and accountability risks, with examples from your own organisation.",
        },
        {
          title: "Learn the ITIL models",
          body: "Work through the AI capability model and the governance improvement model in the official material.",
        },
        {
          title: "Map regulation and frameworks",
          body: "How regulation such as risk-based AI laws shapes governance, and how frameworks like NIST AI RMF or ISO/IEC 42001 fit alongside ITIL.",
        },
        {
          title: "Use the open book well",
          body: "With about two minutes per question, know where each module's key points are.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Treating AI governance as an IT topic only; it needs business, legal and risk owners.",
        "Focusing only on risks and forgetting that governance also enables value.",
        "Memorising regulation details instead of understanding how regulation shapes governance.",
        "Skipping the ITIL-specific models, which only the official material covers in depth.",
        "Relying on the open book and running out of time.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the ITIL AI Governance exam have?",
      answer: "40 multiple-choice questions in 90 minutes. The exam is open book.",
    },
    {
      question: "What is the pass mark?",
      answer: "70%, which is 28 out of 40.",
    },
    {
      question: "How long is the certification valid?",
      answer: "Three years. You renew with 60 CPD points or by passing another exam from the same product suite.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PeopleCert's published syllabus modules. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ITIL AI Governance (V5) Exam Guide 2026",
    description:
      "ITIL AI Governance (Version 5) guide: eight syllabus modules, 40 questions in 90 minutes, open book, 70% to pass, and a five-step study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
