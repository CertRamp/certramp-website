import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AI-300 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide and exam page, verified 2026-11-04).
 */
export const ai300Guide: ExamGuide = {
  slug: "ai-300",
  summary:
    "Exam AI-300: Operationalizing Machine Learning and Generative AI Solutions leads to Microsoft Certified: Machine Learning Operations Engineer Associate. It tests MLOps on Azure Machine Learning and GenAIOps on Microsoft Foundry: infrastructure, the model lifecycle, foundation model deployment, evaluation and observability, and optimisation of RAG and fine-tuning. The exam takes 120 minutes and you pass with 700 or greater.",
  whoFor: [
    "Data scientists who deploy and run models in production",
    "ML and platform engineers building MLOps and GenAIOps pipelines on Azure",
    "Engineers who operate generative AI applications and agents",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide has five areas: Implement machine learning model lifecycle and operations (25–30%); Design and implement a GenAIOps infrastructure (20–25%); Design and implement an MLOps infrastructure (15–20%); Implement generative AI quality assurance and observability (10–15%); and Optimize generative AI systems and model performance (10–15%).",
        "Classic MLOps covers workspaces, assets, infrastructure as code, training orchestration, model registration, deployment and monitoring. The generative AI half covers Foundry environments, deploying foundation models, prompt versioning in source control, evaluating applications and agents, observability, RAG optimisation and fine-tuning.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 120 minutes, is proctored, may include interactive components and is offered in English. You pass with 700 or greater.",
        "There are no formal prerequisites. Microsoft expects a data science background with Python, entry-level DevOps with GitHub Actions and CLIs, and experience with Azure Machine Learning, Microsoft Foundry and infrastructure as code with Bicep and Azure CLI.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Set up the platform as code", body: "Azure Machine Learning workspace, compute, data assets and environments, deployed with Bicep or the Azure CLI." },
        { title: "Run the model lifecycle", body: "Pipelines for training, MLflow tracking, model registration and versioning, online and batch endpoints." },
        { title: "Monitor in production", body: "Data drift, model performance and retraining triggers." },
        { title: "Operate generative AI", body: "Foundry projects, deploying foundation models, prompt versioning in Git, evaluations and tracing." },
        { title: "Optimise", body: "Chunking, embeddings and retrieval for RAG, and when fine-tuning is worth it." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying only classic ML; about half of the exam is generative AI operations.",
        "Deploying models by hand instead of through pipelines and infrastructure as code.",
        "Skipping evaluation and observability for generative AI applications and agents.",
        "Reaching for fine-tuning before improving retrieval in a RAG system.",
        "Not practising GitHub Actions for ML workflows.",
      ],
    },
  ],
  faq: [
    { question: "How long is the AI-300 exam?", answer: "120 minutes." },
    { question: "What score do I need to pass AI-300?", answer: "700 or greater." },
    { question: "Which certification does AI-300 lead to?", answer: "Microsoft Certified: Machine Learning Operations Engineer Associate." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AI-300 Exam Guide 2026: MLOps and GenAIOps on Azure",
    description: "Microsoft AI-300 guide: five skill areas with weights, 120 minutes, 700 to pass, and a five-step plan for MLOps and GenAIOps on Azure.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
