import type { ExamGuide } from "@/config/types";

/**
 * PMI PMP exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const pmpGuide: ExamGuide = {
  slug: "pmp",
  summary:
    "The PMI Project Management Professional (PMP) exam follows the Examination Content Outline for the July 2026 exam update. It has 180 questions, of which 170 are scored, in 240 minutes with two 10-minute breaks. The three domains are People (33%), Process (41%) and Business Environment (26%). To apply you need 35 hours of project management education and, depending on your education, several years of experience leading projects.",
  whoFor: [
    "Project managers with several years of experience leading projects",
    "CAPM holders ready for the senior PMI certification",
    "Team leads and consultants who manage predictive, agile or hybrid projects",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the PMP exam actually tests",
      paragraphs: [
        "The July 2026 Examination Content Outline has three domains: People (33%), Process (41%) and Business Environment (26%). People covers leading teams, engaging stakeholders and managing conflict. Process covers planning, delivering and controlling work across predictive, agile and hybrid approaches. Business Environment covers strategy, value, compliance and organizational change.",
        "Most questions are situational: a project manager faces a problem, and you choose what they should do next or first. The best answer usually reflects servant leadership, collaboration, early action on risks and following the agreed approach, rather than escalating immediately or acting alone.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 180 questions in 240 minutes, with two 10-minute breaks. 170 questions are scored and 10 are unscored pretest questions. Item types include multiple choice, multiple response, case or scenario and graphic-based items; computer-based tests also use matching, point-and-click and pull-down list items.",
        "You can test at a center or online with a proctor (Mainland China uses paper-based testing). Eligibility requires 35 hours of project management education, waived for active CAPM holders, plus experience leading projects within the last 10 years, from 36 to 60 months depending on your education.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the 2026 content outline",
          body: "Go through every task in the July 2026 ECO and plan by the weights; Process carries 41%.",
        },
        {
          title: "Learn the mindset",
          body: "Practise choosing answers that analyze the situation, collaborate with the team and stakeholders, and address root causes.",
        },
        {
          title: "Cover predictive, agile and hybrid",
          body: "Know when each approach fits and the key artifacts and roles of each.",
        },
        {
          title: "Practise the business environment",
          body: "Study value delivery, benefits, compliance and organizational change, which make up about a quarter of the exam.",
        },
        {
          title: "Simulate the full exam",
          body: "Take full 180-question practice exams with breaks to build stamina.",
        },
        {
          title: "Book with a margin",
          body: "Book once you pass several full simulations comfortably.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Escalating to the sponsor before the project manager has analyzed and tried to solve the problem.",
        "Studying only predictive project management; agile and hybrid run through the whole exam.",
        "Memorizing process names instead of practising situational judgement.",
        "Underestimating stamina: four hours require practice with full-length exams.",
        "Using material for the old content outline without checking the July 2026 update.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the PMP exam have?",
      answer:
        "180 questions in 240 minutes, with two 10-minute breaks. 170 are scored.",
    },
    {
      question: "What are the domains and weights?",
      answer:
        "People 33%, Process 41% and Business Environment 26%, according to the July 2026 content outline.",
    },
    {
      question: "What do I need to apply?",
      answer:
        "35 hours of project management education (waived for active CAPM holders) and 36 to 60 months of experience leading projects within the last 10 years, depending on your education.",
    },
    {
      question: "Are CertRamp's PMP questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PMI's published content outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PMP Exam Guide 2026: July 2026 Outline, Format & Study Plan",
    description:
      "PMP guide for the July 2026 exam update: 180 questions in 240 minutes, People, Process and Business Environment with weights, eligibility and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
