import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AB-731 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: AB-731 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-731" };

export const ab731Questions: PracticeQuestionSet = {
  slug: "ab-731",
  intro:
    "12 original AB-731 (AI Transformation Leader) practice questions across the three skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AB-731 Practice Questions (2026): AI Transformation Leader",
    description: "12 free, original AB-731 practice questions on generative AI value, Microsoft 365 Copilot, Foundry Tools, responsible AI and adoption.",
  },
  questions: [
    {
      id: "ab731-01", domain: "d1", objective: "Foundational concepts of generative AI", difficulty: "foundation",
      question: "A generative AI assistant gives a confident answer that is factually wrong. What is this called?",
      options: [
        { id: "A", text: "A hallucination", rationale: "Correct. Plausible but incorrect output." },
        { id: "B", text: "Fine-tuning", rationale: "A training technique." },
        { id: "C", text: "Grounding", rationale: "A way to reduce such errors." },
        { id: "D", text: "Tokenisation", rationale: "How text is split for the model." },
      ],
      answer: "A", explanation: "Grounding in trusted data and human review reduce the risk.", reference: REF,
    },
    {
      id: "ab731-02", domain: "d1", objective: "Foundational concepts of generative AI", difficulty: "intermediate",
      question: "How can an AI assistant answer questions about a company's own policies accurately?",
      options: [
        { id: "A", text: "Ground its answers in the company's documents through retrieval", rationale: "Correct. The model uses relevant internal content as context." },
        { id: "B", text: "Ask it to be more confident", rationale: "Does not add knowledge." },
        { id: "C", text: "Use a bigger font", rationale: "Not related." },
        { id: "D", text: "Turn off access controls", rationale: "Creates risk." },
      ],
      answer: "A", explanation: "Access permissions must still apply to the retrieved content.", reference: REF,
    },
    {
      id: "ab731-03", domain: "d1", objective: "Benefits of generative AI solutions", difficulty: "intermediate",
      question: "Which use case is generally a strong first candidate for generative AI?",
      options: [
        { id: "A", text: "Drafting and summarising documents and meeting notes with human review", rationale: "Correct. High volume, clear value, low risk with review." },
        { id: "B", text: "Fully automated legal decisions with no oversight", rationale: "High risk." },
        { id: "C", text: "Replacing all financial controls", rationale: "High risk." },
        { id: "D", text: "Tasks with no data and no clear goal", rationale: "Low value." },
      ],
      answer: "A", explanation: "Start with value, feasibility and manageable risk.", reference: REF,
    },
    {
      id: "ab731-04", domain: "d1", objective: "Business value", difficulty: "intermediate",
      question: "How should a leader show whether an AI pilot created value?",
      options: [
        { id: "A", text: "Define metrics such as time saved or quality before the pilot, then measure against a baseline", rationale: "Correct. Value must be measured, not assumed." },
        { id: "B", text: "Count how many licences were bought", rationale: "Cost, not value." },
        { id: "C", text: "Ask only the vendor", rationale: "Not independent." },
        { id: "D", text: "Skip measurement to save time", rationale: "No evidence for scaling." },
      ],
      answer: "A", explanation: "Combine usage data with business outcomes.", reference: REF,
    },
    {
      id: "ab731-05", domain: "d2", objective: "Microsoft 365 Copilot", difficulty: "foundation",
      question: "What does Microsoft 365 Copilot use to tailor answers to a user's work?",
      options: [
        { id: "A", text: "The user's work data in Microsoft 365, such as emails, files and meetings, within their permissions", rationale: "Correct. Grounded in Microsoft Graph data the user can access." },
        { id: "B", text: "All data in the company regardless of permissions", rationale: "Permissions are respected." },
        { id: "C", text: "Only public websites", rationale: "Not its main source." },
        { id: "D", text: "Nothing; it ignores context", rationale: "It uses work context." },
      ],
      answer: "A", explanation: "Clean up oversharing before rollout.", reference: REF,
    },
    {
      id: "ab731-06", domain: "d2", objective: "Microsoft 365 Copilot and Microsoft Copilot", difficulty: "intermediate",
      question: "Employees need AI help inside Word, Excel, Outlook and Teams with their work content. What fits best?",
      options: [
        { id: "A", text: "Microsoft 365 Copilot", rationale: "Correct. It works inside the Microsoft 365 apps with work data." },
        { id: "B", text: "A custom model built from scratch", rationale: "Unnecessary effort." },
        { id: "C", text: "A spreadsheet macro", rationale: "Not AI assistance." },
        { id: "D", text: "No AI", rationale: "Does not meet the need." },
      ],
      answer: "A", explanation: "Custom solutions fit when off-the-shelf tools cannot meet the need.", reference: REF,
    },
    {
      id: "ab731-07", domain: "d2", objective: "Foundry Tools", difficulty: "intermediate",
      question: "A company wants a customer-facing AI app built into its own product with its own data. What fits best?",
      options: [
        { id: "A", text: "A custom solution built with Microsoft Foundry", rationale: "Correct. Foundry supports building and deploying custom AI apps and agents." },
        { id: "B", text: "Microsoft 365 Copilot licences for customers", rationale: "For employees' productivity, not a product feature." },
        { id: "C", text: "A shared mailbox", rationale: "Not AI." },
        { id: "D", text: "Printed FAQs", rationale: "Not AI." },
      ],
      answer: "A", explanation: "Build versus buy depends on control, differentiation and cost.", reference: REF,
    },
    {
      id: "ab731-08", domain: "d2", objective: "Opportunities for AI apps", difficulty: "advanced",
      question: "A team repeats the same multi-step process across several systems every day. What AI option should a leader explore?",
      options: [
        { id: "A", text: "An agent that automates the process with defined actions and human oversight", rationale: "Correct. Agents can act across systems within guardrails." },
        { id: "B", text: "A chatbot that only answers FAQs", rationale: "Does not act on processes." },
        { id: "C", text: "More meetings", rationale: "Not automation." },
        { id: "D", text: "Removing all approvals", rationale: "Increases risk." },
      ],
      answer: "A", explanation: "Start with a narrow, well-defined process.", reference: REF,
    },
    {
      id: "ab731-09", domain: "d3", objective: "Align strategy with responsible AI", difficulty: "intermediate",
      question: "Which is one of Microsoft's responsible AI principles?",
      options: [
        { id: "A", text: "Transparency", rationale: "Correct. Alongside fairness, reliability and safety, privacy and security, inclusiveness and accountability." },
        { id: "B", text: "Maximum automation", rationale: "Not a principle." },
        { id: "C", text: "Lowest cost", rationale: "Not a principle." },
        { id: "D", text: "Speed above all", rationale: "Not a principle." },
      ],
      answer: "A", explanation: "Principles guide policies, reviews and controls.", reference: REF,
    },
    {
      id: "ab731-10", domain: "d3", objective: "Align strategy with responsible AI", difficulty: "advanced",
      question: "An AI tool will help screen job applicants. What should leadership require before using it?",
      options: [
        { id: "A", text: "An impact assessment covering fairness and bias, with human review of decisions", rationale: "Correct. High-impact uses need extra safeguards." },
        { id: "B", text: "Nothing; AI is objective", rationale: "AI can reflect bias in data." },
        { id: "C", text: "Hiding the use of AI from applicants", rationale: "Conflicts with transparency." },
        { id: "D", text: "Letting the tool reject applicants automatically", rationale: "No oversight." },
      ],
      answer: "A", explanation: "Check legal requirements in each region too.", reference: REF,
    },
    {
      id: "ab731-11", domain: "d3", objective: "Plan for AI adoption", difficulty: "foundation",
      question: "What helps most when rolling out Copilot to thousands of employees?",
      options: [
        { id: "A", text: "Executive sponsorship, a champions network, training and clear use cases", rationale: "Correct. Adoption needs people and practice, not just licences." },
        { id: "B", text: "Sending licences without explanation", rationale: "Low adoption." },
        { id: "C", text: "Banning questions", rationale: "Blocks learning." },
        { id: "D", text: "Waiting for perfect technology", rationale: "Delays value." },
      ],
      answer: "A", explanation: "Collect feedback and share success stories.", reference: REF,
    },
    {
      id: "ab731-12", domain: "d3", objective: "Plan for AI adoption", difficulty: "intermediate",
      question: "What should be checked before enabling an AI assistant that searches company documents?",
      options: [
        { id: "A", text: "That file permissions and sensitivity labels are correct, so the assistant does not surface overshared content", rationale: "Correct. AI respects permissions, so wrong permissions become visible." },
        { id: "B", text: "That every user has the newest laptop", rationale: "Hardware is not the main risk." },
        { id: "C", text: "That all files are deleted", rationale: "Removes value." },
        { id: "D", text: "That everyone has admin rights", rationale: "Increases risk." },
      ],
      answer: "A", explanation: "Data governance is a prerequisite for safe AI rollout.", reference: REF,
    },
  ],
};
