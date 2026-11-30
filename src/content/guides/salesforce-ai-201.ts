import type { ExamGuide } from "@/config/types";

/**
 * Salesforce Agentforce Specialist (AI-201) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const salesforceAi201Guide: ExamGuide = {
  slug: "salesforce-ai-201",
  summary:
    "The Salesforce Certified Agentforce Specialist exam (AI-201) tests how you build, ground, test and govern AI agents on the Salesforce platform. It has 60 scored multiple-choice questions plus up to 5 unscored ones in 105 minutes, and the passing score is 72%. AI Agents is the largest area at 35%, followed by Prompt Engineering and Data 360 Fundamentals at 20% each.",
  whoFor: [
    "Salesforce administrators and developers who build AI agents",
    "Consultants implementing Agentforce for customers",
    "Holders of other Salesforce credentials who add AI skills",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AI-201 actually tests",
      paragraphs: [
        "The exam guide lists six areas: AI Agents (35%), Prompt Engineering (20%), Data 360 Fundamentals (20%), Testing, Deployment, and Maintenance (10%), Governance and Observability (10%) and Multi-Agent Orchestration (5%).",
        "Expect scenario questions about configuring agents with topics, instructions and actions, writing and grounding prompt templates, using data to ground answers, testing agents before deployment, applying trust and security controls and monitoring agent behavior. Many questions ask for the most appropriate configuration rather than a definition.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 multiple-choice questions plus up to 5 unscored questions, and you get 105 minutes. The passing score is 72%. You can take it online with a proctor or at a test center, in English, Japanese, French or Spanish.",
        "There are no prerequisites. Trailhead modules and hands-on practice in a Developer Edition or trial org are the best preparation.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the official exam guide",
          body: "Use the exam outline on Trailhead Academy as your checklist and plan by the weights.",
        },
        {
          title: "Build an agent end to end",
          body: "In a practice org, create an agent with topics, instructions and actions, connect it to data and test it.",
        },
        {
          title: "Practise prompt templates",
          body: "Create and ground prompt templates with record data and retrieved knowledge, and compare results.",
        },
        {
          title: "Learn testing and governance",
          body: "Practise batch testing of agents, deployment steps, trust controls and monitoring.",
        },
        {
          title: "Take timed practice exams",
          body: "Book once you pass consistently with a margin above 72%.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Preparing with material for the earlier Agentforce Specialist exam without checking the AI-201 outline.",
        "Writing vague agent instructions and topics, which leads to wrong routing.",
        "Ignoring data grounding. A fifth of the exam covers data fundamentals.",
        "Deploying without structured testing.",
        "Forgetting governance: permissions, data masking and monitoring apply to agents too.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does AI-201 have?",
      answer:
        "60 scored multiple-choice questions plus up to 5 unscored questions, in 105 minutes.",
    },
    { question: "What is the passing score?", answer: "72%." },
    {
      question: "Which area carries the most weight?",
      answer: "AI Agents with 35%.",
    },
    {
      question: "Are CertRamp's AI-201 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Agentforce Specialist AI-201 Exam Guide 2026: Areas & Study Plan",
    description:
      "Salesforce Agentforce Specialist (AI-201) guide: 60 questions in 105 minutes, 72% to pass, six exam areas with weights, common mistakes and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
