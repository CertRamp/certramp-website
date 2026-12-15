import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-731 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, skills as of 22 July 2026, verified 2026-11-04).
 */
export const ab731Guide: ExamGuide = {
  slug: "ab-731",
  summary:
    "Exam AB-731: AI Transformation Leader is Microsoft's certification for business decision-makers who lead AI adoption. It tests the business value of generative AI, the capabilities of Microsoft 365 Copilot, Microsoft Copilot and Foundry Tools, and how to plan responsible adoption. No coding is required. The exam takes 45 minutes and you pass with 700 or greater.",
  whoFor: [
    "Business leaders and managers who decide on AI investments",
    "Change and adoption managers rolling out Copilot",
    "Consultants advising on AI strategy with Microsoft tools",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide (skills measured as of 22 July 2026) has three areas: Identify the business value of generative AI solutions (35–40%); Identify benefits, capabilities, and opportunities for Microsoft's AI apps and services (35–40%); and Identify an implementation and adoption strategy for Microsoft's AI apps and services (20–25%).",
        "Questions are about decisions, not code: what generative AI can and cannot do, when Microsoft 365 Copilot fits versus a custom solution with Foundry Tools, how responsible AI principles shape a strategy, and how to plan adoption across an organisation.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 45 minutes, is proctored, may include interactive components and you pass with 700 or greater. It is offered in 13 languages, including English, German, French, Spanish, Japanese and Arabic (Saudi Arabia).",
        "There are no formal prerequisites. Microsoft expects experience leading adoption or change and familiarity with Microsoft 365 services, Microsoft Foundry and general AI capabilities.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Learn the concepts", body: "Large language models, prompts, grounding, hallucinations, and what generative AI is good at." },
        { title: "Frame business value", body: "Use cases, productivity gains, costs and how to measure return on investment." },
        { title: "Know the Microsoft portfolio", body: "Microsoft 365 Copilot, Microsoft Copilot, agents and Foundry Tools, and when to use which." },
        { title: "Apply responsible AI", body: "Fairness, reliability, privacy, transparency and accountability in a real rollout." },
        { title: "Plan adoption", body: "Sponsors, champions, training, pilots and how to scale across the organisation." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Going too technical; the exam is about business decisions.",
        "Mixing up Microsoft 365 Copilot and Microsoft Copilot.",
        "Treating responsible AI as a checklist instead of part of the strategy.",
        "Planning a rollout without measuring value.",
        "Running out of time: 45 minutes is short.",
      ],
    },
  ],
  faq: [
    { question: "How long is the AB-731 exam?", answer: "45 minutes." },
    { question: "What score do I need to pass AB-731?", answer: "700 or greater." },
    { question: "Do I need to code for AB-731?", answer: "No. The exam is aimed at business decision-makers and requires no coding." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-731 Exam Guide 2026: AI Transformation Leader",
    description: "Microsoft AB-731 guide: three skill areas with weights, 45 minutes, 700 to pass, no coding, and a five-step plan for leading AI adoption.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
