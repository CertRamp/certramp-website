import type { ExamGuide } from "@/config/types";

/**
 * Claude Certified Architect: Foundations (CCAR-F) exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (Anthropic exam guide v1.0, effective July 2026, verified 2026-11-04).
 */
export const ccarFGuide: ExamGuide = {
  slug: "claude-certified-architect-ccar-f",
  summary:
    "Claude Certified Architect: Foundations (CCAR-F) is Anthropic's entry-level architect exam for building solutions with Claude: agentic architecture and orchestration, tool design and MCP, Claude Code configuration, prompt engineering with structured output, and context management. It has 60 items in 120 minutes across 4 scenarios, is closed book, and you pass with a scaled score of 720. It is open to staff of Claude Partner Network organisations.",
  whoFor: [
    "Solution architects and engineers building their first production Claude solutions",
    "Developers who use Claude Code and the Claude API at work",
    "Partner consultants preparing for the Professional exam (CCAR-P) later",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide (version 1.0, effective July 2026) has five domains: Agentic Architecture & Orchestration (27%); Claude Code Configuration & Workflows (20%); Prompt Engineering & Structured Output (20%); Tool Design & MCP Integration (18%); and Context Management & Reliability (15%).",
        "The exam is built around scenarios. Each sitting draws 4 scenarios at random from a bank of 6, and the items ask what you would design, configure or change in that situation: how to split work between agents, how to describe tools so Claude uses them well, how to get reliable structured output, and how to keep long tasks within the context window.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 items in 120 minutes and is closed book. Results are pass/fail with a scaled score of 100 to 1,000; you need 720. You also get the percentage correct per domain.",
        "There are no formal prerequisites, but the exam is open only to staff of Claude Partner Network organisations. The target candidate is a solution architect with typically six months or more of hands-on experience with Claude.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Build a small agent", body: "One task, a few tools, a clear stop condition. Then add a second agent and decide what each one owns." },
        { title: "Design tools carefully", body: "Clear names, descriptions and input schemas, and connect at least one MCP server." },
        { title: "Configure Claude Code for a team", body: "Project instructions, permissions, custom commands, hooks and subagents in a shared repository." },
        { title: "Make output reliable", body: "Prompts with examples and explicit formats, and structured output you validate in code." },
        { title: "Manage context", body: "Long tasks, summarising or trimming history, retrieval instead of pasting everything, and prompt caching." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Reaching for multi-agent designs when one well-prompted call or a simple workflow is enough.",
        "Writing vague tool descriptions and blaming the model when it picks the wrong tool.",
        "Trusting structured output without validating it.",
        "Ignoring context limits on long-running tasks.",
        "Studying only from memory of the docs: the exam is closed book and scenario-based, so practise decisions.",
      ],
    },
  ],
  faq: [
    { question: "How many questions does CCAR-F have?", answer: "60 items in 120 minutes, across 4 scenarios drawn from a bank of 6." },
    { question: "Is the CCAR-F exam open book?", answer: "No. It is closed book." },
    { question: "Who can take CCAR-F?", answer: "Staff of Claude Partner Network organisations. There are no formal prerequisites." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Anthropic's published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CCAR-F Exam Guide 2026: Claude Architect Foundations",
    description: "Claude Certified Architect: Foundations (CCAR-F) guide: five domains with weights, 60 items in 120 minutes, closed book, 720 to pass, study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
