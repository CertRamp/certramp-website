import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free DP-800 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: DP-800 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-800" };

export const dp800Questions: PracticeQuestionSet = {
  slug: "dp-800",
  intro:
    "12 original DP-800 (SQL AI Developer) practice questions across the three skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "DP-800 Practice Questions (2026): SQL AI Developer",
    description: "12 free, original DP-800 practice questions on T-SQL, security, Query Store, SQL Database Projects, embeddings, vector search and RAG.",
  },
  questions: [
    {
      id: "dp800-01", domain: "d1", objective: "Design and implement database objects", difficulty: "foundation",
      question: "Each order must reference an existing customer. What enforces this in the database?",
      options: [
        { id: "A", text: "A foreign key constraint from Orders to Customers", rationale: "Correct. It enforces referential integrity." },
        { id: "B", text: "A comment on the column", rationale: "Not enforced." },
        { id: "C", text: "A nonclustered index", rationale: "Speeds lookups but does not enforce." },
        { id: "D", text: "A view", rationale: "Does not enforce." },
      ],
      answer: "A", explanation: "Constraints keep data correct regardless of application code.", reference: REF,
    },
    {
      id: "dp800-02", domain: "d1", objective: "Write advanced T-SQL code", difficulty: "intermediate",
      question: "You need each customer's running total of order amounts by date. Which approach fits best?",
      options: [
        { id: "A", text: "SUM(Amount) OVER (PARTITION BY CustomerId ORDER BY OrderDate)", rationale: "Correct. A window function computes it in one pass." },
        { id: "B", text: "A cursor over all rows", rationale: "Slow." },
        { id: "C", text: "GROUP BY CustomerId only", rationale: "Returns one total, not running totals." },
        { id: "D", text: "DISTINCT", rationale: "Removes duplicates only." },
      ],
      answer: "A", explanation: "Specify the window frame explicitly when needed.", reference: REF,
    },
    {
      id: "dp800-03", domain: "d1", objective: "Implement programmability objects", difficulty: "intermediate",
      question: "Several statements must all succeed or all be undone. What should the stored procedure use?",
      options: [
        { id: "A", text: "An explicit transaction with TRY…CATCH and ROLLBACK on error", rationale: "Correct. Ensures atomicity." },
        { id: "B", text: "Separate procedures called independently", rationale: "Partial changes possible." },
        { id: "C", text: "NOLOCK hints", rationale: "Affects reads, not atomicity." },
        { id: "D", text: "A temporary table only", rationale: "Not atomic by itself." },
      ],
      answer: "A", explanation: "Check XACT_STATE in the CATCH block.", reference: REF,
    },
    {
      id: "dp800-04", domain: "d1", objective: "Use AI-assisted tools", difficulty: "foundation",
      question: "An AI assistant generates a T-SQL query for you. What should you do before using it in production?",
      options: [
        { id: "A", text: "Review it, test it with representative data and check its execution plan", rationale: "Correct. Generated code still needs validation." },
        { id: "B", text: "Deploy it directly", rationale: "Risky." },
        { id: "C", text: "Assume it is optimal", rationale: "Not guaranteed." },
        { id: "D", text: "Disable security to make it run", rationale: "Never." },
      ],
      answer: "A", explanation: "Keep generated code in source control like any other.", reference: REF,
    },
    {
      id: "dp800-05", domain: "d2", objective: "Implement data security", difficulty: "intermediate",
      question: "Sales reps must only see rows for their own region in the same table. What fits best?",
      options: [
        { id: "A", text: "Row-level security with a security policy and predicate function", rationale: "Correct. Rows are filtered per user." },
        { id: "B", text: "Dynamic data masking", rationale: "Masks columns, not rows." },
        { id: "C", text: "One table per region", rationale: "Hard to maintain." },
        { id: "D", text: "Granting db_owner", rationale: "Excessive rights." },
      ],
      answer: "A", explanation: "Use SESSION_CONTEXT or user mapping in the predicate.", reference: REF,
    },
    {
      id: "dp800-06", domain: "d2", objective: "Implement data security", difficulty: "advanced",
      question: "Credit card numbers must stay encrypted even from database administrators. What fits best?",
      options: [
        { id: "A", text: "Always Encrypted", rationale: "Correct. Keys stay on the client side." },
        { id: "B", text: "Transparent data encryption", rationale: "Protects data at rest, but admins can read it." },
        { id: "C", text: "Dynamic data masking", rationale: "Admins can bypass it." },
        { id: "D", text: "A view", rationale: "Not encryption." },
      ],
      answer: "A", explanation: "Secure enclaves enable richer queries on encrypted columns.", reference: REF,
    },
    {
      id: "dp800-07", domain: "d2", objective: "Optimize database performance", difficulty: "intermediate",
      question: "A query became slow after a deployment. Which feature helps compare its plans over time?",
      options: [
        { id: "A", text: "Query Store", rationale: "Correct. It keeps query plans and runtime statistics over time." },
        { id: "B", text: "Database mail", rationale: "Not related." },
        { id: "C", text: "Row-level security", rationale: "Not related." },
        { id: "D", text: "A synonym", rationale: "Not related." },
      ],
      answer: "A", explanation: "You can force a known good plan as a mitigation.", reference: REF,
    },
    {
      id: "dp800-08", domain: "d2", objective: "Implement CI/CD by using SQL Database Projects", difficulty: "intermediate",
      question: "Schema changes should be reviewed in pull requests and deployed automatically. What fits best?",
      options: [
        { id: "A", text: "A SQL Database Project in Git, built into a package and deployed by a GitHub pipeline", rationale: "Correct. The schema is managed as code." },
        { id: "B", text: "Running ad-hoc scripts in production", rationale: "Uncontrolled." },
        { id: "C", text: "Emailing scripts to the DBA", rationale: "Manual." },
        { id: "D", text: "Restoring production backups to dev daily", rationale: "Not change management." },
      ],
      answer: "A", explanation: "The build validates the schema before deployment.", reference: REF,
    },
    {
      id: "dp800-09", domain: "d3", objective: "Design and implement models and embeddings", difficulty: "foundation",
      question: "What is an embedding?",
      options: [
        { id: "A", text: "A numeric vector that represents the meaning of text or other content", rationale: "Correct. Similar meanings have nearby vectors." },
        { id: "B", text: "An encrypted column", rationale: "Not related." },
        { id: "C", text: "A table index", rationale: "Not the same." },
        { id: "D", text: "A backup file", rationale: "Not related." },
      ],
      answer: "A", explanation: "Use the same embedding model for data and queries.", reference: REF,
    },
    {
      id: "dp800-10", domain: "d3", objective: "Design and implement intelligent search", difficulty: "intermediate",
      question: "Users search product descriptions in their own words, not exact keywords. What improves results?",
      options: [
        { id: "A", text: "Vector similarity search on description embeddings", rationale: "Correct. It finds semantically similar items." },
        { id: "B", text: "LIKE '%keyword%' only", rationale: "Literal matching." },
        { id: "C", text: "Sorting by product ID", rationale: "Not search." },
        { id: "D", text: "A CHECK constraint", rationale: "Not search." },
      ],
      answer: "A", explanation: "Hybrid search combines vectors with full-text search.", reference: REF,
    },
    {
      id: "dp800-11", domain: "d3", objective: "Design and implement intelligent search", difficulty: "advanced",
      question: "A vector search returns similar products, but must only include items in stock. What is the best design?",
      options: [
        { id: "A", text: "Combine the vector similarity query with a normal WHERE filter on stock", rationale: "Correct. Relational filters and vectors work together." },
        { id: "B", text: "Put the stock level into the embedding text", rationale: "Unreliable." },
        { id: "C", text: "Filter results in the user interface", rationale: "Wastes results." },
        { id: "D", text: "Create a separate database for in-stock items", rationale: "Hard to maintain." },
      ],
      answer: "A", explanation: "Keeping vectors next to relational data is a key benefit.", reference: REF,
    },
    {
      id: "dp800-12", domain: "d3", objective: "Design and implement RAG", difficulty: "intermediate",
      question: "In a RAG solution built on SQL, what does the database provide?",
      options: [
        { id: "A", text: "Relevant rows or passages retrieved by search, passed to the model as context", rationale: "Correct. Retrieval grounds the model's answer." },
        { id: "B", text: "The model weights", rationale: "Not stored for RAG." },
        { id: "C", text: "Only user passwords", rationale: "Not related." },
        { id: "D", text: "Nothing; RAG does not use data", rationale: "Retrieval is the core." },
      ],
      answer: "A", explanation: "Apply the same security rules to retrieved data.", reference: REF,
    },
  ],
};
