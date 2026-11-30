import type { ExamGuide } from "@/config/types";

/**
 * AWS SAP-C03 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsSapC03Guide: ExamGuide = {
  slug: "aws-sap-c03",
  summary:
    "AWS SAP-C03 is the current exam for AWS Certified Solutions Architect - Professional; it replaced SAP-C02 on 17 November 2026. You get 180 minutes for 75 questions, of which 65 are scored, and need a scaled score of 720 out of 1,000. The five domains cover cloud architecture design including AI and ML integration (25%), security, compliance and governance (25%), cost optimization (15%), resilience, migration and business continuity (15%) and operational excellence and automation (20%).",
  whoFor: [
    "Solutions architects with two or more years of hands-on AWS design experience",
    "SAA-C03 holders who want the professional-level architecture credential",
    "Cloud engineers who design multi-account, hybrid and migration solutions for organizations",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SAP-C03 actually tests",
      paragraphs: [
        "The SAP-C03 exam guide has five domains. Architecture Design and Implementation Built for the Cloud and Security, Compliance, and Governance carry 25% each. Operational Excellence and Automation carries 20%, and Cost-Optimized Architecture Design and Resilience, Migration, and Business Continuity carry 15% each.",
        "Compared with SAP-C02, the new guide adds AI and ML integration to the design domain and responsible AI controls to the security domain, next to familiar topics such as hybrid networking, multi-account governance, disaster recovery and infrastructure as code. Questions are long scenarios with several constraints, for example cost, compliance, latency and operational effort, and two or more options often work. You must find the one that meets every stated requirement with the least complexity or cost.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 75 questions in 180 minutes: 65 are scored and 10 are unscored and not marked. Questions are multiple choice (one correct answer out of four) or multiple response (two or more correct answers out of five or more). Results are pass or fail on a scaled score from 100 to 1,000, and you need 720. Scoring is compensatory, so you do not have to pass each domain separately.",
        "You can take the exam at a Pearson VUE test center or as an online proctored exam. It is offered in English, Japanese, Korean, Portuguese (Brazil), Simplified Chinese and Spanish (Latin America). There are no formal prerequisites; AWS recommends two or more years of experience designing and implementing solutions on AWS.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the SAP-C03 exam guide and comparison",
          body: "AWS publishes the SAP-C03 exam guide and a comparison with SAP-C02. Mark every task statement that is new to you, especially the AI and ML and responsible AI items.",
        },
        {
          title: "Master multi-account governance",
          body: "Know AWS Organizations, service control policies, IAM Identity Center, AWS Control Tower, cross-account roles and centralized logging. Many questions start from a multi-account environment.",
        },
        {
          title: "Know the networking patterns",
          body: "Practise Transit Gateway, VPC peering, PrivateLink, Direct Connect with VPN backup, Route 53 routing policies and VPC endpoints, including their cost implications.",
        },
        {
          title: "Compare disaster recovery and migration options",
          body: "Be able to choose between backup and restore, pilot light, warm standby and multi-site active-active by RTO, RPO and cost, and to match migration strategies to the right AWS migration services.",
        },
        {
          title: "Practise long scenarios against the clock",
          body: "With about 2.4 minutes per question, reading speed matters. Train yourself to find the decisive constraint in each scenario and eliminate options that break it.",
        },
        {
          title: "Book when you pass with a margin",
          body: "Book once you pass several full timed practice exams clearly, not just barely, because the real scenarios are long and tiring.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with SAP-C02 material only. SAP-C03 adds AI and ML integration and responsible AI controls.",
        "Picking the most powerful solution instead of the one that meets the requirements with the least operational overhead or cost.",
        "Overlooking a single constraint in a long scenario, such as an existing contract, a compliance rule or a latency target.",
        "Treating security as a single-account topic. Professional-level questions expect organization-wide guardrails.",
        "Running out of time. Practise full-length exams, not just individual questions.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does SAP-C03 have?",
      answer: "75 questions in 180 minutes. 65 are scored and 10 are unscored.",
    },
    {
      question: "What score do I need to pass SAP-C03?",
      answer: "A scaled score of 720 on a scale from 100 to 1,000. Scoring is compensatory across the domains.",
    },
    {
      question: "When did SAP-C03 replace SAP-C02?",
      answer: "SAP-C03 replaced SAP-C02 on 17 November 2026; 16 November 2026 was the last day to take SAP-C02.",
    },
    {
      question: "Do I need the Associate certification first?",
      answer:
        "No. There are no formal prerequisites. AWS recommends two or more years of experience designing and implementing solutions on AWS.",
    },
    {
      question: "Are CertRamp's SAP-C03 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published SAP-C03 exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "SAP-C03 Exam Guide 2026: AWS SA Pro Domains & Study Plan",
    description:
      "AWS SAP-C03 guide: 75 questions in 180 minutes, 720 to pass, five domains with weights, what changed from SAP-C02 and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
