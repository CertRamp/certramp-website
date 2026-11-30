import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AIP-C01 sample questions: ORIGINAL questions written by CertRamp against the
 * AWS AIP-C01 exam guide. Not taken from the paid practice exams, not recalled exam
 * content and not presented as real exam questions.
 */
const GUIDE = {
  label: "AWS: AIP-C01 Exam Guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
};

export const awsAipC01Questions: PracticeQuestionSet = {
  slug: "aws-aip-c01",
  intro:
    "16 original AIP-C01 practice questions across the five domains of the AWS exam guide, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AIP-C01 Practice Questions with Answers (AWS GenAI Developer, 2026)",
    description:
      "16 free, original AIP-C01 practice questions on foundation models, RAG, vector stores, agents, guardrails, cost, monitoring and evaluation, each fully explained.",
  },
  questions: [
    /* ── Domain 1 (31%) ───────────────────────────────────────────────────── */
    {
      id: "aipc01-d1-rag-vs-ft",
      domain: "d1",
      objective: "Analyze requirements and design GenAI solutions.",
      difficulty: "intermediate",
      question:
        "A company wants a chatbot that answers questions about its product manuals, which change every week. Answers must reflect the latest version without retraining models. Which approach fits best?",
      options: [
        { id: "A", text: "Fine-tune a foundation model on the manuals every week", rationale: "Weekly fine-tuning is costly, slow and still lags behind the latest changes." },
        { id: "B", text: "Retrieval-augmented generation that retrieves relevant manual sections at query time", rationale: "Correct. RAG grounds answers in the current documents without retraining." },
        { id: "C", text: "Put all manuals into every prompt", rationale: "This quickly exceeds context limits and makes every request expensive." },
        { id: "D", text: "Train a new model from scratch each month", rationale: "Training from scratch is far more expensive and does not meet the weekly requirement." },
      ],
      answer: "B",
      explanation:
        "RAG suits knowledge that changes often or must be cited. Fine-tuning is better for changing style, format or behavior than for adding fresh facts.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d1-chunking",
      domain: "d1",
      objective: "Implement data validation and processing pipelines for FM consumption.",
      difficulty: "intermediate",
      question:
        "A RAG application often returns incomplete answers because relevant information is split across many very small chunks, and retrieval misses the context around them. What should the developer try first?",
      options: [
        { id: "A", text: "Switch to a larger foundation model", rationale: "A bigger model cannot use context that retrieval never returns." },
        { id: "B", text: "Remove the vector store and rely on the model's knowledge", rationale: "This removes grounding in company data entirely." },
        { id: "C", text: "Lower the model temperature to zero", rationale: "Temperature affects randomness of generation, not retrieval completeness." },
        { id: "D", text: "Adjust the chunking strategy, for example larger chunks with overlap or hierarchical chunking", rationale: "Correct. Chunk size and overlap strongly influence whether retrieved passages carry enough context." },
      ],
      answer: "D",
      explanation:
        "Retrieval quality is usually the first thing to check when RAG answers are incomplete. Metadata filters and the number of retrieved results also matter.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d1-vector-store",
      domain: "d1",
      objective: "Design and implement vector store solutions.",
      difficulty: "intermediate",
      question:
        "A team already runs Amazon Aurora PostgreSQL for its application and wants to add vector similarity search for RAG with minimal new infrastructure. Which option fits best?",
      options: [
        { id: "A", text: "Use the pgvector extension in the existing Aurora PostgreSQL database", rationale: "Correct. pgvector adds vector storage and similarity search to PostgreSQL without a separate system." },
        { id: "B", text: "Store embeddings as CSV files in Amazon S3 and scan them for every query", rationale: "Scanning files for every query does not provide efficient similarity search." },
        { id: "C", text: "Use Amazon Route 53 to store the embeddings", rationale: "Route 53 is a DNS service." },
        { id: "D", text: "Keep embeddings only in Lambda memory", rationale: "Lambda memory is temporary and not shared between invocations." },
      ],
      answer: "A",
      explanation:
        "Other managed options include Amazon OpenSearch Service and OpenSearch Serverless vector search. The best choice depends on scale, existing skills and query features.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d1-prompt-management",
      domain: "d1",
      objective: "Implement prompt engineering strategies and governance for FM interactions.",
      difficulty: "foundation",
      question:
        "Several teams change prompts directly in application code, and nobody knows which prompt version produced which results. What improves governance most?",
      options: [
        { id: "A", text: "Let each developer keep prompts in personal notes", rationale: "This makes the problem worse." },
        { id: "B", text: "Stop using prompts altogether", rationale: "Prompts are required to use foundation models." },
        { id: "C", text: "Manage prompts centrally as versioned templates, with review before changes go to production", rationale: "Correct. Versioned, reviewed prompt templates make changes traceable and testable." },
        { id: "D", text: "Increase the maximum output tokens", rationale: "Output length has nothing to do with prompt governance." },
      ],
      answer: "C",
      explanation:
        "Amazon Bedrock Prompt Management is one way to store and version prompts. Linking prompt versions to evaluation results makes regressions visible.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d1-model-selection",
      domain: "d1",
      objective: "Select and configure FMs.",
      difficulty: "intermediate",
      question:
        "A classification task on short support tickets runs millions of times per day. A large model gives excellent results but is expensive and slow. What should the developer do?",
      options: [
        { id: "A", text: "Keep the large model because quality is the only criterion", rationale: "The scenario explicitly raises cost and latency as problems." },
        { id: "B", text: "Evaluate smaller, faster models on a representative test set and choose the cheapest one that meets the quality target", rationale: "Correct. Evaluation-driven model selection balances quality, cost and latency." },
        { id: "C", text: "Pick a model at random", rationale: "Model choice should be based on measured results." },
        { id: "D", text: "Double the prompt length to give the model more instructions", rationale: "Longer prompts increase cost and latency." },
      ],
      answer: "B",
      explanation:
        "For simple, high-volume tasks, smaller models often reach the required quality at a fraction of the cost. Measure before deciding.",
      reference: GUIDE,
    },

    /* ── Domain 2 (26%) ───────────────────────────────────────────────────── */
    {
      id: "aipc01-d2-agent-tools",
      domain: "d2",
      objective: "Implement agentic AI solutions and tool integrations.",
      difficulty: "intermediate",
      question:
        "An assistant must look up order status in an internal system and create return requests when customers ask. Which design fits best?",
      options: [
        { id: "A", text: "Fine-tune the model on last year's orders", rationale: "Training data cannot reflect live order status or perform actions." },
        { id: "B", text: "Paste the whole order database into the system prompt", rationale: "This is impractical, insecure and outdated immediately." },
        { id: "C", text: "Let the model generate SQL and run it directly with administrator rights", rationale: "Unrestricted database access by a model is a serious security risk." },
        { id: "D", text: "An agent with defined tools (for example API calls through AWS Lambda) for order lookup and return creation, each with least-privilege permissions", rationale: "Correct. Tools let the agent act on live systems in a controlled way." },
      ],
      answer: "D",
      explanation:
        "Amazon Bedrock Agents use action groups to call APIs. Sensitive actions can require user confirmation, and each tool should only have the permissions it needs.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d2-streaming",
      domain: "d2",
      objective: "Implement FM API integrations.",
      difficulty: "foundation",
      question:
        "Users of a chat application complain that they wait several seconds before seeing any part of long answers. What improves the perceived responsiveness most directly?",
      options: [
        { id: "A", text: "Use the streaming response API so tokens appear as they are generated", rationale: "Correct. Streaming shows the beginning of the answer while the rest is still being generated." },
        { id: "B", text: "Increase the maximum output tokens", rationale: "Allowing longer answers makes waiting longer, not shorter." },
        { id: "C", text: "Switch from on-demand to batch inference", rationale: "Batch inference is for asynchronous jobs, not interactive chat." },
        { id: "D", text: "Add more retrieved documents to every prompt", rationale: "More context usually increases latency." },
      ],
      answer: "A",
      explanation:
        "Streaming reduces time to first token. Total generation time can additionally be reduced with a smaller model or shorter outputs.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d2-throughput",
      domain: "d2",
      objective: "Implement model deployment strategies.",
      difficulty: "advanced",
      question:
        "A production application has a high, steady volume of requests to a custom fine-tuned model and needs guaranteed capacity. Which Amazon Bedrock option fits best?",
      options: [
        { id: "A", text: "Batch inference jobs", rationale: "Batch inference is asynchronous and does not serve interactive production traffic." },
        { id: "B", text: "On-demand invocations with no capacity reservation", rationale: "On-demand does not guarantee dedicated capacity for a custom model under high load." },
        { id: "C", text: "Provisioned Throughput for the custom model", rationale: "Correct. Provisioned Throughput reserves model capacity, which is generally needed to serve custom models in production." },
        { id: "D", text: "Running the model in a local notebook", rationale: "A notebook is not a production deployment." },
      ],
      answer: "C",
      explanation:
        "Provisioned Throughput is billed for the reserved capacity, so it suits steady, predictable workloads. Spiky or low-volume traffic is usually cheaper on demand where available.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d2-async",
      domain: "d2",
      objective: "Design and implement enterprise integration architectures.",
      difficulty: "intermediate",
      question:
        "Every night, 200,000 documents must be summarized for a report that is read the next morning. Latency per document does not matter, but cost does. Which approach fits best?",
      options: [
        { id: "A", text: "Call the model synchronously from a web page for each document", rationale: "Synchronous web calls are fragile and inefficient for large nightly jobs." },
        { id: "B", text: "Use batch inference with input in Amazon S3 and results written back to S3", rationale: "Correct. Batch inference processes large volumes asynchronously and can be cheaper than on-demand calls." },
        { id: "C", text: "Buy Provisioned Throughput for the whole year", rationale: "Reserving capacity all year for a nightly job is usually more expensive." },
        { id: "D", text: "Process one document per day", rationale: "This would not meet the nightly requirement." },
      ],
      answer: "B",
      explanation:
        "Match the invocation mode to the workload: real-time for interactive use, batch for large offline jobs.",
      reference: GUIDE,
    },

    /* ── Domain 3 (20%) ───────────────────────────────────────────────────── */
    {
      id: "aipc01-d3-guardrails",
      domain: "d3",
      objective: "Implement input and output safety controls.",
      difficulty: "foundation",
      question:
        "A customer-facing assistant must refuse requests about a set of forbidden topics and mask credit card numbers in its answers. Which feature addresses both most directly?",
      options: [
        { id: "A", text: "Amazon Bedrock Guardrails with denied topics and sensitive information filters", rationale: "Correct. Guardrails can block defined topics and detect or mask sensitive data such as card numbers." },
        { id: "B", text: "Amazon CloudFront caching", rationale: "Caching improves delivery speed and does not filter content." },
        { id: "C", text: "AWS Cost Explorer", rationale: "Cost Explorer analyzes spending." },
        { id: "D", text: "A larger context window", rationale: "Context size does not enforce content rules." },
      ],
      answer: "A",
      explanation:
        "Guardrails apply to both user input and model output. They complement application-level checks and access controls.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d3-least-privilege",
      domain: "d3",
      objective: "Implement data security and privacy controls.",
      difficulty: "intermediate",
      question:
        "A RAG assistant for all employees retrieves from a knowledge base that includes HR documents only some employees may see. How should access be enforced?",
      options: [
        { id: "A", text: "Tell the model in the prompt not to reveal HR documents", rationale: "Prompt instructions can be bypassed and are not an access control." },
        { id: "B", text: "Remove all HR documents from the company", rationale: "This is not a realistic solution." },
        { id: "C", text: "Filter retrieval by the user's permissions, for example with metadata filters or separate knowledge bases per access level", rationale: "Correct. Documents a user may not see should never reach the model's context for that user." },
        { id: "D", text: "Encrypt the documents and give the key to everyone", rationale: "Sharing the key with everyone removes the protection." },
      ],
      answer: "C",
      explanation:
        "Enforce existing access rights at retrieval time. Model-level instructions are useful for tone and behavior, not as a security boundary.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d3-logging",
      domain: "d3",
      objective: "Implement AI governance and compliance mechanisms.",
      difficulty: "intermediate",
      question:
        "Auditors require a record of prompts and responses for a regulated generative AI application. What should the developer enable?",
      options: [
        { id: "A", text: "Amazon Bedrock model invocation logging to Amazon S3 or CloudWatch Logs, with restricted access and a retention policy", rationale: "Correct. Invocation logging records requests and responses for audit and analysis." },
        { id: "B", text: "Nothing; responses are stored by default in the user's browser", rationale: "Browser storage is not a reliable or auditable record." },
        { id: "C", text: "Screenshots taken by users", rationale: "Manual screenshots are incomplete and unreliable." },
        { id: "D", text: "AWS Trusted Advisor", rationale: "Trusted Advisor gives best-practice checks; it does not log model interactions." },
      ],
      answer: "A",
      explanation:
        "Logs may contain personal data, so they need encryption, least-privilege access and retention rules aligned with policy.",
      reference: GUIDE,
    },

    /* ── Domain 4 (12%) ───────────────────────────────────────────────────── */
    {
      id: "aipc01-d4-cost",
      domain: "d4",
      objective: "Implement cost optimization and resource efficiency strategies.",
      difficulty: "intermediate",
      question:
        "Token costs of a RAG application are high. Analysis shows every request includes 20 retrieved passages, but answers rarely use more than three. What is the most effective first step?",
      options: [
        { id: "A", text: "Switch to a model with a larger context window", rationale: "A larger window allows even more tokens and does not reduce cost." },
        { id: "B", text: "Add more passages to improve quality", rationale: "This increases cost further without evidence of better answers." },
        { id: "C", text: "Disable retrieval", rationale: "Answers would no longer be grounded in company data." },
        { id: "D", text: "Reduce the number of retrieved passages and consider reranking, then confirm quality with an evaluation", rationale: "Correct. Fewer, better passages lower input tokens while keeping answer quality." },
      ],
      answer: "D",
      explanation:
        "Input tokens often dominate RAG costs. Tune retrieval settings with measured quality, not guesswork.",
      reference: GUIDE,
    },

    /* ── Domain 5 (11%) ───────────────────────────────────────────────────── */
    {
      id: "aipc01-d5-evaluation",
      domain: "d5",
      objective: "Implement evaluation systems for GenAI.",
      difficulty: "intermediate",
      question:
        "Before switching the production model to a new version, the team wants evidence that answer quality does not get worse. What should it do?",
      options: [
        { id: "A", text: "Ask one developer to try a few questions", rationale: "A handful of ad-hoc questions is not reliable evidence." },
        { id: "B", text: "Run both models against the same representative evaluation dataset and compare metrics such as correctness and faithfulness", rationale: "Correct. A consistent evaluation set makes regressions measurable." },
        { id: "C", text: "Switch immediately and wait for complaints", rationale: "This puts users at risk and delays detection of problems." },
        { id: "D", text: "Compare only response length", rationale: "Length says little about correctness or usefulness." },
      ],
      answer: "B",
      explanation:
        "Automated evaluation (including LLM-as-a-judge) and human review can be combined. Amazon Bedrock offers model evaluation features for this purpose.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d4-monitoring",
      domain: "d4",
      objective: "Implement monitoring systems for GenAI applications.",
      difficulty: "intermediate",
      question:
        "The operations team wants to be alerted when the generative AI application's model latency or throttling errors rise above normal levels. What should the developer set up?",
      options: [
        { id: "A", text: "A weekly manual review of user feedback", rationale: "A weekly review is too slow and does not measure latency or throttling." },
        { id: "B", text: "AWS Config rules for every Lambda function", rationale: "Config evaluates resource configuration, not runtime latency." },
        { id: "C", text: "Amazon CloudWatch metrics for the model invocations with alarms on latency and throttling thresholds", rationale: "Correct. CloudWatch provides invocation metrics and alarms that notify the team automatically." },
        { id: "D", text: "An increase in the prompt length", rationale: "Prompt length does not create monitoring." },
      ],
      answer: "C",
      explanation:
        "Good GenAI monitoring combines technical metrics (latency, errors, token usage) with quality signals such as user feedback and evaluation scores.",
      reference: GUIDE,
    },
    {
      id: "aipc01-d5-hallucination",
      domain: "d5",
      objective: "Troubleshoot GenAI applications.",
      difficulty: "intermediate",
      question:
        "A RAG assistant sometimes gives confident answers that are not supported by any document. Logs show that for these questions the retrieval step returned unrelated passages. What should the developer investigate first?",
      options: [
        { id: "A", text: "The browser used by the users", rationale: "The browser does not influence which passages are retrieved." },
        { id: "B", text: "The AWS Region of the S3 bucket", rationale: "The Region does not explain irrelevant retrieval results." },
        { id: "C", text: "The size of the CloudWatch log group", rationale: "Log storage does not affect answer quality." },
        { id: "D", text: "Retrieval quality, such as embeddings, chunking, metadata filters and whether the documents contain the answer at all, and an instruction to say when no answer is found", rationale: "Correct. Poor retrieval leads the model to fill gaps; improving retrieval and allowing a 'not found' answer reduces unsupported answers." },
      ],
      answer: "D",
      explanation:
        "Trace each step of the pipeline. If retrieval is wrong, prompt changes alone will not fix the problem. Contextual grounding checks in guardrails can add another safety net.",
      reference: GUIDE,
    },
  ],
};
