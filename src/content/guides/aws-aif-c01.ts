import type { ExamGuide } from "@/config/types";

/**
 * AWS AIF-C01 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const awsAifC01Guide: ExamGuide = {
  slug: "aws-aif-c01",
  summary:
    "AWS AIF-C01 is the exam for AWS Certified AI Practitioner. You get 90 minutes for 65 questions, of which 50 are scored, and need a scaled score of 700 out of 1,000. The five domains are Fundamentals of AI and ML (20%), Fundamentals of GenAI (24%), Applications of Foundation Models (28%), Guidelines for Responsible AI (14%) and Security, Compliance, and Governance for AI Solutions (14%). The current exam guide is version 1.2 from 29 October 2026.",
  whoFor: [
    "Business and technical professionals who work with AI on AWS",
    "Beginners who want a recognized AI foundation certificate",
    "Cloud Practitioner holders adding AI skills",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AIF-C01 actually tests",
      paragraphs: [
        "The exam guide has five domains: Fundamentals of AI and ML (20%), Fundamentals of GenAI (24%), Applications of Foundation Models (28%), Guidelines for Responsible AI (14%) and Security, Compliance, and Governance for AI Solutions (14%).",
        "Questions focus on understanding: types of machine learning, the ML lifecycle, generative AI concepts such as tokens and prompts, choosing between prompt engineering, RAG and fine-tuning, responsible AI and securing AI workloads. Amazon Bedrock and Amazon SageMaker appear often.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 65 questions in 90 minutes: 50 scored and 15 unscored. Besides multiple choice and multiple response, it includes ordering and matching items. You need a scaled score of 700 out of 1,000.",
        "There are no prerequisites. AWS describes the target candidate as having up to six months of exposure to AI/ML on AWS.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the exam guide",
          body: "Use the AIF-C01 guide (version 1.2) and its task statements as your checklist.",
        },
        {
          title: "Learn the ML basics",
          body: "Know supervised, unsupervised and reinforcement learning and the ML lifecycle.",
        },
        {
          title: "Understand generative AI",
          body: "Learn tokens, embeddings, prompts, temperature and the limits of foundation models.",
        },
        {
          title: "Compare customization options",
          body: "Know when to use prompt engineering, RAG or fine-tuning, and what each costs.",
        },
        {
          title: "Cover responsible AI and security",
          body: "Study bias, explainability, guardrails, data privacy and governance on AWS.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Choosing fine-tuning when prompt engineering or RAG would be enough.",
        "Ignoring responsible AI and governance, which make up 28% together.",
        "Confusing Amazon Bedrock (managed foundation models) with Amazon SageMaker (building and training models).",
        "Forgetting that generative models can hallucinate.",
        "Not practising the ordering and matching item types.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does AIF-C01 have?",
      answer: "65 questions in 90 minutes. 50 are scored and 15 are unscored.",
    },
    {
      question: "What score do I need?",
      answer: "A scaled score of 700 out of 1,000.",
    },
    {
      question: "Which item types appear?",
      answer: "Multiple choice, multiple response, ordering and matching.",
    },
    {
      question: "Are CertRamp's AIF-C01 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AIF-C01 Exam Guide 2026: AWS AI Practitioner Study Plan",
    description:
      "AWS AIF-C01 guide: 65 questions in 90 minutes, 700 to pass, five domains with weights, generative AI, RAG, responsible AI and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
