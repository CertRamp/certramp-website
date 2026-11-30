import type { ExamGuide } from "@/config/types";

/**
 * ISACA COBIT 7 Foundation exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const cobit7FoundationGuide: ExamGuide = {
  slug: "cobit-7-foundation",
  summary:
    "The ISACA COBIT 7 Foundation Certificate tests your understanding of the COBIT 7 framework for governance of enterprise information and technology. The exam has 75 multiple-choice questions in 2 hours, taken online with remote proctoring, and the pass mark is 65%. The largest areas are the governance system and its components (31%) and the governance and management objectives (25%). There are no prerequisites.",
  whoFor: [
    "IT governance, risk and audit professionals",
    "IT managers and consultants who design or improve governance systems",
    "COBIT 2019 Foundation holders moving to COBIT 7",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the COBIT 7 Foundation exam tests",
      paragraphs: [
        "ISACA lists eight areas with weights: Framework Introduction (10%), Principles (8%), Governance System and Components (31%), Governance and Management Objectives (25%), Performance Management (10%), Designing a Tailored Governance System (5%), Business Case (1%) and Implementation (8%). More than half of the exam comes from the governance system and the objectives.",
        "Expect questions about concepts and terminology: the difference between governance and management, how components work together to form a governance system, what the governance and management objectives are for, how performance is measured, how a governance system is tailored to an enterprise and how implementation is approached.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 75 multiple-choice questions and lasts 2 hours. It is taken online with remote proctoring. You pass with 65%, which means about 49 correct answers.",
        "There are no prerequisites. COBIT 7 Foundation became available on 19 November 2026, so check that your study material covers COBIT 7 and not only COBIT 2019.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Plan by the weights",
          body: "Spend most of your time on the governance system and components and the governance and management objectives, which together make up 56%.",
        },
        {
          title: "Learn the vocabulary precisely",
          body: "Write short definitions for governance, management, governance system, component, objective, stakeholder and performance management.",
        },
        {
          title: "Understand how the parts connect",
          body: "Practise explaining how stakeholder needs lead to objectives, how components support the objectives and how performance is measured.",
        },
        {
          title: "Cover the small areas too",
          body: "Principles, performance management, tailoring, business case and implementation add up to about a third of the exam.",
        },
        {
          title: "Practise with timed tests",
          body: "With about 1.6 minutes per question there is time to read carefully. Book when you score well above 65%.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using only COBIT 2019 material without checking what changed in COBIT 7.",
        "Mixing up governance (evaluate, direct, monitor) and management (plan, build, run, monitor).",
        "Thinking of COBIT as a list of processes only. Processes are one component among several.",
        "Ignoring tailoring. A governance system should fit the enterprise, not be copied one to one.",
        "Skipping the small areas, which together still decide whether you reach 65%.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the COBIT 7 Foundation exam have?",
      answer: "75 multiple-choice questions in 2 hours.",
    },
    { question: "What is the pass mark?", answer: "65%." },
    {
      question: "How is the exam taken?",
      answer: "Online with remote proctoring.",
    },
    {
      question: "Are CertRamp's COBIT 7 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against ISACA's published exam areas. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "COBIT 7 Foundation Exam Guide 2026: Areas, Format & Study Plan",
    description:
      "ISACA COBIT 7 Foundation guide: 75 questions in 2 hours, 65% to pass, all eight exam areas with weights, common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
