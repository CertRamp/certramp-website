import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AI-300 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: AI-300 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-300" };

export const ai300Questions: PracticeQuestionSet = {
  slug: "ai-300",
  intro:
    "12 original AI-300 practice questions across the five skill areas, covering MLOps on Azure Machine Learning and GenAIOps on Microsoft Foundry. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AI-300 Practice Questions (2026): MLOps Engineer",
    description: "12 free, original AI-300 practice questions on Azure ML pipelines, model registry, endpoints, Foundry, prompt versioning, evaluation and RAG.",
  },
  questions: [
    {
      id: "ai300-01", domain: "d1", objective: "Implement IaC for Machine Learning", difficulty: "intermediate",
      question: "The ML workspace, compute and storage must be recreated identically in dev, test and prod. What should you use?",
      options: [
        { id: "A", text: "Bicep templates or Azure CLI scripts in source control, deployed by a pipeline", rationale: "Correct. Infrastructure as code makes environments repeatable." },
        { id: "B", text: "Manual setup in the portal for each environment", rationale: "Inconsistent." },
        { id: "C", text: "A shared workspace for all environments", rationale: "No isolation." },
        { id: "D", text: "Screenshots of the settings", rationale: "Not deployable." },
      ],
      answer: "A", explanation: "Parameterise templates per environment.", reference: REF,
    },
    {
      id: "ai300-02", domain: "d1", objective: "Manage assets in a workspace", difficulty: "foundation",
      question: "Training jobs must use the same versioned dataset so results are reproducible. What should you create?",
      options: [
        { id: "A", text: "A versioned data asset in the Azure Machine Learning workspace", rationale: "Correct. Jobs reference a specific version." },
        { id: "B", text: "A local CSV on a laptop", rationale: "Not reproducible." },
        { id: "C", text: "An unnamed blob path that changes daily", rationale: "Not versioned." },
        { id: "D", text: "A compute cluster", rationale: "Compute, not data." },
      ],
      answer: "A", explanation: "Version environments and components as well.", reference: REF,
    },
    {
      id: "ai300-03", domain: "d2", objective: "Orchestrate model training", difficulty: "intermediate",
      question: "Data preparation, training and evaluation should run as reusable, separate steps. What fits best?",
      options: [
        { id: "A", text: "An Azure Machine Learning pipeline built from components", rationale: "Correct. Components are reusable steps with defined inputs and outputs." },
        { id: "B", text: "One large notebook run by hand", rationale: "Hard to reuse and automate." },
        { id: "C", text: "A cron job on a VM", rationale: "No lineage or reuse." },
        { id: "D", text: "A managed online endpoint", rationale: "For serving, not training." },
      ],
      answer: "A", explanation: "Pipelines can be triggered from GitHub Actions.", reference: REF,
    },
    {
      id: "ai300-04", domain: "d2", objective: "Deploy models for production", difficulty: "intermediate",
      question: "Millions of records must be scored once a night; no real-time response is needed. Which deployment fits?",
      options: [
        { id: "A", text: "A batch endpoint", rationale: "Correct. Designed for large asynchronous scoring jobs." },
        { id: "B", text: "A managed online endpoint", rationale: "Built for low-latency requests." },
        { id: "C", text: "Running the model on a developer laptop", rationale: "Not production." },
        { id: "D", text: "A compute instance kept running all day", rationale: "Costly and not a deployment." },
      ],
      answer: "A", explanation: "Online endpoints suit real-time APIs.", reference: REF,
    },
    {
      id: "ai300-05", domain: "d2", objective: "Deploy models for production", difficulty: "advanced",
      question: "A new model version should receive 10% of live traffic before full rollout. How?",
      options: [
        { id: "A", text: "Add a second deployment to the online endpoint and split traffic 90/10", rationale: "Correct. Endpoints support traffic allocation across deployments." },
        { id: "B", text: "Replace the model and hope it works", rationale: "No safe rollout." },
        { id: "C", text: "Create a new endpoint URL and tell 10% of clients", rationale: "Hard to control." },
        { id: "D", text: "Use a batch endpoint", rationale: "Not for live traffic." },
      ],
      answer: "A", explanation: "Mirrored traffic can test without affecting responses.", reference: REF,
    },
    {
      id: "ai300-06", domain: "d2", objective: "Monitor and maintain models", difficulty: "intermediate",
      question: "Input data in production starts to look different from the training data. What should detect this?",
      options: [
        { id: "A", text: "Model monitoring with data drift signals and alerts", rationale: "Correct. Drift monitoring compares production data with a baseline." },
        { id: "B", text: "A larger compute cluster", rationale: "Not detection." },
        { id: "C", text: "Deleting old models", rationale: "Not related." },
        { id: "D", text: "Disabling logging", rationale: "Removes the signal." },
      ],
      answer: "A", explanation: "Drift can trigger retraining.", reference: REF,
    },
    {
      id: "ai300-07", domain: "d3", objective: "Implement prompt versioning", difficulty: "intermediate",
      question: "Prompt changes have broken an application several times. What practice helps most?",
      options: [
        { id: "A", text: "Keep prompts in source control and run evaluations before releasing changes", rationale: "Correct. Prompts are versioned and tested like code." },
        { id: "B", text: "Edit prompts directly in production", rationale: "No history or testing." },
        { id: "C", text: "Store prompts in chat messages", rationale: "No versioning." },
        { id: "D", text: "Freeze prompts forever", rationale: "Prevents improvement." },
      ],
      answer: "A", explanation: "Link prompt versions to evaluation results.", reference: REF,
    },
    {
      id: "ai300-08", domain: "d3", objective: "Deploy and manage foundation models", difficulty: "intermediate",
      question: "Production traffic to a foundation model is steady and high. What should you consider for predictable performance?",
      options: [
        { id: "A", text: "A deployment type with provisioned throughput instead of only pay-per-token", rationale: "Correct. Reserved capacity gives predictable throughput." },
        { id: "B", text: "Calling the model from a personal account", rationale: "Not production." },
        { id: "C", text: "Reducing max tokens to 1", rationale: "Breaks the application." },
        { id: "D", text: "Turning off content filtering", rationale: "Not a performance fix." },
      ],
      answer: "A", explanation: "Match deployment type to load and cost targets.", reference: REF,
    },
    {
      id: "ai300-09", domain: "d4", objective: "Configure evaluation", difficulty: "intermediate",
      question: "How should you check whether a RAG application's answers are supported by the retrieved documents?",
      options: [
        { id: "A", text: "Run evaluations with a groundedness metric on a test dataset", rationale: "Correct. Groundedness measures support by the context." },
        { id: "B", text: "Measure only response time", rationale: "Not answer quality." },
        { id: "C", text: "Ask one user if it looks fine", rationale: "Not systematic." },
        { id: "D", text: "Count tokens", rationale: "Cost, not quality." },
      ],
      answer: "A", explanation: "Add relevance and safety evaluators as well.", reference: REF,
    },
    {
      id: "ai300-10", domain: "d4", objective: "Implement observability", difficulty: "intermediate",
      question: "An agent sometimes calls the wrong tool. What helps you see each step it took?",
      options: [
        { id: "A", text: "Tracing of agent runs, including model calls and tool calls", rationale: "Correct. Traces show the sequence of steps." },
        { id: "B", text: "Only the final answer", rationale: "Hides the steps." },
        { id: "C", text: "A bigger model", rationale: "Does not explain behaviour." },
        { id: "D", text: "Disabling tools", rationale: "Removes functionality." },
      ],
      answer: "A", explanation: "Send traces to Application Insights for analysis.", reference: REF,
    },
    {
      id: "ai300-11", domain: "d5", objective: "Optimize RAG", difficulty: "advanced",
      question: "A RAG system often retrieves passages that are only loosely related. What should you try first?",
      options: [
        { id: "A", text: "Improve retrieval: chunking, hybrid search and semantic ranking", rationale: "Correct. Better retrieval improves answers at low cost." },
        { id: "B", text: "Fine-tune the model immediately", rationale: "Expensive and does not fix retrieval." },
        { id: "C", text: "Remove the retrieval step", rationale: "Loses grounding." },
        { id: "D", text: "Increase temperature", rationale: "Adds randomness." },
      ],
      answer: "A", explanation: "Evaluate each change with the same test set.", reference: REF,
    },
    {
      id: "ai300-12", domain: "d5", objective: "Implement fine-tuning", difficulty: "intermediate",
      question: "When is fine-tuning a better choice than prompt engineering or RAG?",
      options: [
        { id: "A", text: "When the model must consistently follow a specific style or task format that prompts cannot reliably achieve", rationale: "Correct. Fine-tuning changes model behaviour." },
        { id: "B", text: "When the model needs today's news", rationale: "RAG provides fresh knowledge." },
        { id: "C", text: "When you have no training data", rationale: "Fine-tuning needs examples." },
        { id: "D", text: "When latency does not matter", rationale: "Not the deciding factor." },
      ],
      answer: "A", explanation: "Start with prompts and RAG; fine-tune when they fall short.", reference: REF,
    },
  ],
};
