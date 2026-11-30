import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS CLF-C02 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: CLF-C02 Exam Guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
};

export const awsClfC02Questions: PracticeQuestionSet = {
  slug: "aws-clf-c02",
  intro:
    "12 original CLF-C02 practice questions across the four domains of the AWS exam guide, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title:
      "CLF-C02 Practice Questions with Answers (AWS Cloud Practitioner, 2026)",
    description:
      "12 free, original AWS Cloud Practitioner practice questions on cloud concepts, security, services, pricing and support, each fully explained.",
  },
  questions: [
    {
      id: "clfc02-01",
      domain: "d1",
      objective: "Cloud Concepts",
      difficulty: "foundation",
      question:
        "A company wants to stop buying servers in advance for expected peak loads and pay only for what it uses. Which cloud benefit is this?",
      options: [
        {
          id: "A",
          text: "Trade fixed expense for variable expense",
          rationale:
            "Correct. You pay for capacity as you use it instead of investing upfront.",
        },
        {
          id: "B",
          text: "Increase the time to market",
          rationale: "The cloud usually reduces time to market.",
        },
        {
          id: "C",
          text: "Stop using encryption",
          rationale: "Encryption is unrelated to this benefit.",
        },
        {
          id: "D",
          text: "Lock in to a single data center",
          rationale: "Cloud does not require a single data center.",
        },
      ],
      answer: "A",
      explanation:
        "Other benefits include economies of scale, elasticity and going global in minutes.",
      reference: REF,
    },
    {
      id: "clfc02-02",
      domain: "d1",
      objective: "Cloud Concepts",
      difficulty: "foundation",
      question:
        "An application must keep running if one data center in a Region fails. Which design helps?",
      options: [
        {
          id: "A",
          text: "Deploying in a single Availability Zone",
          rationale: "One AZ is a single point of failure.",
        },
        {
          id: "B",
          text: "Using edge locations only",
          rationale:
            "Edge locations cache content; they do not run the main application.",
        },
        {
          id: "C",
          text: "Deploying across multiple Availability Zones",
          rationale:
            "Correct. AZs are separate, isolated locations within a Region.",
        },
        {
          id: "D",
          text: "Using a larger instance",
          rationale: "Size does not protect against a data center failure.",
        },
      ],
      answer: "C",
      explanation:
        "For protection against a Regional outage, use multiple Regions.",
      reference: REF,
    },
    {
      id: "clfc02-03",
      domain: "d1",
      objective: "Cloud Concepts",
      difficulty: "intermediate",
      question:
        "Which AWS Well-Architected Framework pillar focuses on the ability of a workload to recover from failures and meet demand?",
      options: [
        {
          id: "A",
          text: "Cost Optimization",
          rationale: "Cost Optimization is about avoiding unnecessary costs.",
        },
        {
          id: "B",
          text: "Reliability",
          rationale:
            "Correct. Reliability covers recovery from failures and handling demand.",
        },
        {
          id: "C",
          text: "Sustainability",
          rationale: "Sustainability is about environmental impact.",
        },
        {
          id: "D",
          text: "Performance Efficiency",
          rationale:
            "Performance Efficiency is about using resources efficiently.",
        },
      ],
      answer: "B",
      explanation:
        "The six pillars are operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.",
      reference: REF,
    },
    {
      id: "clfc02-04",
      domain: "d2",
      objective: "Security and Compliance",
      difficulty: "foundation",
      question:
        "Under the shared responsibility model, who is responsible for patching the guest operating system on Amazon EC2?",
      options: [
        {
          id: "A",
          text: "AWS",
          rationale: "AWS manages the infrastructure, not the guest OS on EC2.",
        },
        {
          id: "B",
          text: "The customer",
          rationale:
            "Correct. On EC2 the customer manages the guest operating system.",
        },
        {
          id: "C",
          text: "The internet provider",
          rationale: "ISPs provide connectivity only.",
        },
        {
          id: "D",
          text: "Nobody",
          rationale: "Operating systems need patching.",
        },
      ],
      answer: "B",
      explanation:
        "With managed services such as Amazon RDS, AWS takes over more of these tasks.",
      reference: REF,
    },
    {
      id: "clfc02-05",
      domain: "d2",
      objective: "Security and Compliance",
      difficulty: "foundation",
      question: "What is the best practice for the AWS account root user?",
      options: [
        {
          id: "A",
          text: "Use it for daily administration",
          rationale: "Daily use increases risk.",
        },
        {
          id: "B",
          text: "Share its credentials with the team",
          rationale: "Sharing removes accountability.",
        },
        {
          id: "C",
          text: "Delete it",
          rationale: "The root user cannot be deleted.",
        },
        {
          id: "D",
          text: "Enable MFA and use it only for tasks that require it",
          rationale:
            "Correct. Daily work should use IAM identities with least privilege.",
        },
      ],
      answer: "D",
      explanation:
        "Create administrative users or use IAM Identity Center for everyday tasks.",
      reference: REF,
    },
    {
      id: "clfc02-06",
      domain: "d2",
      objective: "Security and Compliance",
      difficulty: "intermediate",
      question:
        "Where can a customer download AWS compliance reports such as SOC reports?",
      options: [
        {
          id: "A",
          text: "Amazon Inspector",
          rationale: "Inspector scans workloads for vulnerabilities.",
        },
        {
          id: "B",
          text: "AWS Trusted Advisor",
          rationale: "Trusted Advisor gives best-practice checks.",
        },
        {
          id: "C",
          text: "AWS Artifact",
          rationale:
            "Correct. Artifact provides on-demand access to AWS compliance reports and agreements.",
        },
        {
          id: "D",
          text: "AWS Cost Explorer",
          rationale: "Cost Explorer analyzes spending.",
        },
      ],
      answer: "C",
      explanation:
        "Compliance of the customer's own workloads remains the customer's responsibility.",
      reference: REF,
    },
    {
      id: "clfc02-07",
      domain: "d2",
      objective: "Security and Compliance",
      difficulty: "intermediate",
      question:
        "A company wants to detect suspicious activity, such as unusual API calls, in its AWS account. Which service fits?",
      options: [
        {
          id: "A",
          text: "AWS Snowball",
          rationale: "Snowball moves large data sets physically.",
        },
        { id: "B", text: "AWS Budgets", rationale: "Budgets track costs." },
        {
          id: "C",
          text: "Amazon S3 Glacier",
          rationale: "Glacier is archival storage.",
        },
        {
          id: "D",
          text: "Amazon GuardDuty",
          rationale:
            "Correct. GuardDuty is a threat detection service that analyzes account activity.",
        },
      ],
      answer: "D",
      explanation:
        "AWS CloudTrail records API activity; GuardDuty analyzes such data for threats.",
      reference: REF,
    },
    {
      id: "clfc02-08",
      domain: "d3",
      objective: "Cloud Technology and Services",
      difficulty: "foundation",
      question:
        "Which service runs code in response to events without managing servers?",
      options: [
        {
          id: "A",
          text: "Amazon EC2",
          rationale: "EC2 provides virtual servers that you manage.",
        },
        {
          id: "B",
          text: "AWS Lambda",
          rationale:
            "Correct. Lambda is serverless compute triggered by events.",
        },
        { id: "C", text: "Amazon EBS", rationale: "EBS is block storage." },
        { id: "D", text: "Amazon VPC", rationale: "VPC is a private network." },
      ],
      answer: "B",
      explanation: "Lambda charges for the compute time used.",
      reference: REF,
    },
    {
      id: "clfc02-09",
      domain: "d3",
      objective: "Cloud Technology and Services",
      difficulty: "foundation",
      question:
        "Which service provides object storage for files such as images and backups?",
      options: [
        {
          id: "A",
          text: "Amazon RDS",
          rationale: "RDS is a managed relational database.",
        },
        {
          id: "B",
          text: "Amazon DynamoDB",
          rationale: "DynamoDB is a NoSQL database.",
        },
        {
          id: "C",
          text: "Amazon S3",
          rationale:
            "Correct. S3 stores objects in buckets with high durability.",
        },
        { id: "D", text: "AWS Lambda", rationale: "Lambda runs code." },
      ],
      answer: "C",
      explanation: "S3 storage classes help optimize cost by access pattern.",
      reference: REF,
    },
    {
      id: "clfc02-10",
      domain: "d3",
      objective: "Cloud Technology and Services",
      difficulty: "intermediate",
      question:
        "A company wants a managed relational database without handling operating system patches or backups manually. Which service fits?",
      options: [
        {
          id: "A",
          text: "Amazon RDS",
          rationale:
            "Correct. RDS manages tasks such as patching, backups and failover.",
        },
        {
          id: "B",
          text: "Amazon EC2 with a self-installed database",
          rationale: "This leaves database administration to the customer.",
        },
        { id: "C", text: "Amazon S3", rationale: "S3 is object storage." },
        {
          id: "D",
          text: "Amazon CloudFront",
          rationale: "CloudFront is a content delivery network.",
        },
      ],
      answer: "A",
      explanation:
        "Amazon Aurora is a high-performance relational engine within RDS.",
      reference: REF,
    },
    {
      id: "clfc02-11",
      domain: "d3",
      objective: "Cloud Technology and Services",
      difficulty: "intermediate",
      question:
        "A website must be delivered with low latency to users around the world. Which service helps most?",
      options: [
        {
          id: "A",
          text: "AWS Direct Connect",
          rationale: "Direct Connect links on-premises networks to AWS.",
        },
        {
          id: "B",
          text: "Amazon EBS",
          rationale: "EBS is block storage for EC2.",
        },
        {
          id: "C",
          text: "AWS Organizations",
          rationale: "Organizations manages multiple accounts.",
        },
        {
          id: "D",
          text: "Amazon CloudFront",
          rationale:
            "Correct. CloudFront caches content at edge locations close to users.",
        },
      ],
      answer: "D",
      explanation:
        "Route 53 can additionally route users to the closest healthy endpoint.",
      reference: REF,
    },
    {
      id: "clfc02-12",
      domain: "d4",
      objective: "Billing, Pricing, and Support",
      difficulty: "intermediate",
      question:
        "A company wants an alert when its monthly AWS spending is forecast to exceed a set amount. Which service fits?",
      options: [
        {
          id: "A",
          text: "AWS Budgets",
          rationale: "Correct. Budgets can alert on actual or forecast costs.",
        },
        {
          id: "B",
          text: "AWS Artifact",
          rationale: "Artifact provides compliance reports.",
        },
        {
          id: "C",
          text: "Amazon Macie",
          rationale: "Macie discovers sensitive data in S3.",
        },
        {
          id: "D",
          text: "AWS Shield",
          rationale: "Shield protects against DDoS attacks.",
        },
      ],
      answer: "A",
      explanation:
        "Cost Explorer helps analyze past spending; Budgets helps control future spending.",
      reference: REF,
    },
  ],
};
