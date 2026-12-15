import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free SnowPro Core (COF-C03) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam domains. Not real exam content.
 */
const REF = { label: "Snowflake: SnowPro Core Certification (COF-C03)", url: "https://learn.snowflake.com/en/certifications/snowpro-core-c03/" };

export const snowproCoreQuestions: PracticeQuestionSet = {
  slug: "snowpro-core-cof-c03",
  intro:
    "12 original SnowPro Core (COF-C03) practice questions across the five exam domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "SnowPro Core COF-C03 Practice Questions (2026)",
    description: "12 free, original SnowPro Core practice questions on architecture, warehouses, loading, access control, performance and data sharing.",
  },
  questions: [
    {
      id: "snowcore-01", domain: "d1", objective: "Snowflake architecture", difficulty: "foundation",
      question: "Which statement about Snowflake's architecture is correct?",
      options: [
        { id: "A", text: "Storage and compute are separate, so virtual warehouses can be sized and started independently of the data", rationale: "Correct. This separation is central to Snowflake." },
        { id: "B", text: "Each warehouse stores its own copy of the data", rationale: "Warehouses share the same central storage." },
        { id: "C", text: "Compute and storage must always be scaled together", rationale: "They scale independently." },
        { id: "D", text: "Data is stored on the user's laptop", rationale: "Data is stored in cloud storage managed by Snowflake." },
      ],
      answer: "A", explanation: "Storage, compute and cloud services are separate layers.", reference: REF,
    },
    {
      id: "snowcore-02", domain: "d1", objective: "Data protection features", difficulty: "intermediate",
      question: "A table was dropped by mistake an hour ago, within its retention period. What is the quickest way to recover it?",
      options: [
        { id: "A", text: "UNDROP TABLE using Time Travel", rationale: "Correct. Time Travel lets you restore dropped objects within the retention period." },
        { id: "B", text: "Open a support case for Fail-safe first", rationale: "Fail-safe is a last resort handled by Snowflake, after Time Travel." },
        { id: "C", text: "Reload all source files", rationale: "Slower and may not be possible." },
        { id: "D", text: "Resize the warehouse", rationale: "Not related." },
      ],
      answer: "A", explanation: "Time Travel is user-accessible; Fail-safe is not.", reference: REF,
    },
    {
      id: "snowcore-03", domain: "d1", objective: "Micro-partitions", difficulty: "intermediate",
      question: "How does Snowflake avoid scanning all data when a query filters on a column?",
      options: [
        { id: "A", text: "It prunes micro-partitions using the metadata on their value ranges", rationale: "Correct. Partition pruning skips irrelevant micro-partitions." },
        { id: "B", text: "It requires users to create indexes on every column", rationale: "Snowflake does not use traditional indexes this way." },
        { id: "C", text: "It always scans all data", rationale: "Pruning avoids that." },
        { id: "D", text: "It sorts the table before every query", rationale: "Not how it works." },
      ],
      answer: "A", explanation: "Good clustering improves pruning.", reference: REF,
    },
    {
      id: "snowcore-04", domain: "d2", objective: "Role-based access control", difficulty: "intermediate",
      question: "In Snowflake, privileges are granted to what?",
      options: [
        { id: "A", text: "Roles, which are then granted to users or other roles", rationale: "Correct. Snowflake uses role-based access control." },
        { id: "B", text: "Directly to warehouses", rationale: "Warehouses are objects, not grantees." },
        { id: "C", text: "To files in a stage", rationale: "Not how access is modelled." },
        { id: "D", text: "Only to the ACCOUNTADMIN user", rationale: "ACCOUNTADMIN is a role." },
      ],
      answer: "A", explanation: "Build a role hierarchy and grant users the roles they need.", reference: REF,
    },
    {
      id: "snowcore-05", domain: "d2", objective: "Cost control", difficulty: "foundation",
      question: "How can an administrator stop a warehouse from using more than a set number of credits per month?",
      options: [
        { id: "A", text: "A resource monitor with a credit quota and a suspend action", rationale: "Correct. Resource monitors track and limit credit use." },
        { id: "B", text: "A masking policy", rationale: "Protects data, not cost." },
        { id: "C", text: "A larger warehouse", rationale: "Uses more credits." },
        { id: "D", text: "A secure view", rationale: "Not a cost control." },
      ],
      answer: "A", explanation: "Combine resource monitors with auto-suspend.", reference: REF,
    },
    {
      id: "snowcore-06", domain: "d2", objective: "Data governance policies", difficulty: "advanced",
      question: "Analysts may query a customer table, but only the support role may see full email addresses. What fits best?",
      options: [
        { id: "A", text: "A masking policy on the email column that shows the value only to the support role", rationale: "Correct. Column-level masking by role." },
        { id: "B", text: "A separate copy of the table without emails", rationale: "Duplicates data and effort." },
        { id: "C", text: "A larger warehouse for analysts", rationale: "Not a governance control." },
        { id: "D", text: "Dropping the email column", rationale: "Removes data support needs." },
      ],
      answer: "A", explanation: "Row access policies do the same for rows.", reference: REF,
    },
    {
      id: "snowcore-07", domain: "d3", objective: "Bulk loading", difficulty: "intermediate",
      question: "Which command loads data from staged files into a table?",
      options: [
        { id: "A", text: "COPY INTO <table>", rationale: "Correct. It loads from a stage into a table." },
        { id: "B", text: "CREATE WAREHOUSE", rationale: "Creates compute." },
        { id: "C", text: "UNDROP", rationale: "Restores dropped objects." },
        { id: "D", text: "GRANT ROLE", rationale: "Grants access." },
      ],
      answer: "A", explanation: "COPY INTO <location> unloads in the other direction.", reference: REF,
    },
    {
      id: "snowcore-08", domain: "d3", objective: "Continuous loading", difficulty: "intermediate",
      question: "Files arrive in cloud storage throughout the day and must be loaded within minutes without managing a warehouse schedule. What fits best?",
      options: [
        { id: "A", text: "Snowpipe", rationale: "Correct. Serverless continuous loading as files arrive." },
        { id: "B", text: "A nightly manual COPY", rationale: "Not near real time." },
        { id: "C", text: "Time Travel", rationale: "Data recovery." },
        { id: "D", text: "A secure share", rationale: "Data sharing." },
      ],
      answer: "A", explanation: "Use bulk COPY for batches and Snowpipe for continuous arrival.", reference: REF,
    },
    {
      id: "snowcore-09", domain: "d4", objective: "Warehouse scaling", difficulty: "advanced",
      question: "Many users run small queries at the same time and queue at peak hours. Each query is fast once it runs. What helps most?",
      options: [
        { id: "A", text: "A multi-cluster warehouse that scales out at peak", rationale: "Correct. Scaling out handles concurrency." },
        { id: "B", text: "A larger single warehouse", rationale: "Scaling up helps complex queries, less so queuing from concurrency." },
        { id: "C", text: "Turning off auto-resume", rationale: "Makes it worse." },
        { id: "D", text: "Adding a masking policy", rationale: "Not related." },
      ],
      answer: "A", explanation: "Scale up for heavy queries, out for many concurrent ones.", reference: REF,
    },
    {
      id: "snowcore-10", domain: "d4", objective: "Caching", difficulty: "intermediate",
      question: "The same query runs twice and the underlying data has not changed. Why can the second run return almost instantly?",
      options: [
        { id: "A", text: "The result cache returns the previous result", rationale: "Correct. Unchanged data and identical queries can reuse results." },
        { id: "B", text: "Snowflake skips running all queries", rationale: "Only when the result can be reused." },
        { id: "C", text: "The warehouse was resized automatically", rationale: "Not the reason." },
        { id: "D", text: "The data was moved to Fail-safe", rationale: "Not related." },
      ],
      answer: "A", explanation: "Know the result cache and the warehouse (local disk) cache.", reference: REF,
    },
    {
      id: "snowcore-11", domain: "d4", objective: "Query analysis", difficulty: "intermediate",
      question: "Where do you find which step of a slow query takes the most time?",
      options: [
        { id: "A", text: "In the Query Profile", rationale: "Correct. It shows operators, time and data scanned." },
        { id: "B", text: "In the Marketplace", rationale: "Data listings." },
        { id: "C", text: "In a resource monitor", rationale: "Credit tracking." },
        { id: "D", text: "In the stage's file list", rationale: "Files, not query steps." },
      ],
      answer: "A", explanation: "Look for spilling, poor pruning and large scans.", reference: REF,
    },
    {
      id: "snowcore-12", domain: "d5", objective: "Secure data sharing", difficulty: "intermediate",
      question: "A company wants to give a partner live read access to some tables without copying the data. What should it use?",
      options: [
        { id: "A", text: "Secure data sharing", rationale: "Correct. Consumers query shared data without copies." },
        { id: "B", text: "Export to CSV and email it", rationale: "Copies data and becomes stale." },
        { id: "C", text: "A larger warehouse", rationale: "Not sharing." },
        { id: "D", text: "Fail-safe", rationale: "Data recovery." },
      ],
      answer: "A", explanation: "Shares give access to live data in the provider's account.", reference: REF,
    },
  ],
};
