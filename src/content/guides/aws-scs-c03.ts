import type { ExamGuide } from "@/config/types";

/**
 * AWS Certified Security - Specialty (SCS-C03) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsScsC03Guide: ExamGuide = {
  slug: "aws-scs-c03",
  summary:
    "AWS Certified Security - Specialty (SCS-C03) tests securing workloads and accounts on AWS. The exam has 65 questions (50 scored, 15 unscored) in 170 minutes, and you pass with a scaled score of 750. The domains are Detection (16%), Incident Response (14%), Infrastructure Security (18%), Identity and Access Management (20%), Data Protection (18%) and Security Foundations and Governance (14%).",
  whoFor: [
    "Cloud security engineers and architects on AWS",
    "Security professionals responsible for AWS accounts",
    "Experienced AWS engineers specializing in security",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SCS-C03 actually tests",
      paragraphs: [
        "The exam guide (version 1.0) has six domains: Detection (16%); Incident Response (14%); Infrastructure Security (18%); Identity and Access Management (20%); Data Protection (18%); and Security Foundations and Governance (14%).",
        "Questions cover monitoring and logging with CloudTrail, GuardDuty and Security Hub, incident response, network and compute security, IAM policies and federation, encryption with KMS, and multi-account governance.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions, 50 scored and 15 unscored, in 170 minutes. Besides multiple choice and multiple response, SCS-C03 can include ordering and matching questions. The passing score is 750 on a scale of 100 to 1,000.",
        "There are no formal prerequisites. The exam guide recommends the equivalent of three to five years of experience securing cloud solutions.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the SCS-C03 domains as your checklist.",
        },
        {
          title: "Master IAM",
          body: "Practise policy evaluation, permission boundaries, SCPs and federation.",
        },
        {
          title: "Learn data protection",
          body: "Understand KMS keys, key policies, envelope encryption and S3 protections.",
        },
        {
          title: "Build detection and response",
          body: "Use CloudTrail, GuardDuty, Security Hub, Detective and EventBridge automation.",
        },
        {
          title: "Practise ordering and matching",
          body: "Get used to the new question types and long scenarios.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Misunderstanding how explicit deny overrides allow in policy evaluation.",
        "Confusing KMS key policies and IAM policies.",
        "Ignoring multi-account governance with Organizations and SCPs.",
        "Not preparing for ordering and matching questions.",
        "Studying SCS-C02 material only.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on SCS-C03?",
      answer: "65 questions (50 scored, 15 unscored) in 170 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "750 on a scale of 100 to 1,000.",
    },
    {
      question: "Which question types appear?",
      answer: "Multiple choice, multiple response, ordering and matching.",
    },
    {
      question: "Are CertRamp's SCS-C03 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AWS SCS-C03 Exam Guide 2026: Security Specialty Domains and Plan",
    description:
      "AWS Certified Security - Specialty SCS-C03 guide: 65 questions, 170 minutes, 750 to pass, six domains with weights, new question types and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
