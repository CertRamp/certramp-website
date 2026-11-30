import type { ExamGuide } from "@/config/types";

/**
 * AWS Certified Developer - Associate (DVA-C03) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsDvaC03Guide: ExamGuide = {
  slug: "aws-dva-c03",
  summary:
    "AWS Certified Developer - Associate (DVA-C03) replaces DVA-C02 and tests developing, securing, deploying and troubleshooting applications on AWS. The exam has 65 questions (50 scored, 15 unscored) in 130 minutes, and you pass with a scaled score of 720. The domains are Development with AWS Services (30%), Security (26%), Testing and Deployment (22%) and Troubleshooting and Optimization (22%).",
  whoFor: [
    "Developers who build applications on AWS",
    "Candidates who planned DVA-C02 and need the new version",
    "Backend and serverless developers working with Lambda, API Gateway and DynamoDB",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What DVA-C03 actually tests",
      paragraphs: [
        "The exam guide has four domains: Development with AWS Services (30%); Security (26%); Testing and Deployment (22%); and Troubleshooting and Optimization (22%).",
        "Questions cover writing code for Lambda and other compute, using data stores such as DynamoDB, authentication and authorization, encryption and secrets, CI/CD, testing, and diagnosing performance and errors. DVA-C03 also includes risks of integrating AI services into applications.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions, 50 scored and 15 unscored, in 130 minutes. Questions are multiple choice or multiple response. The passing score is 720 on a scale of 100 to 1,000.",
        "There are no formal prerequisites. AWS recommends at least one year of hands-on experience developing and maintaining applications on AWS. DVA-C03 becomes available on 1 December 2026.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the DVA-C03 exam guide",
          body: "Use the task statements as your checklist.",
        },
        {
          title: "Build serverless apps",
          body: "Practise Lambda, API Gateway, DynamoDB, SQS and SNS in a real account.",
        },
        {
          title: "Learn application security",
          body: "Understand IAM roles, Cognito, KMS, Secrets Manager and Parameter Store.",
        },
        {
          title: "Practise CI/CD",
          body: "Use CodePipeline, CodeBuild, CodeDeploy and SAM or CloudFormation.",
        },
        {
          title: "Troubleshoot",
          body: "Use CloudWatch logs and metrics and X-Ray traces to find issues.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying DVA-C02 material only.",
        "Hard-coding credentials instead of using roles and secrets services.",
        "Ignoring DynamoDB key design and capacity behavior.",
        "Skipping hands-on practice.",
        "Missing that multiple-response questions need all correct options.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on DVA-C03?",
      answer: "65 questions (50 scored, 15 unscored) in 130 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "720 on a scale of 100 to 1,000.",
    },
    { question: "When is DVA-C03 available?", answer: "From 1 December 2026." },
    {
      question: "Are CertRamp's DVA-C03 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AWS DVA-C03 Exam Guide 2026: Developer Associate Domains and Plan",
    description:
      "AWS Certified Developer - Associate DVA-C03 guide: 65 questions, 130 minutes, 720 to pass, four domains with weights and a hands-on study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
