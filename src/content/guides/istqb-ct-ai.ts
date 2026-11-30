import type { ExamGuide } from "@/config/types";

/**
 * ISTQB CT-AI v2.0 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const istqbCtAiGuide: ExamGuide = {
  slug: "istqb-ct-ai",
  summary:
    "ISTQB Certified Tester AI Testing (CT-AI) v2.0 tests how to test AI-based systems, from quality characteristics and machine learning to testing generative AI, input data and models. The exam has 40 multiple-choice questions in 60 minutes (plus 25% in a non-native language), and you pass with 29 of 44 points (65%). The CTFL certificate is a prerequisite. Syllabus v2.0 was released on 17 April 2026.",
  whoFor: [
    "Testers with CTFL who test AI and machine learning systems",
    "QA leads in teams that use generative AI",
    "Data scientists and ML engineers who want structured testing skills",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CT-AI v2.0 actually tests",
      paragraphs: [
        "The syllabus has seven chapters: Introduction to Artificial Intelligence; Quality Characteristics for AI-Based Systems; Machine Learning; Testing AI-Based Systems; Input Data Testing for Machine Learning Systems; Model Testing for Machine Learning Systems; and Machine Learning Development Testing. ISTQB publishes no per-chapter exam weights; the minimum training time is highest for the machine learning chapter.",
        "Version 2.0 adds generative AI, pre-trained models, fine-tuning and retrieval-augmented generation, testing of generative AI and red teaming. Expect calculations of accuracy, precision, recall and F1 score from a confusion matrix, and questions on choosing test techniques such as metamorphic, back-to-back, adversarial and drift testing.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 40 multiple-choice questions in 60 minutes. Some questions are worth more than one point, for 44 points in total; you pass with 29 points (65%). Candidates taking the exam in a non-native language get 25% more time.",
        "The ISTQB Certified Tester Foundation Level (CTFL) certificate is required. Version 1.0 is being retired: English exams until 21 April 2027 and other languages until 21 October 2027.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the v2.0 syllabus",
          body: "Work through the learning objectives of all seven chapters.",
        },
        {
          title: "Master the ML basics",
          body: "Know the types of machine learning, the ML workflow and the role of training, validation and test data.",
        },
        {
          title: "Practise the metrics",
          body: "Calculate accuracy, precision, recall and F1 score from several confusion matrices.",
        },
        {
          title: "Learn the test techniques",
          body: "Know when to use metamorphic, back-to-back, A/B, adversarial and drift testing, and red teaming.",
        },
        {
          title: "Practise with timed exams",
          body: "Book once you score well above 65% in several practice exams.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with version 1.0 material only.",
        "Mixing up precision and recall.",
        "Using test data to tune a model instead of validation data.",
        "Confusing metamorphic testing with back-to-back testing.",
        "Underestimating the test oracle problem for AI systems.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does CT-AI have?",
      answer:
        "40 multiple-choice questions in 60 minutes, with 44 points in total.",
    },
    { question: "What is the pass mark?", answer: "29 of 44 points (65%)." },
    {
      question: "Is CTFL required?",
      answer:
        "Yes. The ISTQB Certified Tester Foundation Level certificate is a prerequisite.",
    },
    {
      question: "Are CertRamp's CT-AI questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the v2.0 syllabus. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISTQB CT-AI v2.0 Exam Guide 2026: Syllabus, Format & Study Plan",
    description:
      "ISTQB CT-AI v2.0 guide: 40 questions in 60 minutes, 65% to pass, all seven chapters, ML metrics, test techniques and generative AI testing.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
