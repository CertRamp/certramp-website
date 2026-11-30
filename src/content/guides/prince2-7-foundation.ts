import type { ExamGuide } from "@/config/types";

/**
 * PRINCE2 7 Foundation exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const prince27FoundationGuide: ExamGuide = {
  slug: "prince2-7-foundation",
  summary:
    "The PRINCE2® Project Management Foundation (Version 7) exam tests your knowledge of the PRINCE2 method: its seven principles, seven practices, seven processes, roles and how the method is tailored. It has 60 multiple-choice questions in 60 minutes, closed book, and you pass with 60%. The exam is offered in 14 languages, and the certification is renewed every three years.",
  whoFor: [
    "Project managers and team members who work with PRINCE2",
    "Project office staff and coordinators",
    "Candidates preparing for the PRINCE2 Practitioner exam",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the Foundation exam actually tests",
      paragraphs: [
        "The exam covers the seven principles, the seven practices (business case, organizing, plans, quality, risk, issues and progress), the seven processes from starting up to closing a project, the key roles and responsibilities, people management and communication, and tailoring the method to the project. PeopleCert also lists sustainability and digital and data management among the learning areas.",
        "Foundation questions check knowledge and understanding of terms: what a role is responsible for, which process produces which outcome, what a management product is for and how the principles apply. There are no scenario-based Practitioner questions at this level.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 multiple-choice questions in 60 minutes. It is closed book, and you pass with 60%, which means 36 correct answers. It is offered in 14 languages, including English and German.",
        "There are no prerequisites. The certification is renewed every three years with 60 CPD points or by passing another exam from the same product suite.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Learn the 7-7-7 structure",
          body: "Be able to name the seven principles, practices and processes and explain the purpose of each.",
        },
        {
          title: "Know the roles",
          body: "Understand the project board (executive, senior user, senior supplier), project manager, team manager, project assurance, project support and change authority.",
        },
        {
          title: "Connect processes and products",
          body: "Learn which process produces which management products, such as the project brief, PID, highlight report or end stage report.",
        },
        {
          title: "Understand tolerances and exceptions",
          body: "Know the tolerance areas and who escalates to whom when tolerances are forecast to be exceeded.",
        },
        {
          title: "Practise with timed tests",
          body: "With one minute per question, practise until you consistently score well above 60%.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with 6th edition material instead of Version 7.",
        "Mixing up the executive (owns the business case) and the project manager.",
        "Confusing project assurance (independent of the project manager) with project support.",
        "Forgetting that the principles are mandatory while practices, processes and products are tailored.",
        "Rushing: 60 questions in 60 minutes leaves little time to reread.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the PRINCE2 7 Foundation exam have?",
      answer: "60 multiple-choice questions in 60 minutes.",
    },
    {
      question: "What is the pass mark?",
      answer: "60%, which means 36 correct answers.",
    },
    {
      question: "Is the exam open book?",
      answer: "No. The Foundation exam is closed book.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PeopleCert's published learning areas. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PRINCE2 7 Foundation Exam Guide 2026: Format & Study Plan",
    description:
      "PRINCE2 Foundation (Version 7) guide: 60 questions in 60 minutes, 60% to pass, principles, practices, processes, roles and a five-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
