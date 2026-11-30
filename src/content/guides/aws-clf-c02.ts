import type { ExamGuide } from "@/config/types";

/**
 * AWS CLF-C02 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsClfC02Guide: ExamGuide = {
  slug: "aws-clf-c02",
  summary:
    "AWS CLF-C02 is the exam for AWS Certified Cloud Practitioner, the entry-level AWS certification. You get 90 minutes for 65 questions, of which 50 are scored, and need a scaled score of 700 out of 1,000. The four domains are Cloud Concepts (24%), Security and Compliance (30%), Cloud Technology and Services (34%) and Billing, Pricing, and Support (12%). The current exam guide is version 1.3 from 29 October 2026.",
  whoFor: [
    "Beginners who want a first cloud certification",
    "Sales, finance and project roles that work with AWS",
    "IT professionals starting with AWS before an associate certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CLF-C02 actually tests",
      paragraphs: [
        "The exam guide has four domains: Cloud Concepts (24%), Security and Compliance (30%), Cloud Technology and Services (34%) and Billing, Pricing, and Support (12%).",
        "Questions test understanding rather than hands-on configuration: the benefits of the cloud, the shared responsibility model, IAM basics, the global infrastructure, what the core services do and how AWS pricing and support work.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions in 90 minutes: 50 scored and 15 unscored. Questions are multiple choice or multiple response, and you need a scaled score of 700 out of 1,000 with compensatory scoring.",
        "There are no prerequisites. AWS describes the target candidate as having up to six months of exposure to the AWS Cloud. The exam is offered in twelve languages at Pearson VUE centers or online.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the CLF-C02 guide (version 1.3) and its list of in-scope services.",
        },
        {
          title: "Learn the shared responsibility model",
          body: "Be able to say which tasks belong to AWS and which to the customer for different services.",
        },
        {
          title: "Know what each core service is for",
          body: "Group services by purpose: compute, storage, databases, networking, security, monitoring and AI.",
        },
        {
          title: "Understand pricing and support",
          body: "Learn purchase options, the free tier, cost tools and the support plans.",
        },
        {
          title: "Practise and book",
          body: "Take timed practice exams and book once you pass with a margin.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying configuration details that the exam does not ask for.",
        "Confusing Regions, Availability Zones and edge locations.",
        "Mixing up which security tasks belong to AWS and which to the customer.",
        "Ignoring billing and support, which are easy points.",
        "Using the root user in examples instead of IAM best practices.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does CLF-C02 have?",
      answer: "65 questions in 90 minutes. 50 are scored and 15 are unscored.",
    },
    {
      question: "What score do I need?",
      answer: "A scaled score of 700 out of 1,000.",
    },
    {
      question: "Do I need experience?",
      answer:
        "No formal prerequisites. AWS describes the target candidate as having up to six months of AWS exposure.",
    },
    {
      question: "Are CertRamp's CLF-C02 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CLF-C02 Exam Guide 2026: AWS Cloud Practitioner Study Plan",
    description:
      "AWS CLF-C02 guide: 65 questions in 90 minutes, 700 to pass, four domains with weights, shared responsibility, services, pricing and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
