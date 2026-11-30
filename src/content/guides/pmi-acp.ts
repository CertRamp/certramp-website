import type { ExamGuide } from "@/config/types";

/**
 * PMI-ACP exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const pmiAcpGuide: ExamGuide = {
  slug: "pmi-acp",
  summary:
    "The PMI Agile Certified Practitioner (PMI-ACP) certifies agile knowledge across approaches such as Scrum, Kanban and Lean. The exam has 120 questions (100 scored, 20 unscored) in 3 hours, with one 10-minute break. The Examination Content Outline (November 2024, revised March 2026) has four domains: Mindset (28%), Leadership (25%), Product (19%) and Delivery (28%).",
  whoFor: [
    "Scrum Masters, agile coaches and agile project managers",
    "Project managers moving into agile and hybrid delivery",
    "Team leads who want a vendor-neutral agile certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What PMI-ACP actually tests",
      paragraphs: [
        "The content outline has four domains: Mindset (28%), such as experimenting early, transparency and psychological safety; Leadership (25%), such as empowering teams and facilitating conflict management; Product (19%), such as refining the backlog and managing value delivery; and Delivery (28%), such as early feedback, agile metrics, impediments, waste and continuous improvement.",
        "Questions are scenario-based. The best answer usually reflects agile values: collaboration, servant leadership, transparency, frequent feedback and delivering value early.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 120 questions, of which 100 are scored and 20 are unscored pretest questions. You have 3 hours with one 10-minute break after question 60. Question types include multiple choice, multiple response, drag-and-drop style items and exhibits.",
        "To apply you need a secondary diploma, 21 hours of agile training and agile experience, for example two years within the past five years, or an active PMP.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the content outline",
          body: "Use the four domains and their tasks as your checklist.",
        },
        {
          title: "Learn several approaches",
          body: "Cover Scrum, Kanban, Lean, XP and hybrid ideas, not just one framework.",
        },
        {
          title: "Practise servant leadership scenarios",
          body: "Choose answers that empower the team rather than command it.",
        },
        {
          title: "Know agile metrics",
          body: "Understand velocity, cycle time, lead time, burn charts and cumulative flow.",
        },
        {
          title: "Take timed practice exams",
          body: "Train for 120 questions in 3 hours.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering like a traditional project manager who decides alone.",
        "Treating velocity as a performance target for comparing teams.",
        "Studying only Scrum.",
        "Ignoring the Mindset domain, which is one of the two largest.",
        "Using material for the pre-2024 outline.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on PMI-ACP?",
      answer: "120 questions (100 scored, 20 unscored) in 3 hours.",
    },
    {
      question: "Is there a break?",
      answer: "Yes, one 10-minute break after question 60.",
    },
    {
      question: "Which outline is current?",
      answer:
        "The Examination Content Outline from November 2024, revised March 2026.",
    },
    {
      question: "Are CertRamp's PMI-ACP questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PMI-ACP Exam Guide 2026: Domains, Format and Study Plan",
    description:
      "PMI-ACP guide: 120 questions in 3 hours, four domains with weights (Mindset, Leadership, Product, Delivery), eligibility and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
