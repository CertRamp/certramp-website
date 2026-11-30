import type { ExamGuide } from "@/config/types";

/**
 * AWS SAA-C03 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsSaaC03Guide: ExamGuide = {
  slug: "aws-saa-c03",
  summary:
    "AWS SAA-C03 is the exam for AWS Certified Solutions Architect - Associate. You get 130 minutes for 65 questions, of which 50 are scored, and need a scaled score of 720 out of 1,000. The four domains are Design Secure Architectures (30%), Design Resilient Architectures (26%), Design High-Performing Architectures (24%) and Design Cost-Optimized Architectures (20%). The current exam guide is version 1.1 from 29 October 2026.",
  whoFor: [
    "Cloud engineers and developers who design solutions on AWS",
    "Cloud Practitioner holders moving to their first associate-level certification",
    "IT professionals moving on-premises workloads to AWS",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SAA-C03 actually tests",
      paragraphs: [
        "The exam guide has four domains: Design Secure Architectures (30%), Design Resilient Architectures (26%), Design High-Performing Architectures (24%) and Design Cost-Optimized Architectures (20%). Security is the largest single domain.",
        "Questions are short to medium scenarios: a company has a requirement, often with a constraint such as least operational overhead or lowest cost, and you choose the architecture that fits. Core services appear again and again: IAM, VPC, EC2 and Auto Scaling, Elastic Load Balancing, S3, EBS and EFS, RDS, Aurora and DynamoDB, CloudFront, SQS, SNS and Lambda.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions in 130 minutes: 50 scored and 15 unscored. Questions are multiple choice (one correct out of four) or multiple response (two or more correct out of five or more). You need a scaled score of 720 out of 1,000; scoring is compensatory across domains.",
        "You can take the exam at a Pearson VUE test center or online with a proctor, in ten languages. There are no formal prerequisites; AWS recommends at least one year of hands-on experience designing cloud solutions on AWS.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the SAA-C03 exam guide (version 1.1) as your checklist and note the in-scope services.",
        },
        {
          title: "Build the core services",
          body: "Create a VPC with public and private subnets, an Auto Scaling group behind a load balancer, an RDS database and S3 buckets with policies.",
        },
        {
          title: "Learn the decision patterns",
          body: "For each requirement type, such as decoupling, high availability, caching or encryption, know the two or three typical AWS answers and when each fits.",
        },
        {
          title: "Practise cost questions",
          body: "Compare storage classes, purchase options and data transfer paths, because cost-optimized designs make up 20%.",
        },
        {
          title: "Take timed practice exams",
          body: "Two minutes per question is enough if you read the key requirement carefully.",
        },
        {
          title: "Book with a margin",
          body: "Book once you pass several full practice exams clearly.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Choosing a technically correct answer that ignores the stated constraint, such as least operational overhead.",
        "Mixing up high availability (Multi-AZ) and read scaling (read replicas).",
        "Forgetting that security is the largest domain.",
        "Using long-term access keys where IAM roles fit.",
        "Ignoring managed and serverless options that reduce operational effort.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does SAA-C03 have?",
      answer: "65 questions in 130 minutes. 50 are scored and 15 are unscored.",
    },
    {
      question: "What score do I need to pass?",
      answer: "A scaled score of 720 out of 1,000.",
    },
    {
      question: "Are there prerequisites?",
      answer:
        "No. AWS recommends at least one year of hands-on experience designing cloud solutions on AWS.",
    },
    {
      question: "Are CertRamp's SAA-C03 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "SAA-C03 Exam Guide 2026: AWS Solutions Architect Associate",
    description:
      "AWS SAA-C03 guide: 65 questions in 130 minutes, 720 to pass, four domains with weights, core services, common mistakes and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
