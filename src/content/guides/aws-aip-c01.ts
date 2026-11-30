import type { ExamGuide } from "@/config/types";

/**
 * AWS AIP-C01 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsAipC01Guide: ExamGuide = {
  slug: "aws-aip-c01",
  summary:
    "AWS AIP-C01 is the exam for AWS Certified Generative AI Developer - Professional. It tests how you design, build, secure and run generative AI applications on AWS. You get 180 minutes for 75 questions, of which 65 are scored, and need a scaled score of 750 out of 1,000. The largest domain is foundation model integration, data management and compliance at 31%, followed by implementation and integration (26%), AI safety, security and governance (20%), operational efficiency (12%) and testing and troubleshooting (11%).",
  whoFor: [
    "Developers who build production generative AI applications on AWS",
    "ML and data engineers moving into retrieval-augmented generation and agentic AI",
    "Solutions architects who design Amazon Bedrock based solutions",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AIP-C01 actually tests",
      paragraphs: [
        "The exam guide has five domains: Foundation Model Integration, Data Management, and Compliance (31%); Implementation and Integration (26%); AI Safety, Security, and Governance (20%); Operational Efficiency and Optimization for GenAI Applications (12%); and Testing, Validation, and Troubleshooting (11%).",
        "Expect scenario questions about choosing and configuring foundation models, building data pipelines and vector stores for retrieval, prompt engineering and governance, agentic AI with tool integrations, deployment and API integration patterns, input and output safety controls, data privacy, cost and latency optimization, monitoring, evaluation and troubleshooting. Most scenarios revolve around Amazon Bedrock and the AWS services around it.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 75 questions in 180 minutes: 65 are scored and 10 are unscored. Questions are multiple choice (one correct answer out of four) or multiple response (two or more correct answers out of five or more). Results are pass or fail on a scaled score from 100 to 1,000; you need 750, and scoring is compensatory across domains.",
        "You can test at a Pearson VUE center or online with a proctor, in English, Japanese, Korean or Simplified Chinese. There are no formal prerequisites. AWS recommends two or more years building production-grade applications, general AI/ML or data engineering experience and one year of hands-on experience implementing generative AI solutions.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Work through the exam guide task by task",
          body: "AWS lists every task statement in the AIP-C01 exam guide. Rate yourself on each one and spend most time on Domains 1 and 2, which together make up 57%.",
        },
        {
          title: "Build a retrieval-augmented generation app",
          body: "Create a small RAG application with Amazon Bedrock Knowledge Bases or your own vector store. Experiment with chunking, embeddings, metadata filters and retrieval settings.",
        },
        {
          title: "Add an agent with tools",
          body: "Build an agent that calls APIs or Lambda functions as tools, and learn how to control which actions it may take and how to handle errors.",
        },
        {
          title: "Secure and govern it",
          body: "Add guardrails for harmful content and personal data, least-privilege IAM, encryption, logging of model invocations and a review of responsible AI risks.",
        },
        {
          title: "Measure, optimize and evaluate",
          body: "Compare models for cost and latency, use streaming and batch where appropriate, set up monitoring and run evaluations of answer quality before and after changes.",
        },
        {
          title: "Practise long scenarios",
          body: "Take full timed practice exams. Professional-level questions are long, and several answers may work; find the one that meets every requirement with the least effort.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Assuming fine-tuning is the answer to every knowledge gap. Retrieval is often cheaper and keeps answers current.",
        "Treating safety as an afterthought. AI safety, security and governance is a fifth of the exam.",
        "Ignoring cost and latency trade-offs between models, invocation modes and throughput options.",
        "Not knowing how to evaluate a generative AI application before changing prompts or models.",
        "Giving agents broad permissions. Least privilege applies to tools and actions too.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does AIP-C01 have?",
      answer: "75 questions in 180 minutes. 65 are scored and 10 are unscored.",
    },
    {
      question: "What score do I need to pass AIP-C01?",
      answer: "A scaled score of 750 on a scale from 100 to 1,000.",
    },
    {
      question: "Which languages is AIP-C01 offered in?",
      answer: "English, Japanese, Korean and Simplified Chinese.",
    },
    {
      question: "Are there prerequisites?",
      answer:
        "No formal prerequisites. AWS recommends two or more years building production-grade applications, AI/ML or data engineering experience and one year of hands-on generative AI work.",
    },
    {
      question: "Are CertRamp's AIP-C01 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published AIP-C01 exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AIP-C01 Exam Guide 2026: AWS GenAI Developer Pro Study Plan",
    description:
      "AWS AIP-C01 guide: 75 questions in 180 minutes, 750 to pass, five domains with weights, RAG, agents, safety and evaluation, plus a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
