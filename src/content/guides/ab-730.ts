import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-730 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const ab730Guide: ExamGuide = {
  slug: "ab-730",
  summary:
    "Microsoft AB-730 (AI Business Professional) tests how business users work productively and responsibly with Microsoft 365 Copilot and agents. It lasts 45 minutes and you need a score of 700. The skills measured (as of 20 October 2026) cover generative AI fundamentals (25–30%), managing prompts and chats (20–25%), managing business content and collaboration with Copilot (20–25%) and driving business outcomes with agents (20–25%).",
  whoFor: [
    "Business professionals who use Microsoft 365 Copilot every day",
    "Team leads who want to introduce Copilot and agents in their department",
    "Anyone who wants a recognized certificate in using AI at work",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AB-730 actually tests",
      paragraphs: [
        "The skills outline has four areas: Understand generative AI fundamentals (25–30%); Manage prompts and chats by using Microsoft 365 Copilot (20–25%); Manage business content and collaboration by using Microsoft 365 Copilot (20–25%); and Drive business outcomes by using agents (20–25%).",
        "Questions focus on practical use: writing effective prompts, grounding Copilot in work content, checking AI output, protecting sensitive information, creating and sharing content with Copilot and using agents for business tasks.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 45 minutes, and you need a score of 700 or greater.",
        "There are no formal prerequisites. Microsoft expects experience with Microsoft 365 Copilot and prebuilt agents in everyday work.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the skills outline",
          body: "Use the skills measured as of 20 October 2026 as your checklist.",
        },
        {
          title: "Learn the AI basics",
          body: "Understand what generative AI can and cannot do, including hallucinations and responsible AI.",
        },
        {
          title: "Practise prompting",
          body: "Write prompts with a clear goal, context, sources and expected format, and refine them in follow-up turns.",
        },
        {
          title: "Use Copilot across apps",
          body: "Practise drafting, summarizing and analyzing content in Word, Excel, PowerPoint, Outlook and Teams.",
        },
        {
          title: "Try agents",
          body: "Use prebuilt agents for business tasks and understand when an agent fits better than a chat.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Trusting AI output without checking it.",
        "Writing vague prompts without context or expected format.",
        "Sharing confidential information carelessly in prompts or outputs.",
        "Ignoring the agents area, which carries up to a quarter of the exam.",
        "Running out of time in the short exam.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is AB-730?",
      answer: "45 minutes. You need a score of 700 or greater.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 20 October 2026.",
    },
    {
      question: "Do I need technical knowledge?",
      answer:
        "No formal prerequisites. The exam targets business users with practical Copilot experience.",
    },
    {
      question: "Are CertRamp's AB-730 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-730 Exam Guide 2026: Microsoft AI Business Professional",
    description:
      "Microsoft AB-730 guide: 45 minutes, 700 to pass, four skill areas with weights, generative AI, prompting, Copilot and agents, plus a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
