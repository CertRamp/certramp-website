import type { ExamGuide } from "@/config/types";

/**
 * ISTQB CTFL v4.0 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const istqbCtfl4Guide: ExamGuide = {
  slug: "istqb-ctfl-4",
  summary:
    "The ISTQB Certified Tester Foundation Level (CTFL) v4.0 exam is the global entry-level software testing certification. It has 40 multiple-choice questions worth one point each, 60 minutes (plus 25% in a non-native language), and you pass with 26 points (65%). The exam plan fixes the number of questions per chapter: Test Analysis and Design is the largest with 11 questions, followed by Managing the Test Activities (9) and Fundamentals of Testing (8).",
  whoFor: [
    "Testers, QA engineers and developers starting in software testing",
    "Business analysts and product owners who work with test teams",
    "Anyone preparing for advanced ISTQB certifications",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CTFL v4.0 actually tests",
      paragraphs: [
        "The syllabus v4.0.1 has six chapters with a fixed number of exam questions: Fundamentals of Testing (8), Testing Throughout the Software Development Lifecycle (6), Static Testing (4), Test Analysis and Design (11), Managing the Test Activities (9) and Test Tools (2).",
        "Questions check terminology and application: the seven testing principles, test levels and types, reviews, black-box techniques such as equivalence partitioning and boundary value analysis, risk-based testing, test planning, defect reports and the role of testing in agile teams.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 40 multiple-choice questions, one point each, in 60 minutes. Candidates taking the exam in a non-native language get 25% more time. You pass with 26 of 40 points (65%).",
        "The exam is offered by ISTQB member boards and exam providers in many languages. There are no formal prerequisites.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the syllabus v4.0.1",
          body: "Learn the keywords and learning objectives of each chapter.",
        },
        {
          title: "Practise test techniques",
          body: "Work through equivalence partitioning, boundary value analysis, decision tables and state transitions until they are routine.",
        },
        {
          title: "Learn the principles and terms",
          body: "Know the seven testing principles and the difference between error, defect and failure.",
        },
        {
          title: "Cover test management",
          body: "Study risk-based testing, test planning, estimation, monitoring and defect reports.",
        },
        {
          title: "Practise with timed exams",
          body: "Take several 40-question practice exams and book once you score well above 65%.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using material for the old 2018 syllabus.",
        "Mixing up error, defect and failure.",
        "Not practising boundary value analysis with two- and three-value variants.",
        "Confusing verification and validation, or static and dynamic testing.",
        "Skipping Chapter 5, which carries 9 questions.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CTFL exam have?",
      answer: "40 multiple-choice questions, one point each.",
    },
    {
      question: "How much time do I have?",
      answer:
        "60 minutes, plus 25% if the exam is not in your native language.",
    },
    { question: "What is the pass mark?", answer: "26 of 40 points (65%)." },
    {
      question: "Are CertRamp's CTFL questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published syllabus. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISTQB CTFL v4.0 Exam Guide 2026: Chapters, Format & Study Plan",
    description:
      "ISTQB CTFL v4.0 guide: 40 questions in 60 minutes, 26 points to pass, questions per chapter, test techniques and a five-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
