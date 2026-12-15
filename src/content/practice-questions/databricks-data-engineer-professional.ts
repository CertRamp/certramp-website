import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Databricks Data Engineer Professional sample questions: ORIGINAL questions written by CertRamp
 * against the published exam guide. Not real exam content.
 */
const REF = {
  label: "Databricks: Data Engineer Professional exam guide (Oct 2026)",
  url: "https://www.databricks.com/sites/default/files/2026-09/databricks-certified-data-engineer-professional-exam-guide-oct-2026.pdf",
};

export const databricksDeProQuestions: PracticeQuestionSet = {
  slug: "databricks-data-engineer-professional",
  intro:
    "12 original Databricks Data Engineer Professional practice questions across the exam guide domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Databricks Data Engineer Professional Practice Questions (2026)",
    description: "12 free, original Databricks Data Engineer Professional practice questions on Delta Lake, streaming, tuning, Unity Catalog and deployment.",
  },
  questions: [
    {
      id: "dbdep-01", domain: "d1", objective: "Upserts with Delta Lake", difficulty: "intermediate",
      question: "Daily change files contain new and updated customer rows. How do you apply them to a Delta table in one atomic operation?",
      options: [
        { id: "A", text: "MERGE INTO the target table on the customer key", rationale: "Correct. MERGE handles inserts and updates atomically." },
        { id: "B", text: "Append the files and remove duplicates next week", rationale: "Leaves the table wrong in between." },
        { id: "C", text: "Overwrite the whole table every day from the change file only", rationale: "Loses unchanged rows." },
        { id: "D", text: "Delete the table and reload everything by hand", rationale: "Slow and risky." },
      ],
      answer: "A", explanation: "MERGE is the standard pattern for CDC-style upserts.", reference: REF,
    },
    {
      id: "dbdep-02", domain: "d1", objective: "Python and SQL for data processing", difficulty: "advanced",
      question: "A Python UDF applied row by row makes a transformation slow. What usually helps most?",
      options: [
        { id: "A", text: "Replace it with built-in Spark SQL functions or a vectorised pandas UDF", rationale: "Correct. Built-ins and vectorised UDFs avoid per-row Python overhead." },
        { id: "B", text: "Collect all data to the driver and loop in Python", rationale: "Does not scale." },
        { id: "C", text: "Add more print statements", rationale: "Not a performance fix." },
        { id: "D", text: "Convert the table to CSV", rationale: "Usually slower." },
      ],
      answer: "A", explanation: "Prefer native functions over row-wise Python.", reference: REF,
    },
    {
      id: "dbdep-03", domain: "d2", objective: "Incremental file ingestion", difficulty: "intermediate",
      question: "New files land in cloud storage all day and must be ingested incrementally without reprocessing old files. What fits best?",
      options: [
        { id: "A", text: "Auto Loader with a checkpoint location", rationale: "Correct. It tracks processed files and ingests new ones." },
        { id: "B", text: "Reading the whole folder in a full batch every hour", rationale: "Reprocesses old files." },
        { id: "C", text: "Manual uploads to a table", rationale: "Not automated." },
        { id: "D", text: "A dashboard refresh", rationale: "Not ingestion." },
      ],
      answer: "A", explanation: "Auto Loader also handles schema inference and evolution.", reference: REF,
    },
    {
      id: "dbdep-04", domain: "d2", objective: "Streaming fault tolerance", difficulty: "advanced",
      question: "A Structured Streaming job restarts after a failure. What lets it continue without duplicating or losing data in the Delta sink?",
      options: [
        { id: "A", text: "Its checkpoint location together with the Delta sink's transactional writes", rationale: "Correct. Checkpoints track progress; Delta commits are atomic." },
        { id: "B", text: "Restarting from the beginning of the source every time", rationale: "Reprocesses data." },
        { id: "C", text: "Deleting the checkpoint before restart", rationale: "Loses progress tracking." },
        { id: "D", text: "Using a larger cluster", rationale: "Not about correctness." },
      ],
      answer: "A", explanation: "Never share or delete checkpoints casually.", reference: REF,
    },
    {
      id: "dbdep-05", domain: "d3", objective: "Data manipulation", difficulty: "intermediate",
      question: "Events can arrive up to two hours late in a streaming aggregation. How do you bound state while still counting late events?",
      options: [
        { id: "A", text: "Use a watermark of two hours on the event time column", rationale: "Correct. Watermarks bound state and define how late data may be." },
        { id: "B", text: "Ignore event time and use processing time", rationale: "Miscounts late events." },
        { id: "C", text: "Keep all state forever", rationale: "State grows without limit." },
        { id: "D", text: "Drop all events older than one second", rationale: "Loses valid late data." },
      ],
      answer: "A", explanation: "Watermarks trade completeness against state size.", reference: REF,
    },
    {
      id: "dbdep-06", domain: "d4", objective: "Monitoring and alerting", difficulty: "foundation",
      question: "A nightly job fails occasionally. How should the team find out immediately?",
      options: [
        { id: "A", text: "Configure failure notifications on the job, for example email or a webhook", rationale: "Correct. Jobs can notify on failure." },
        { id: "B", text: "Check the job list every morning", rationale: "Late and manual." },
        { id: "C", text: "Run the job twice", rationale: "Hides the problem." },
        { id: "D", text: "Disable logging", rationale: "Removes diagnostics." },
      ],
      answer: "A", explanation: "Alerts plus job run history make operations visible.", reference: REF,
    },
    {
      id: "dbdep-07", domain: "d5", objective: "Data layout optimisation", difficulty: "advanced",
      question: "Queries on a large Delta table filter by customer_id and scan far too many files. What should you try first?",
      options: [
        { id: "A", text: "Improve data layout for that column, for example with liquid clustering on customer_id", rationale: "Correct. Better layout enables data skipping." },
        { id: "B", text: "Store the table as CSV", rationale: "Loses Delta optimisations." },
        { id: "C", text: "Partition by a unique ID with millions of values", rationale: "Creates too many small partitions." },
        { id: "D", text: "Add more columns", rationale: "Not related." },
      ],
      answer: "A", explanation: "Choose layout by the most common filters.", reference: REF,
    },
    {
      id: "dbdep-08", domain: "d5", objective: "Diagnosing slow jobs", difficulty: "intermediate",
      question: "One task in a stage runs far longer than all others. What is the most likely cause?",
      options: [
        { id: "A", text: "Data skew: one partition has much more data than the others", rationale: "Correct. A long-tail task is a classic skew symptom." },
        { id: "B", text: "Too few columns", rationale: "Not related." },
        { id: "C", text: "The notebook has too many cells", rationale: "Not related." },
        { id: "D", text: "The table is in Delta format", rationale: "Not a cause." },
      ],
      answer: "A", explanation: "Use the Spark UI to spot skew, then salt keys or rely on adaptive query execution.", reference: REF,
    },
    {
      id: "dbdep-09", domain: "d6", objective: "Access control with Unity Catalog", difficulty: "intermediate",
      question: "Analysts may read one schema but not modify it. What should you grant?",
      options: [
        { id: "A", text: "USE CATALOG, USE SCHEMA and SELECT on that schema", rationale: "Correct. Read access with the needed usage privileges." },
        { id: "B", text: "ALL PRIVILEGES on the catalog", rationale: "Far too broad." },
        { id: "C", text: "Workspace admin", rationale: "Far too broad." },
        { id: "D", text: "Nothing; Unity Catalog is open by default", rationale: "Access must be granted." },
      ],
      answer: "A", explanation: "Least privilege in the three-level namespace.", reference: REF,
    },
    {
      id: "dbdep-10", domain: "d7", objective: "Data governance and lineage", difficulty: "foundation",
      question: "An auditor asks which upstream tables feed a reporting table. Where can you see this?",
      options: [
        { id: "A", text: "Data lineage in Unity Catalog", rationale: "Correct. Lineage shows upstream and downstream dependencies." },
        { id: "B", text: "The cluster event log", rationale: "Cluster events, not table dependencies." },
        { id: "C", text: "The billing page", rationale: "Cost data." },
        { id: "D", text: "The notebook revision history only", rationale: "Not table lineage." },
      ],
      answer: "A", explanation: "Lineage supports audits and impact analysis.", reference: REF,
    },
    {
      id: "dbdep-11", domain: "d8", objective: "Deploying pipelines", difficulty: "advanced",
      question: "Jobs, pipelines and their configuration should be deployed to dev, test and prod from version control. What fits best?",
      options: [
        { id: "A", text: "Databricks Asset Bundles with targets per environment, deployed from CI/CD", rationale: "Correct. Bundles define resources as code per environment." },
        { id: "B", text: "Copying notebooks by hand between workspaces", rationale: "Error-prone." },
        { id: "C", text: "Editing production directly", rationale: "Uncontrolled." },
        { id: "D", text: "Exporting jobs as screenshots", rationale: "Not deployable." },
      ],
      answer: "A", explanation: "Infrastructure and pipelines as code enable repeatable releases.", reference: REF,
    },
    {
      id: "dbdep-12", domain: "d9", objective: "Data modelling", difficulty: "intermediate",
      question: "In a medallion architecture, which layer typically holds cleaned, conformed data ready for joins?",
      options: [
        { id: "A", text: "Silver", rationale: "Correct. Bronze is raw, silver is cleaned and conformed, gold is business-level aggregates." },
        { id: "B", text: "Bronze", rationale: "Raw ingested data." },
        { id: "C", text: "Gold", rationale: "Business-level aggregates." },
        { id: "D", text: "There are no layers", rationale: "The pattern defines layers." },
      ],
      answer: "A", explanation: "Layering separates raw, refined and consumption-ready data.", reference: REF,
    },
  ],
};
