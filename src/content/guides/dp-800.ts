import type { ExamGuide } from "@/config/types";

/**
 * Microsoft DP-800 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, skills as of 19 October 2026, verified 2026-11-05).
 */
export const dp800Guide: ExamGuide = {
  slug: "dp-800",
  summary:
    "Exam DP-800: Developing AI-Enabled Database Solutions leads to the Microsoft SQL AI Developer Associate certification. It tests database design and T-SQL development, security, performance and CI/CD, and AI features such as embeddings, vector search and retrieval-augmented generation on SQL Server, Azure SQL and SQL databases in Microsoft Fabric. The exam takes 120 minutes and you pass with 700 or greater.",
  whoFor: [
    "Database developers who write T-SQL",
    "Developers adding AI features such as vector search to SQL applications",
    "Database administrators moving towards AI-enabled solutions",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide (skills measured as of 19 October 2026) has three areas: Design and develop database solutions (35–40%); Secure, optimize, and deploy database solutions (35–40%); and Implement AI capabilities in database solutions (25–30%).",
        "Development covers database and programmability objects, advanced T-SQL and AI-assisted tools. The second area covers security and compliance, performance tuning, CI/CD with SQL Database Projects and integration with Azure services. The AI area covers models and embeddings, intelligent search and RAG.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 120 minutes, is proctored and scheduled through Pearson VUE, and you pass with 700 or greater on a scaled score. It is offered in English, Japanese, Chinese (Simplified and Traditional), Korean, German, French, Italian, Portuguese (Brazil) and Spanish.",
        "No formal prerequisites are stated. Microsoft expects T-SQL experience on SQL Server, Azure SQL or SQL databases in Fabric, familiarity with CI/CD in GitHub and AI-assisted tools, and an understanding of embeddings, vectors and models.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Solid T-SQL first", body: "Tables, constraints, views, functions and stored procedures, window functions and JSON." },
        { title: "Secure the data", body: "Row-level security, dynamic data masking, Always Encrypted and auditing." },
        { title: "Tune and deploy", body: "Execution plans, indexes and Query Store; SQL Database Projects in a GitHub pipeline." },
        { title: "Add embeddings", body: "Generate embeddings, store them in vector columns and query by similarity." },
        { title: "Build RAG on SQL", body: "Combine vector and full-text search and feed results to a model." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Focusing only on AI; two thirds of the exam is classic database development and operations.",
        "Skipping CI/CD with SQL Database Projects.",
        "Not reading execution plans.",
        "Treating vector search as a replacement for indexes and filters instead of a complement.",
        "Ignoring security features such as row-level security and masking.",
      ],
    },
  ],
  faq: [
    { question: "How long is the DP-800 exam?", answer: "120 minutes." },
    { question: "What score do I need to pass DP-800?", answer: "700 or greater on a scaled score." },
    { question: "How much of DP-800 is about AI?", answer: "Implement AI capabilities in database solutions is 25–30% of the exam." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "DP-800 Exam Guide 2026: SQL AI Developer Associate",
    description: "Microsoft DP-800 guide: three skill areas with weights, 120 minutes, 700 to pass, and a five-step plan for T-SQL, security, CI/CD and vector search.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
