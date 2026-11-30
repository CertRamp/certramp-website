import type { ExamGuide } from "@/config/types";

/**
 * TOGAF Enterprise Architecture Part 1 (OGEA-101) exam guide. Exam facts come from the
 * verified `exam` record in src/config/certifications.ts. This file holds CertRamp's
 * preparation advice. TOGAF is a registered trademark of The Open Group, used here only
 * to name the certification.
 */
export const togafOgea101Guide: ExamGuide = {
  slug: "togaf-10-foundation-ogea-101",
  summary:
    "OGEA-101, the TOGAF Enterprise Architecture Part 1 exam, tests the concepts and terminology of the TOGAF Standard, 10th Edition. It has 40 multiple-choice questions in 60 minutes, closed book, and you pass with 60% (24 of 40). Almost half of the questions come from two areas: the ADM (14 questions) and core concepts (8 questions). There are no prerequisites.",
  whoFor: [
    "Architects, analysts and IT managers who need a shared enterprise architecture vocabulary",
    "Candidates preparing for the Part 2 (OGEA-102) Practitioner exam",
    "Project and programme managers who work with architecture teams",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What OGEA-101 actually tests",
      paragraphs: [
        "The Open Group publishes an exam plan with a fixed number of questions per topic: Concepts (8), Introduction to the ADM (14), Introduction to the ADM Techniques (6), Introduction to Applying the ADM (4), Introduction to Architecture Governance (3) and Architecture Content (5).",
        "Part 1 checks knowledge and understanding, not application to a case. Expect questions on the purpose and outputs of each ADM phase, the meaning of terms such as building block, deliverable, artifact, stakeholder, view and viewpoint, the Enterprise Continuum and Architecture Repository, techniques such as gap analysis and stakeholder management, and the role of the Architecture Board and architecture contracts.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 40 multiple-choice questions and lasts 60 minutes. It is supervised and closed book, and the pass mark is 60%, which means 24 correct answers. Additional time may be provided for candidates who are not native English speakers.",
        "You can take the exam at an authorized examination provider's test center or online with OnVUE proctoring. It is offered in English. There are no prerequisites, so you can sit Part 1 without prior training, although many candidates take an accredited course.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Learn the ADM cycle by heart",
          body: "Know the Preliminary Phase, Phases A to H and Requirements Management, with the purpose, main inputs and main outputs of each. This is the single biggest part of the exam.",
        },
        {
          title: "Build a glossary of core terms",
          body: "Write your own one-line definitions for building block, deliverable, artifact, architecture principle, stakeholder, concern, view, viewpoint and capability. Many questions turn on the exact meaning.",
        },
        {
          title: "Understand the content framework",
          body: "Learn how catalogs, matrices and diagrams relate to deliverables and building blocks, and how the Enterprise Continuum and Architecture Repository classify and store architecture assets.",
        },
        {
          title: "Cover the techniques and governance",
          body: "Study gap analysis, business scenarios, stakeholder management, architecture principles, the Architecture Board, compliance reviews and architecture contracts.",
        },
        {
          title: "Practise with timed tests",
          body: "With 90 seconds per question there is time to read carefully. Practise until you consistently score well above 60%.",
        },
        {
          title: "Book with a buffer",
          body: "Book once you reach 75% or more in several practice tests. Closed-book recall is harder under exam pressure.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Mixing up the order of the ADM phases or the outputs of Phases E, F and G.",
        "Confusing deliverables (formally reviewed and signed off) with artifacts (catalogs, matrices and diagrams) and building blocks.",
        "Treating the ADM as a strict waterfall. The standard describes it as iterative and adaptable.",
        "Ignoring the small topics. Governance and applying the ADM have only a few questions, but each one counts.",
        "Studying with material for the 9.2 edition. The exam is based on the TOGAF Standard, 10th Edition.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does OGEA-101 have?",
      answer: "40 multiple-choice questions in 60 minutes.",
    },
    {
      question: "What is the pass mark?",
      answer: "60%, which means 24 of 40 questions correct.",
    },
    {
      question: "Is the exam open book?",
      answer: "No. Part 1 is supervised and closed book.",
    },
    {
      question: "Are there prerequisites for Part 1?",
      answer: "No. You can take OGEA-101 without prior certification or training.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against The Open Group's published exam plan. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "TOGAF OGEA-101 Exam Guide 2026: Topics, Format & Study Plan",
    description:
      "TOGAF Enterprise Architecture Part 1 (OGEA-101) guide: 40 questions in 60 minutes, 60% to pass, the exam plan by topic, common mistakes and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
