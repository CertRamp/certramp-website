import type { ExamGuide } from "@/config/types";

/**
 * ISTQB CTAL-TM v3.0 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (istqb.org certification page, syllabus v3.0, Exam Structures and Rules v1.2,
 * verified 2026-11-04). Chapter exam weights are not published on those pages, so none are given.
 */
export const istqbCtalTmGuide: ExamGuide = {
  slug: "istqb-ctal-tm",
  summary:
    "The ISTQB Certified Tester Advanced Level Test Management (CTAL-TM) v3.0 exam tests how you manage testing: the test process and its context, risk-based testing, test strategy, improvement and tools, then metrics, estimation and defect management, and finally the test team and stakeholders. The exam has 50 multiple-choice questions in 120 minutes and you pass with 58 of 88 points. You need the ISTQB Foundation Level first.",
  whoFor: [
    "Test managers and test leads",
    "Experienced testers moving into a management role",
    "Project and quality managers responsible for testing",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The v3.0 syllabus (released 3 May 2024) has three chapters: Managing the Test Activities (test process, context of testing, risk-based testing, project test strategy, improving the test process, test tools); Managing the Product (test metrics, test estimation, defect management); and Managing the Team (the test team and stakeholder relationships).",
        "The first chapter has by far the most training time in the syllabus, so expect it to dominate. Questions are scenario-based and often carry more than one point, which is why the exam has 50 questions but 88 points.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "50 multiple-choice questions in 120 minutes, with 25% extra time if you take the exam in a language that is not your native language. The pass mark is 58 of 88 points.",
        "The exam is run by ISTQB Member Boards and accredited exam providers. You need the ISTQB Certified Tester Foundation Level (v4.0 or earlier) and sufficient practical experience as defined by your board or provider. The certificate is valid for life, and ISTQB provides two official sample exams.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Read the syllabus learning objectives", body: "Note the K-level of each objective; higher levels mean applying and analysing, not recalling." },
        { title: "Master risk-based testing", body: "Identify, assess and mitigate product risks, and let risk drive test priority and depth." },
        { title: "Strategy and improvement", body: "Build a project test strategy and know how to improve the test process." },
        { title: "Metrics, estimates and defects", body: "Choose meaningful metrics, estimate with several techniques and run a defect workflow." },
        { title: "Take both sample exams", body: "Time yourself and review why each wrong option is wrong." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying the old v2012 material instead of v3.0.",
        "Treating questions as equal; some carry more points.",
        "Memorising definitions instead of practising scenario judgement.",
        "Skipping the team and stakeholder chapter because it is short.",
        "Running out of time on long scenario questions.",
      ],
    },
  ],
  faq: [
    { question: "How many questions are on CTAL-TM v3.0?", answer: "50 multiple-choice questions worth 88 points in 120 minutes." },
    { question: "What is the pass mark?", answer: "58 of 88 points." },
    { question: "Do I need the Foundation Level first?", answer: "Yes. ISTQB Certified Tester Foundation Level and practical experience are required." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against the ISTQB syllabus. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISTQB CTAL-TM v3.0 Exam Guide 2026: Test Management",
    description: "ISTQB Advanced Test Management v3.0 guide: three chapters, 50 questions and 88 points in 120 minutes, 58 to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
