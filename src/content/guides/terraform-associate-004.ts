import type { ExamGuide } from "@/config/types";

/**
 * HashiCorp Terraform Associate (004) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const terraformAssociate004Guide: ExamGuide = {
  slug: "terraform-associate-004",
  summary:
    "HashiCorp Certified: Terraform Associate (004) tests the basics of infrastructure as code with Terraform: the core workflow, configuration, modules, state and HCP Terraform. The exam is a one-hour, online proctored multiple-choice exam and tests Terraform 1.12. The objectives are grouped into eight areas, from infrastructure as code concepts to HCP Terraform.",
  whoFor: [
    "Cloud and DevOps engineers starting with Terraform",
    "Operations staff moving to infrastructure as code",
    "Developers who provision cloud infrastructure",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What Terraform Associate 004 actually tests",
      paragraphs: [
        "The objectives have eight areas: Infrastructure as Code (IaC) with Terraform; Terraform fundamentals; Core Terraform workflow; Terraform configuration; Terraform modules; Terraform state management; Maintain infrastructure with Terraform; and HCP Terraform. HashiCorp does not publish weights for these areas.",
        "Version 004 tests Terraform 1.12 and adds objectives such as ephemeral values and write-only arguments. Questions check providers, the init, plan and apply workflow, variables and outputs, expressions, modules, remote state and locking, import, and HCP Terraform workspaces and runs.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam is one hour long, multiple choice and online proctored, in English.",
        "There are no prerequisites. HashiCorp recommends basic terminal skills, an understanding of on-premises and cloud architecture, and professional experience or practice of the objectives in a personal demo environment.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the 004 objectives",
          body: "Use HashiCorp's objective list and review tutorials as your checklist.",
        },
        {
          title: "Practise the core workflow",
          body: "Run init, fmt, validate, plan, apply and destroy in a free cloud account or locally.",
        },
        {
          title: "Learn configuration",
          body: "Write variables, outputs, locals, expressions, for_each and count, and dynamic blocks.",
        },
        {
          title: "Understand state",
          body: "Use remote backends, locking, terraform state commands and import.",
        },
        {
          title: "Try HCP Terraform",
          body: "Create a workspace, run plans remotely and use variables and policies.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using 003 material without the new 004 objectives.",
        "Confusing count and for_each behavior.",
        "Editing state files by hand instead of using state commands.",
        "Forgetting what terraform init does with providers and modules.",
        "Skipping HCP Terraform topics.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is the Terraform Associate exam?",
      answer: "One hour.",
    },
    {
      question: "Which Terraform version does 004 test?",
      answer: "Terraform 1.12.",
    },
    {
      question: "Does HashiCorp publish domain weights?",
      answer: "No. The objectives are listed in eight areas without weights.",
    },
    {
      question: "Are CertRamp's Terraform questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Terraform Associate 004 Exam Guide 2026: Objectives and Study Plan",
    description:
      "HashiCorp Terraform Associate (004) guide: one-hour multiple-choice exam on Terraform 1.12, eight objective areas, common mistakes and a hands-on study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
