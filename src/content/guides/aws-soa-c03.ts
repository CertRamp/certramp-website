import type { ExamGuide } from "@/config/types";

/**
 * AWS Certified CloudOps Engineer - Associate (SOA-C03) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsSoaC03Guide: ExamGuide = {
  slug: "aws-soa-c03",
  summary:
    "AWS Certified CloudOps Engineer - Associate (SOA-C03) is the successor of the SysOps Administrator certification and tests deploying, managing and operating workloads on AWS. The exam has 65 questions (50 scored, 15 unscored) in 130 minutes, and you pass with a scaled score of 720. The domains are monitoring and performance optimization (22%), reliability and business continuity (22%), deployment, provisioning and automation (22%), security and compliance (16%) and networking and content delivery (18%).",
  whoFor: [
    "Cloud operations engineers and system administrators on AWS",
    "Former SysOps Administrator candidates",
    "DevOps and platform engineers responsible for production workloads",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SOA-C03 actually tests",
      paragraphs: [
        "The exam guide (version 1.2) has five domains: Monitoring, Logging, Analysis, Remediation, and Performance Optimization (22%); Reliability and Business Continuity (22%); Deployment, Provisioning, and Automation (22%); Security and Compliance (16%); and Networking and Content Delivery (18%).",
        "Questions focus on operating real environments: CloudWatch metrics, alarms and logs, auto scaling, backups and multi-AZ designs, CloudFormation and Systems Manager automation, IAM and encryption, and VPC networking, Route 53 and CloudFront.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions, 50 scored and 15 unscored, in 130 minutes. Questions are multiple choice or multiple response. The passing score is 720 on a scale of 100 to 1,000.",
        "There are no formal prerequisites. AWS recommends about one year of experience operating workloads on AWS plus at least one year in a related operations role.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the SOA-C03 task statements as your checklist.",
        },
        {
          title: "Master monitoring",
          body: "Practise CloudWatch metrics, alarms, logs, dashboards and EventBridge rules.",
        },
        {
          title: "Build resilient setups",
          body: "Use Auto Scaling, Elastic Load Balancing, multi-AZ databases and AWS Backup.",
        },
        {
          title: "Automate",
          body: "Practise CloudFormation and Systems Manager (Run Command, Patch Manager, Automation).",
        },
        {
          title: "Troubleshoot networking",
          body: "Work through VPC routing, security groups, NACLs, Route 53 and CloudFront issues.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Relying on old SysOps material without checking the SOA-C03 guide.",
        "Mixing up security groups (stateful) and network ACLs (stateless).",
        "Forgetting that some EC2 metrics, such as memory, need the CloudWatch agent.",
        "Skipping hands-on troubleshooting practice.",
        "Ignoring cost and performance optimization tasks.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions are on SOA-C03?",
      answer: "65 questions (50 scored, 15 unscored) in 130 minutes.",
    },
    {
      question: "What is the passing score?",
      answer: "720 on a scale of 100 to 1,000.",
    },
    {
      question: "Is CloudOps Engineer the new SysOps Administrator?",
      answer:
        "Yes. SOA-C03 is the CloudOps Engineer - Associate exam, which replaced the SysOps Administrator - Associate certification.",
    },
    {
      question: "Are CertRamp's SOA-C03 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AWS SOA-C03 Exam Guide 2026: CloudOps Engineer Associate",
    description:
      "AWS CloudOps Engineer - Associate SOA-C03 guide: 65 questions, 130 minutes, 720 to pass, five domains with weights and a hands-on study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
