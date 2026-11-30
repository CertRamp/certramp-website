import type { ExamGuide } from "@/config/types";

/**
 * AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsDopC02Guide: ExamGuide = {
  slug: "aws-dop-c02",
  summary:
    "AWS Certified DevOps Engineer - Professional (DOP-C02) tests automating, operating and securing applications and infrastructure on AWS at a professional level. The exam has 75 questions (65 scored, 10 unscored) in 180 minutes, and you pass with a scaled score of 750. The domains are SDLC Automation (22%), Configuration Management and IaC (17%), Resilient Cloud Solutions (15%), Monitoring and Logging (15%), Incident and Event Response (14%) and Security and Compliance (17%).",
  whoFor: [
    "DevOps and platform engineers with several years on AWS",
    "Holders of an AWS associate certification moving to professional level",
    "Engineers who build CI/CD pipelines and multi-account automation",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What DOP-C02 actually tests",
      paragraphs: [
        "The exam guide has six domains: SDLC Automation (22%); Configuration Management and IaC (17%); Resilient Cloud Solutions (15%); Monitoring and Logging (15%); Incident and Event Response (14%); and Security and Compliance (17%).",
        "Questions are long scenarios that ask for the most operationally efficient or least effort solution: CI/CD pipelines and deployment strategies, CloudFormation and multi-account automation, highly available and self-healing systems, observability, event-driven remediation and governance at scale.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 75 questions, 65 scored and 10 unscored, in 180 minutes. Questions are multiple choice or multiple response. The passing score is 750 on a scale of 100 to 1,000.",
        "There are no formal prerequisites. AWS recommends two or more years of experience provisioning, operating and managing AWS environments, plus SDLC and scripting experience.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the six domains and task statements as your checklist.",
        },
        {
          title: "Master CI/CD",
          body: "Practise CodePipeline, CodeBuild, CodeDeploy and deployment strategies like blue/green and canary.",
        },
        {
          title: "Automate at scale",
          body: "Use CloudFormation StackSets, Organizations, Control Tower and Systems Manager.",
        },
        {
          title: "Build observability and remediation",
          body: "Combine CloudWatch, EventBridge, Lambda and Systems Manager Automation.",
        },
        {
          title: "Practise long scenarios",
          body: "Train reading speed and choosing the most efficient option.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Choosing solutions that work but need manual steps.",
        "Ignoring multi-account and multi-Region patterns.",
        "Mixing up deployment strategies and their rollback behavior.",
        "Underestimating time pressure with long scenarios.",
        "Skipping hands-on practice with pipelines and EventBridge.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on DOP-C02?",
      answer: "75 questions (65 scored, 10 unscored) in 180 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "750 on a scale of 100 to 1,000.",
    },
    {
      question: "Do I need an associate certification first?",
      answer:
        "No. There are no formal prerequisites, but AWS recommends two or more years of experience.",
    },
    {
      question: "Are CertRamp's DOP-C02 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AWS DOP-C02 Exam Guide 2026: DevOps Engineer Professional",
    description:
      "AWS DevOps Engineer - Professional DOP-C02 guide: 75 questions, 180 minutes, 750 to pass, six domains with weights and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
