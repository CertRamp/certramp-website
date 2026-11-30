import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS AIF-C01 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: AIF-C01 Exam Guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html",
};

export const awsAifC01Questions: PracticeQuestionSet = {
  slug: "aws-aif-c01",
  intro:
    "12 original AIF-C01 practice questions across the five domains of the AWS exam guide, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title:
      "AIF-C01 Practice Questions with Answers (AWS AI Practitioner, 2026)",
    description:
      "12 free, original AWS AI Practitioner practice questions on ML basics, generative AI, foundation models, responsible AI and security.",
  },
  questions: [
    {
      id: "aifc01-01",
      domain: "d1",
      objective: "Fundamentals of AI and ML",
      difficulty: "foundation",
      question:
        "A model is trained on emails labeled as spam or not spam. Which type of machine learning is this?",
      options: [
        {
          id: "A",
          text: "Unsupervised learning",
          rationale: "Unsupervised learning uses unlabeled data.",
        },
        {
          id: "B",
          text: "Supervised learning",
          rationale: "Correct. The model learns from labeled examples.",
        },
        {
          id: "C",
          text: "Reinforcement learning",
          rationale: "Reinforcement learning learns from rewards.",
        },
        {
          id: "D",
          text: "Rule-based programming",
          rationale: "Fixed rules are not machine learning.",
        },
      ],
      answer: "B",
      explanation:
        "Classification and regression are typical supervised tasks.",
      reference: REF,
    },
    {
      id: "aifc01-02",
      domain: "d1",
      objective: "Fundamentals of AI and ML",
      difficulty: "intermediate",
      question:
        "A model performs very well on training data but poorly on new data. What is the most likely problem?",
      options: [
        {
          id: "A",
          text: "Overfitting",
          rationale:
            "Correct. The model has memorized the training data and generalizes poorly.",
        },
        {
          id: "B",
          text: "Underfitting",
          rationale:
            "Underfitting would show poor results on training data too.",
        },
        {
          id: "C",
          text: "Too much test data",
          rationale: "Test data size does not cause this pattern.",
        },
        {
          id: "D",
          text: "Encryption of the data",
          rationale: "Encryption does not affect model generalization.",
        },
      ],
      answer: "A",
      explanation:
        "More diverse data, regularization or a simpler model can reduce overfitting.",
      reference: REF,
    },
    {
      id: "aifc01-03",
      domain: "d2",
      objective: "Fundamentals of GenAI",
      difficulty: "foundation",
      question: "What are tokens in the context of large language models?",
      options: [
        {
          id: "A",
          text: "Passwords for model access",
          rationale: "Tokens here are not credentials.",
        },
        {
          id: "B",
          text: "Units of text, such as words or parts of words, that the model processes",
          rationale: "Correct. Models read and generate text as tokens.",
        },
        {
          id: "C",
          text: "Hardware components",
          rationale: "Tokens are not hardware.",
        },
        {
          id: "D",
          text: "Billing invoices",
          rationale: "Tokens influence cost but are not invoices.",
        },
      ],
      answer: "B",
      explanation: "Usage and context limits are often measured in tokens.",
      reference: REF,
    },
    {
      id: "aifc01-04",
      domain: "d2",
      objective: "Fundamentals of GenAI",
      difficulty: "intermediate",
      question:
        "A team wants more varied, creative answers from a model. Which inference parameter should it increase?",
      options: [
        {
          id: "A",
          text: "Temperature",
          rationale:
            "Correct. Higher temperature increases randomness and variety.",
        },
        {
          id: "B",
          text: "The number of training epochs",
          rationale: "Epochs relate to training, not inference.",
        },
        {
          id: "C",
          text: "The model's storage size",
          rationale: "Storage size does not affect output variety.",
        },
        {
          id: "D",
          text: "The network bandwidth",
          rationale: "Bandwidth does not change answers.",
        },
      ],
      answer: "A",
      explanation:
        "Lower temperature makes output more focused and predictable.",
      reference: REF,
    },
    {
      id: "aifc01-05",
      domain: "d2",
      objective: "Fundamentals of GenAI",
      difficulty: "intermediate",
      question:
        "Why can a generative AI model produce confident but incorrect statements?",
      options: [
        {
          id: "A",
          text: "Because it always searches the internet",
          rationale: "Most models do not search the internet by default.",
        },
        {
          id: "B",
          text: "Because it is encrypted",
          rationale: "Encryption does not cause wrong answers.",
        },
        {
          id: "C",
          text: "Because it generates likely text based on patterns, not verified facts, which can lead to hallucinations",
          rationale: "Correct. Hallucinations are a known limitation.",
        },
        {
          id: "D",
          text: "Because it has too few users",
          rationale: "Usage does not cause hallucinations.",
        },
      ],
      answer: "C",
      explanation: "Grounding with RAG and human review reduce the risk.",
      reference: REF,
    },
    {
      id: "aifc01-06",
      domain: "d3",
      objective: "Applications of Foundation Models",
      difficulty: "intermediate",
      question:
        "A company wants a chatbot that answers from its internal documents, which change often, without retraining a model. Which approach fits?",
      options: [
        {
          id: "A",
          text: "Retrieval-augmented generation (RAG)",
          rationale:
            "Correct. RAG retrieves current documents at query time to ground answers.",
        },
        {
          id: "B",
          text: "Training a model from scratch",
          rationale: "This is costly and slow.",
        },
        {
          id: "C",
          text: "Fine-tuning every day",
          rationale:
            "Frequent fine-tuning is expensive and still lags behind changes.",
        },
        {
          id: "D",
          text: "Using a larger GPU",
          rationale: "Hardware does not add company knowledge.",
        },
      ],
      answer: "A",
      explanation: "Amazon Bedrock Knowledge Bases provide managed RAG.",
      reference: REF,
    },
    {
      id: "aifc01-07",
      domain: "d3",
      objective: "Applications of Foundation Models",
      difficulty: "foundation",
      question:
        "Which AWS service gives access to foundation models from several providers through a single API?",
      options: [
        {
          id: "A",
          text: "AWS Snowball",
          rationale: "Snowball moves data physically.",
        },
        {
          id: "B",
          text: "Amazon EC2 Auto Scaling",
          rationale: "Auto Scaling adjusts instance capacity.",
        },
        {
          id: "C",
          text: "Amazon Bedrock",
          rationale:
            "Correct. Bedrock offers managed access to multiple foundation models.",
        },
        {
          id: "D",
          text: "Amazon Route 53",
          rationale: "Route 53 is a DNS service.",
        },
      ],
      answer: "C",
      explanation:
        "Amazon SageMaker is used to build, train and deploy your own models.",
      reference: REF,
    },
    {
      id: "aifc01-08",
      domain: "d3",
      objective: "Applications of Foundation Models",
      difficulty: "intermediate",
      question:
        "Answers from a model are good but too long and not in the required format. What should be tried first?",
      options: [
        {
          id: "A",
          text: "Fine-tune the model",
          rationale: "Fine-tuning is more expensive than adjusting the prompt.",
        },
        {
          id: "B",
          text: "Switch to a different AWS Region",
          rationale: "The Region does not change output format.",
        },
        {
          id: "C",
          text: "Improve the prompt with clear format and length instructions and an example",
          rationale: "Correct. Prompt engineering is the cheapest first step.",
        },
        {
          id: "D",
          text: "Add more storage",
          rationale: "Storage does not affect output.",
        },
      ],
      answer: "C",
      explanation:
        "Move to RAG or fine-tuning only if prompting is not enough.",
      reference: REF,
    },
    {
      id: "aifc01-09",
      domain: "d4",
      objective: "Guidelines for Responsible AI",
      difficulty: "intermediate",
      question:
        "A hiring model selects candidates from one group much more often than others with similar qualifications. Which responsible AI concern is this?",
      options: [
        { id: "A", text: "Latency", rationale: "Speed is not the issue." },
        {
          id: "B",
          text: "Bias and fairness",
          rationale:
            "Correct. The model treats similar candidates differently based on group.",
        },
        { id: "C", text: "Storage cost", rationale: "Cost is unrelated." },
        {
          id: "D",
          text: "Availability",
          rationale: "The system is available; the outputs are unfair.",
        },
      ],
      answer: "B",
      explanation:
        "Diverse training data, fairness metrics and human review help address bias.",
      reference: REF,
    },
    {
      id: "aifc01-10",
      domain: "d4",
      objective: "Guidelines for Responsible AI",
      difficulty: "foundation",
      question:
        "Why is explainability important for AI systems that make decisions about people?",
      options: [
        {
          id: "A",
          text: "It makes the model faster",
          rationale: "Explainability does not speed up models.",
        },
        {
          id: "B",
          text: "It removes the need for testing",
          rationale: "Testing is still needed.",
        },
        {
          id: "C",
          text: "It lowers storage costs",
          rationale: "Explainability is unrelated to storage.",
        },
        {
          id: "D",
          text: "It helps people understand and challenge how decisions are made",
          rationale:
            "Correct. Explainability supports trust, accountability and compliance.",
        },
      ],
      answer: "D",
      explanation:
        "Amazon SageMaker Clarify can help detect bias and explain model predictions.",
      reference: REF,
    },
    {
      id: "aifc01-11",
      domain: "d5",
      objective: "Security, Compliance, and Governance for AI Solutions",
      difficulty: "intermediate",
      question:
        "A company must block a generative AI application from returning harmful content or personal data. Which feature fits on Amazon Bedrock?",
      options: [
        {
          id: "A",
          text: "AWS Snowball",
          rationale: "Snowball transfers data physically.",
        },
        { id: "B", text: "AWS Budgets", rationale: "Budgets track spending." },
        {
          id: "C",
          text: "Amazon CloudFront",
          rationale: "CloudFront delivers content.",
        },
        {
          id: "D",
          text: "Amazon Bedrock Guardrails",
          rationale:
            "Correct. Guardrails filter harmful content and can mask sensitive information.",
        },
      ],
      answer: "D",
      explanation: "Guardrails work alongside IAM, encryption and logging.",
      reference: REF,
    },
    {
      id: "aifc01-12",
      domain: "d5",
      objective: "Security, Compliance, and Governance for AI Solutions",
      difficulty: "intermediate",
      question:
        "Who is responsible for controlling which users can call a foundation model in a company's AWS account?",
      options: [
        {
          id: "A",
          text: "AWS alone",
          rationale:
            "AWS secures the service; the customer controls access in its account.",
        },
        {
          id: "B",
          text: "The model provider",
          rationale: "Model providers do not manage the customer's IAM.",
        },
        { id: "C", text: "Nobody", rationale: "Access must be controlled." },
        {
          id: "D",
          text: "The customer, using IAM policies",
          rationale:
            "Correct. Under shared responsibility, customers manage access to their resources.",
        },
      ],
      answer: "D",
      explanation: "Apply least privilege and log model invocations for audit.",
      reference: REF,
    },
  ],
};
