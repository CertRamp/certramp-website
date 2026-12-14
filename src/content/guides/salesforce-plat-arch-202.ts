import type { ExamGuide } from "@/config/types";

/**
 * Salesforce Certified Platform Development Lifecycle and Deployment Architect (Plat-Arch-202) exam guide.
 * Exam facts come from the verified `exam` record in src/config/certifications.ts (Trailhead Academy exam
 * page and the Salesforce Help exam guide, read in the browser 2026-12-14).
 */
export const salesforcePlatArch202Guide: ExamGuide = {
  slug: "salesforce-plat-arch-202",
  summary:
    "The Salesforce Certified Platform Development Lifecycle and Deployment Architect exam (Plat-Arch-202) tests whether you can design governance and manage the development and deployment lifecycle on the Salesforce Platform: from planning and environment strategy to building, testing, releasing and operating. It has 60 questions plus up to five unscored ones in 105 minutes, and you pass with 65%.",
  whoFor: [
    "Salesforce architects responsible for DevOps and release management",
    "Technical leads who run multi-team Salesforce programmes",
    "Consultants who assess and improve a customer's ALM maturity",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has eight sections that follow the lifecycle: Application Lifecycle Management (8%), Planning (13%), System Design (15%), Building (14%), Deploying (14%), Testing (13%), Releasing (13%) and Operating (10%).",
        "Questions are customer scenarios. You assess ALM maturity and risks, recommend a governance framework, choose between org-based and package-based development and between scratch orgs and sandboxes, plan branching and code quality, handle Metadata and Tooling API deployments and steps they cannot cover, design test strategies, plan releases with packages and sandboxes, and deal with changes made directly in production.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 60 multiple-choice and multiple-select questions plus up to five unscored questions, 105 minutes, and a passing score of 65%. The exam guide states that questions align to the Spring '23 release. The registration fee is US$400 and the retake fee US$200, plus applicable taxes. The exam is available in English and Japanese.",
        "There is no prerequisite. The audience profile describes architects who analyse the environment and requirements, design a governance framework, and manage the development and deployment lifecycle.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Assess and govern",
          body: "Development methodologies, ALM maturity, risk mitigation and governance frameworks for different customers.",
        },
        {
          title: "Design environments",
          body: "Sandbox types, scratch orgs, org-based versus package-based development, and a sandbox strategy per release.",
        },
        {
          title: "Build with quality",
          body: "Source control branching and merging, code review, static analysis, unit tests and test data.",
        },
        {
          title: "Deploy and release",
          body: "Metadata and Tooling APIs, pre- and post-deployment steps, managed, unmanaged and unlocked packages, release plans.",
        },
        {
          title: "Operate",
          body: "Changes made in production, hotfixes, and common release artifacts across multiple orgs.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Learning tools instead of trade-offs: the exam asks what to recommend for a given customer.",
        "Ignoring what the Metadata API cannot deploy and how to handle those manual steps.",
        "Choosing one sandbox strategy for every situation instead of matching it to streams, training and hotfixes.",
        "Forgetting how direct production changes break the lifecycle and how to bring them back under control.",
        "Treating testing as unit tests only, without negative, permission-based and large-data-volume cases.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does Plat-Arch-202 have?",
      answer: "60 multiple-choice and multiple-select questions plus up to five unscored questions in 105 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "65%.",
    },
    {
      question: "How much does the exam cost?",
      answer: "US$400 to register and US$200 to retake, plus applicable taxes.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Salesforce's published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Plat-Arch-202 Exam Guide 2026: Deployment Architect",
    description:
      "Salesforce Development Lifecycle and Deployment Architect (Plat-Arch-202) guide: eight sections with weights, 60 questions in 105 minutes, 65% to pass.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
