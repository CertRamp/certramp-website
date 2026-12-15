import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AB-400 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, exam and certification pages, verified 2026-11-04).
 * Duration and question count are not published there, so none are given.
 */
export const ab400Guide: ExamGuide = {
  slug: "ab-400",
  summary:
    "Exam AB-400: Extending Microsoft Power Platform Solutions with Code and AI leads to Microsoft Certified: Power Platform Developer Associate. It replaced PL-400, which retired on 30 October 2026. The exam covers solution architecture and ALM, client scripting, PCF and code apps, plug-ins, platform APIs, Azure Functions, Copilot Studio workflows, Foundry agents and integrations. You pass with 700 or greater.",
  whoFor: [
    "Power Platform developers who extend apps with code",
    "Candidates who planned to take PL-400",
    "Developers adding AI agents and Azure services to Power Platform solutions",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide has four areas: Extend Microsoft Power Platform (35–40%); Extend the user experience (25–30%); Build Microsoft Power Platform solutions (15–20%); and Develop integrations (10–15%).",
        "The largest area covers Dataverse plug-ins, platform APIs, Azure Functions, Power Automate cloud flows and Copilot Studio workflows, and Microsoft Foundry agents built with code. The user experience area covers client scripting in model-driven apps, PCF code components and Power Apps code apps.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "You pass with 700 or greater. The exam is offered in English, and the updated AB-400 exam has been available since 16 October 2026. Microsoft does not publish the duration or question count on the pages we checked.",
        "There are no formal prerequisites. Microsoft expects development experience with Power Platform and with JavaScript, TypeScript, C#, Python, Power Fx, REST APIs, Azure, Microsoft Foundry and Copilot Studio. The certification is renewed with a free online assessment on Microsoft Learn.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Architecture and ALM", body: "Solutions, environments, managed versus unmanaged, and pipelines for deployment." },
        { title: "Client-side code", body: "JavaScript form scripting, PCF components and Power Apps code apps." },
        { title: "Server-side code", body: "Dataverse plug-ins, the Web API, and offloading work to Azure Functions." },
        { title: "Automation and AI", body: "Cloud flows, Copilot Studio workflows and Foundry agents that integrate with Power Platform." },
        { title: "Integrate", body: "Dataverse events, data synchronisation and custom connectors." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using old PL-400 material without the new code apps and Foundry agent topics.",
        "Putting long-running logic in synchronous plug-ins instead of Azure Functions or async processing.",
        "Skipping ALM: solution layering and deployment are part of the exam.",
        "Confusing client scripting with PCF components.",
        "Building custom connectors without understanding authentication options.",
      ],
    },
  ],
  faq: [
    { question: "Did AB-400 replace PL-400?", answer: "Yes. PL-400 retired on 30 October 2026, and AB-400 now leads to the Power Platform Developer Associate certification." },
    { question: "What score do I need to pass AB-400?", answer: "700 or greater." },
    { question: "Which area is the largest?", answer: "Extend Microsoft Power Platform, at 35–40%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AB-400 Exam Guide 2026: Power Platform Developer",
    description: "Microsoft AB-400 guide: four skill areas with weights, 700 to pass, replaces PL-400, and a five-step plan for plug-ins, PCF, APIs and agents.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
