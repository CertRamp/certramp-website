import type { ExamGuide } from "@/config/types";

/**
 * HashiCorp Terraform Infrastructure Engineer Professional (002) guide. Exam facts come from the verified
 * `exam` record in src/config/certifications.ts (HashiCorp certification pages, verified 2026-11-05).
 * Question count and passing score are not in the record, so none are given.
 */
export const terraformPro002Guide: ExamGuide = {
  slug: "terraform-professional-002",
  summary:
    "HashiCorp Certified: Terraform Infrastructure Engineer Professional (002) is the advanced Terraform exam. It tests whether you can design scalable configurations, run state and backends safely, manage the infrastructure lifecycle across environments, automate with CI/CD, apply security and policy, build and test modules, and operate HCP Terraform. The exam takes 90 minutes, is online proctored and tests Terraform 1.15.",
  whoFor: [
    "Engineers who already run Terraform in production",
    "Terraform Associate holders moving to the professional level",
    "Platform teams that own modules, pipelines and HCP Terraform workspaces",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "HashiCorp lists seven objective areas: Scalable Terraform Configuration Design; Terraform State and Backend Operations; Infrastructure Lifecycle and Operations; CI/CD and Automation Workflows; Terraform Security and Governance; Advanced Module Usage and Registry Practices; and HCP Terraform / Enterprise Operations. HashiCorp publishes no weights for them.",
        "The objectives are practical: trace a variable back to the source of an error, predict the result of a function or a for_each, import existing resources, remediate drift, upgrade Terraform across environments, rotate secrets and write policy as code. Version 002 also includes using the Terraform MCP server with AI coding agents.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 90 minutes, is delivered online proctored in English and uses multiple-choice questions. The product version tested is Terraform 1.15.",
        "There are no formal prerequisites. HashiCorp lists terminal skills, an understanding of on-premises and cloud architecture, production experience with Terraform, and strongly recommends the Terraform Associate certification or equivalent experience.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Read code like the exam does", body: "Practise tracing variables, locals and outputs, and predicting for_each keys and function results without running them." },
        { title: "Own your state", body: "Remote backends, state inspection, moved and import blocks, drift remediation and safe version upgrades." },
        { title: "Run multiple environments", body: "Workspaces or separate configurations, provider and module version constraints, and .tfvars overrides." },
        { title: "Automate and secure", body: "CI/CD pipelines, dynamic provider credentials, secrets management and policy as code." },
        { title: "Build and test modules", body: "Module contracts, the registry, terraform test, and operating HCP Terraform workspaces." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Revising Associate material only; the Professional objectives assume production experience.",
        "Not practising state operations such as import, moved blocks and drift remediation.",
        "Skipping HCP Terraform: workspaces, cost tracking and policy as code are a whole objective area.",
        "Ignoring module testing with terraform test.",
        "Storing secrets in variables or state without a plan for rotation.",
      ],
    },
  ],
  faq: [
    { question: "How long is the Terraform Professional 002 exam?", answer: "90 minutes, online proctored." },
    { question: "Which Terraform version is tested?", answer: "Terraform 1.15, according to HashiCorp." },
    { question: "Do I need the Terraform Associate first?", answer: "It is not required, but HashiCorp strongly recommends it or equivalent experience." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against HashiCorp's published objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Terraform Professional 002 Exam Guide 2026",
    description: "Terraform Infrastructure Engineer Professional (002) guide: seven objective areas, 90 minutes, Terraform 1.15, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
