import type { ExamGuide } from "@/config/types";

/**
 * Google Cloud Professional Cloud DevOps Engineer exam guide. Exam facts come from the verified `exam` record
 * in src/config/certifications.ts; sections, weights and products from Google's new exam guide for exams on
 * or after 23 November 2026 (checked 2026-12-14).
 */
export const gcpDevopsGuide: ExamGuide = {
  slug: "google-cloud-professional-cloud-devops-engineer",
  summary:
    "Google Cloud Professional Cloud DevOps Engineer certifies that you can build and run reliable delivery pipelines and production services on Google Cloud. The exam has 50 to 60 multiple-choice questions in 2 hours. Since 23 November 2026 it follows a new exam guide that adds AI-assisted practices and agent operations; the largest sections are CI/CD pipelines (about 30%) and observability and troubleshooting (about 22%).",
  whoFor: [
    "DevOps and platform engineers who run delivery pipelines on Google Cloud",
    "Site reliability engineers responsible for production services",
    "Cloud engineers who own observability, incident response and cost",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The new exam guide has five sections: establishing and bootstrapping foundational infrastructure and organizational governance (about 18%); building, implementing and maintaining CI/CD pipelines, including continuous testing, for application, infrastructure and ML workloads (about 30%); applying site reliability engineering practices (about 18%); implementing observability practices and troubleshooting issues (about 22%); and optimizing performance and cost (about 12%).",
        "Questions are scenarios: a pipeline that leaks a secret, a service that burns its error budget, an alert that fires too often, a bill that grows. You choose the Google Cloud service or practice that solves the problem with the least risk and effort.",
      ],
    },
    {
      id: "what-changed",
      heading: "What changed on 23 November 2026",
      paragraphs: [
        "Google updated the exam for AI-assisted practices, agent operations and current infrastructure and CI/CD tooling, with a new exam guide for exams from 23 November 2026. CI/CD now explicitly includes ML workloads, and cost optimisation is framed as FinOps.",
        "New topics in the guide include Gemini Cloud Assist and AI-assisted analysis of logs, metrics and traces; running agents reliably, with execution isolation and agent telemetry; Gemini Enterprise Agent Platform, the Agent Development Kit and MCP servers; and optimising token consumption. Established services stay central: Cloud Build, Cloud Deploy, Artifact Registry, GKE, Cloud Run, Secret Manager, Binary Authorization, Cloud Monitoring and Cloud Logging, Managed Service for Prometheus and OpenTelemetry.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 50 to 60 multiple-choice questions in 2 hours. It is available online-proctored or at a testing center, in English and Japanese. The registration fee is $200 plus tax where applicable, and the certification is valid for two years.",
        "There are no prerequisites. Google recommends three or more years of industry experience, including at least one year designing and managing production systems on Google Cloud.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Set up the foundation",
          body: "Resource hierarchy, infrastructure as code, and separate staging and production environments.",
        },
        {
          title: "Build a secure pipeline",
          body: "Cloud Build, Artifact Registry and Cloud Deploy, with Secret Manager, Binary Authorization and Workload Identity Federation.",
        },
        {
          title: "Practise SRE",
          body: "SLIs, SLOs and error budgets, safe rollouts and rollbacks, incident response and postmortems.",
        },
        {
          title: "Instrument everything",
          body: "Metrics, logs and traces, dashboards and alerts that point to user impact, and AI-assisted troubleshooting.",
        },
        {
          title: "Cover agents and cost",
          body: "Agent reliability and telemetry, token use, and FinOps: rightsizing, Spot VMs and recommenders.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying the old exam guide: from 23 November 2026 the exam follows the new one.",
        "Treating CI/CD as only build and deploy, without testing, security and secrets.",
        "Alerting on causes such as CPU usage instead of symptoms users feel.",
        "Forgetting error budgets when deciding between shipping features and fixing reliability.",
        "Ignoring the new agent and AI-assisted topics because they seem small.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the exam have?",
      answer: "50 to 60 multiple-choice questions in 2 hours.",
    },
    {
      question: "Which exam guide applies?",
      answer:
        "For exams on or after 23 November 2026, Google points to the new exam guide, which adds AI-assisted practices and agent operations.",
    },
    {
      question: "How much does the exam cost?",
      answer: "$200 plus tax where applicable. The certification is valid for two years.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Google's published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Google Cloud DevOps Engineer Exam Guide 2026",
    description:
      "Professional Cloud DevOps Engineer guide: five sections with weights from the new exam guide (23 Nov 2026), AI and agent topics, 50-60 questions in 2 hours.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
