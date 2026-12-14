import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-410 (Building Intelligent Applications) exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts; skills from the Microsoft Learn study guide (skills measured as of
 * 18 December 2026, checked 2026-12-14). Duration and languages are not stated here because they were not read.
 */
export const ab410Guide: ExamGuide = {
  slug: "ab-410",
  summary:
    "Exam AB-410: Building Intelligent Applications is for makers who build AI-powered solutions in Microsoft Power Platform: Dataverse data models, model-driven and canvas apps, cloud flows, business logic, and prompts and agents with Copilot. The largest skill area is building business application logic and automation (40–45%), and you pass with a score of 700 or greater.",
  whoFor: [
    "Power Platform makers and functional consultants who build apps and flows",
    "Low-code developers adding Copilot, prompts and agents to business apps",
    "Business analysts moving from requirements to working Power Platform solutions",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide has three skill areas: create a foundation for intelligent applications (25–30%), create intelligent applications (25–30%), and build business application logic and automation (40–45%). The skills listed are as of 18 December 2026.",
        "The foundation area covers solution design with AI-enabled tools (requirements, built-in agents, extensibility, environment types, ALM) and Dataverse data models: tables, columns, relationships, prompt columns, row summaries, views, forms and security. The apps area covers model-driven apps, including generative pages created with natural language, and canvas apps, including reusable components, error handling, testing with Monitor and creating a Copilot Studio agent from a canvas app. The largest area covers cloud flows, prompts and models in AI Hub, and business rules, business process flows and calculated, rollup and formula columns.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "You pass with a score of 700 or greater. Microsoft's study guide shows the skills measured as of 18 December 2026; its change log lists only minor changes and no changes to the percentages.",
        "The audience profile describes professionals who build AI-powered solutions in Power Platform with Copilot, agents, natural language prompts and low-code tools, working with Power Apps, Power Automate, Dataverse, Power Pages, Copilot Studio and AI Hub.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Start with Dataverse",
          body: "Build tables, columns and relationships, then forms, views and security roles for one business process.",
        },
        {
          title: "Build both app types",
          body: "A model-driven app on the data model and a canvas app with components, collections and error handling.",
        },
        {
          title: "Automate with cloud flows",
          body: "Triggers, connectors, approvals, conditions and loops, plus testing and troubleshooting failed runs.",
        },
        {
          title: "Add AI",
          body: "Create prompts in AI Hub, use them in apps and flows, and connect a Copilot Studio agent.",
        },
        {
          title: "Choose the right logic",
          body: "Practise when to use business rules, business process flows, formula columns or a flow.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Underestimating the largest area: logic and automation is 40–45% of the exam.",
        "Learning canvas apps only and skipping model-driven apps and Dataverse design.",
        "Using a cloud flow where a business rule or formula column would be simpler and run immediately.",
        "Ignoring ALM: environments and solutions are part of the foundation area.",
        "Treating AI features as an add-on instead of practising prompts, prompt columns and agents hands-on.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the passing score for AB-410?",
      answer: "700 or greater.",
    },
    {
      question: "Which skill area is the largest?",
      answer: "Build business application logic and automation, at 40–45% of the exam.",
    },
    {
      question: "Which products does AB-410 cover?",
      answer:
        "Power Apps (model-driven and canvas), Power Automate cloud flows, Dataverse, Power Pages, Copilot Studio agents, Copilot and AI Hub prompts.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-410 Exam Guide 2026: Building Intelligent Applications",
    description:
      "Microsoft AB-410 guide: three skill areas with weights, Dataverse, model-driven and canvas apps, cloud flows, AI Hub prompts and agents, 700 to pass.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
