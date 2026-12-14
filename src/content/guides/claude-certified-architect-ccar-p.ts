import type { ExamGuide } from "@/config/types";

/**
 * Claude Certified Architect: Professional (CCAR-P) exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (Anthropic exam guide v1.1, effective November 2026, and the
 * Partner Academy certification FAQ, checked 2026-12-14).
 * Domain weights are deliberately not stated: guide v1.1 lists 17/13/19/16/14/14/7%, while several
 * third-party sources report adjusted weights from 7 December 2026 that could not be confirmed in an
 * official document. Integration is the largest domain in both versions.
 */
export const ccarPGuide: ExamGuide = {
  slug: "claude-certified-architect-ccar-p",
  summary:
    "Claude Certified Architect: Professional (CCAR-P) is Anthropic's professional-level architect exam. It tests whether you can design, integrate, evaluate, govern and deliver production Claude systems end to end, across seven domains in which Integration carries the most weight. The exam has 63 multiple-choice and multiple-response items in 120 minutes, and you pass with a scaled score of 720 out of 1,000. It is open to staff of Claude Partner Network organisations.",
  whoFor: [
    "Solution architects and technical leads who own Claude solutions in production",
    "Senior engineers who design integrations, retrieval and agent systems with Claude",
    "Partner consultants who take Claude projects from discovery to operation",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide lists seven domains: Solution Design & Architecture; Claude Models, Prompting & Context Engineering; Integration; Evaluation, Testing & Optimization; Governance, Safety & Risk Management; Stakeholder Communication & Lifecycle Management; and Developer Productivity & Operational Enablement. Integration is the largest domain. Check the current exam guide for the exact weights before you book, because Anthropic notes that the guide can change without notice.",
        "Compared with the Foundations exam (CCAR-F), which centres on Claude Code, the Agent SDK, the API and MCP, the Professional exam is about judgement in a real project: choosing an architecture under cost, latency and compliance constraints, integrating securely, proving quality with evaluations, governing risk and working with stakeholders.",
      ],
    },
    {
      id: "domains-in-practice",
      heading: "The domains in practice",
      bullets: [
        "Solution design: turning a business problem into a Claude solution, choosing between a workflow, a single agent and a multi-agent design, and decomposing the work.",
        "Models, prompting and context: model selection trade-offs, system prompts and guardrails, context and token management, prompt caching and reusable prompts or Skills, and spotting tool bloat.",
        "Integration: authentication and security gaps, retrieval design (chunking, indexing, retrieval), choosing MCP, an API or CLI, or agent-to-agent communication, and observability at scale.",
        "Evaluation: metrics and evaluation datasets, A/B tests, diagnosing hallucinations or prompt failures, and optimising cost and latency.",
        "Governance: regulatory compliance, failure modes and human-in-the-loop validation.",
        "Stakeholders and lifecycle: discovery, communicating trade-offs, SLAs, documentation and lifecycle phases.",
        "Developer productivity: configuring Claude Code and other Claude tools for teams and debugging in operation.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 63 items in 120 minutes: multiple-choice and multiple-response questions, each stating how many answers to select. You pass with a scaled score of 720 on a 100 to 1,000 scale. Anthropic suggests planning about 135 minutes of total seat time.",
        "The exam costs $175 before partner discounts and is delivered by Pearson, online proctored through OnVUE or at a Pearson test center. It is open to staff of Claude Partner Network organisations who register with a company email address. There is no mandatory prerequisite, so you can take it without CCAR-F. The exam guide recommends three or more years in systems architecture or platform engineering and six or more months of hands-on production work with Claude or a comparable LLM system.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Build one system end to end",
          body: "Take a Claude solution from discovery to production, including retrieval, tools, evaluations and monitoring.",
        },
        {
          title: "Go deep on Integration",
          body: "Practise authentication, least-privilege tool access, retrieval design and protocol choices, the largest domain.",
        },
        {
          title: "Make evaluation a habit",
          body: "Define metrics, build evaluation sets, run A/B comparisons and diagnose failures before tuning prompts.",
        },
        {
          title: "Prepare the governance story",
          body: "Know where humans review output, how failures are contained and how compliance requirements shape the design.",
        },
        {
          title: "Practise scenario questions",
          body: "Most items describe a constrained situation. Read for cost, latency, risk and stakeholder signals before choosing.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Preparing like for CCAR-F and drilling Claude Code details instead of architecture judgement.",
        "Choosing a multi-agent design when a simple workflow meets the requirement more cheaply and reliably.",
        "Giving agents every tool and broad credentials instead of least privilege.",
        "Changing prompts without an evaluation set to show whether quality improved.",
        "Ignoring stakeholder and lifecycle questions because they seem non-technical.",
        "Studying old domain weights: check the current exam guide before your exam.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does CCAR-P have?",
      answer: "63 multiple-choice and multiple-response items in 120 minutes. The passing score is 720 on a scale of 100 to 1,000.",
    },
    {
      question: "Who can take the CCAR-P exam?",
      answer:
        "Staff of Claude Partner Network organisations who register with a partner email on a recognised company domain.",
    },
    {
      question: "Do I need CCAR-F first?",
      answer: "No. There is no mandatory prerequisite, although the exam guide recommends substantial architecture and production experience.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Anthropic's published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CCAR-P Exam Guide 2026: Claude Architect Professional",
    description:
      "Claude Certified Architect: Professional (CCAR-P) guide: seven domains, 63 items in 120 minutes, 720 to pass, eligibility and a five-step study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
