import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free DP-750 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: DP-750 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-750" };

export const dp750Questions: PracticeQuestionSet = {
  slug: "dp-750",
  intro:
    "12 original DP-750 (Azure Databricks Data Engineer) practice questions across the four skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "DP-750 Practice Questions (2026): Azure Databricks",
    description: "12 free, original DP-750 practice questions on Databricks compute, Unity Catalog security, ingestion, data quality and Lakeflow Jobs.",
  },
  questions: [
    {
      id: "dp750-01", domain: "d1", objective: "Select and configure compute", difficulty: "intermediate",
      question: "A scheduled nightly pipeline should run on compute that starts for the run and stops afterwards. What fits best?",
      options: [
        { id: "A", text: "Job compute (or serverless compute for jobs)", rationale: "Correct. It exists only for the run." },
        { id: "B", text: "An all-purpose cluster left running", rationale: "Costly for scheduled work." },
        { id: "C", text: "A SQL warehouse for Python jobs", rationale: "Built for SQL workloads." },
        { id: "D", text: "A developer's personal cluster", rationale: "Not for production jobs." },
      ],
      answer: "A", explanation: "All-purpose compute suits interactive development.", reference: REF,
    },
    {
      id: "dp750-02", domain: "d1", objective: "Organize objects in Unity Catalog", difficulty: "foundation",
      question: "What is the three-level namespace for tables in Unity Catalog?",
      options: [
        { id: "A", text: "catalog.schema.table", rationale: "Correct." },
        { id: "B", text: "workspace.cluster.table", rationale: "Not the namespace." },
        { id: "C", text: "database.table.column", rationale: "Columns are not a namespace level." },
        { id: "D", text: "subscription.resourcegroup.table", rationale: "Azure resource hierarchy, not Unity Catalog." },
      ],
      answer: "A", explanation: "Volumes hold non-tabular files in the same hierarchy.", reference: REF,
    },
    {
      id: "dp750-03", domain: "d2", objective: "Secure Unity Catalog objects", difficulty: "intermediate",
      question: "Analysts should see the email column masked unless they are in the HR group. What fits best?",
      options: [
        { id: "A", text: "A column mask function on the email column", rationale: "Correct. Masks apply per user or group at query time." },
        { id: "B", text: "A copy of the table without email", rationale: "Duplicates data." },
        { id: "C", text: "A cluster policy", rationale: "Controls compute, not data." },
        { id: "D", text: "Removing the column for everyone", rationale: "HR needs it." },
      ],
      answer: "A", explanation: "Row filters restrict rows in the same way.", reference: REF,
    },
    {
      id: "dp750-04", domain: "d2", objective: "Govern Unity Catalog objects", difficulty: "intermediate",
      question: "You need to know which dashboards break if a source table changes. What helps?",
      options: [
        { id: "A", text: "Unity Catalog lineage", rationale: "Correct. It shows upstream and downstream dependencies." },
        { id: "B", text: "Cluster logs", rationale: "Compute events only." },
        { id: "C", text: "The table's file size", rationale: "Not dependencies." },
        { id: "D", text: "Notebook comments", rationale: "Not reliable." },
      ],
      answer: "A", explanation: "Tags and comments improve discoverability.", reference: REF,
    },
    {
      id: "dp750-05", domain: "d3", objective: "Ingest data into Unity Catalog", difficulty: "intermediate",
      question: "New JSON files land in cloud storage continuously. How should they be ingested incrementally?",
      options: [
        { id: "A", text: "Auto Loader (cloudFiles) into a Delta table", rationale: "Correct. It tracks new files and handles schema evolution." },
        { id: "B", text: "Reading the whole folder on each run", rationale: "Reprocesses files." },
        { id: "C", text: "Manual uploads", rationale: "Not automated." },
        { id: "D", text: "A dashboard refresh", rationale: "Not ingestion." },
      ],
      answer: "A", explanation: "Use a checkpoint location for exactly-once processing.", reference: REF,
    },
    {
      id: "dp750-06", domain: "d3", objective: "Cleanse, transform and load data", difficulty: "intermediate",
      question: "Daily customer updates must update existing rows and insert new ones. Which statement fits?",
      options: [
        { id: "A", text: "MERGE INTO", rationale: "Correct. It handles upserts in one atomic operation." },
        { id: "B", text: "INSERT INTO only", rationale: "Creates duplicates." },
        { id: "C", text: "TRUNCATE then INSERT", rationale: "Loses history and is risky." },
        { id: "D", text: "DROP TABLE", rationale: "Destructive." },
      ],
      answer: "A", explanation: "MERGE can also handle deletes from CDC feeds.", reference: REF,
    },
    {
      id: "dp750-07", domain: "d3", objective: "Design data modeling", difficulty: "foundation",
      question: "In a medallion architecture, which layer holds raw data as ingested?",
      options: [
        { id: "A", text: "Bronze", rationale: "Correct." },
        { id: "B", text: "Silver", rationale: "Cleaned and conformed data." },
        { id: "C", text: "Gold", rationale: "Business-level aggregates." },
        { id: "D", text: "Platinum", rationale: "Not a standard layer." },
      ],
      answer: "A", explanation: "Keep bronze close to the source for reprocessing.", reference: REF,
    },
    {
      id: "dp750-08", domain: "d3", objective: "Implement data quality constraints", difficulty: "advanced",
      question: "Rows with a negative order amount must never reach the silver table. What enforces this?",
      options: [
        { id: "A", text: "A CHECK constraint on the table or an expectation that drops or fails invalid rows in the pipeline", rationale: "Correct. Quality is enforced, not just monitored." },
        { id: "B", text: "A comment on the column", rationale: "Not enforced." },
        { id: "C", text: "A larger cluster", rationale: "Not related." },
        { id: "D", text: "Making the table public", rationale: "Not related." },
      ],
      answer: "A", explanation: "Choose warn, drop or fail behaviour deliberately.", reference: REF,
    },
    {
      id: "dp750-09", domain: "d4", objective: "Implement Lakeflow Jobs", difficulty: "intermediate",
      question: "A transform task must run only after two ingestion tasks finish successfully. How do you build this?",
      options: [
        { id: "A", text: "A Lakeflow Job with task dependencies from both ingestion tasks to the transform task", rationale: "Correct. Jobs orchestrate tasks as a graph." },
        { id: "B", text: "Three separate schedules with guessed times", rationale: "Fragile." },
        { id: "C", text: "Running all tasks in parallel", rationale: "Ignores dependencies." },
        { id: "D", text: "A single notebook with sleep commands", rationale: "Fragile." },
      ],
      answer: "A", explanation: "Add retries and notifications per task.", reference: REF,
    },
    {
      id: "dp750-10", domain: "d4", objective: "Implement development lifecycle processes", difficulty: "advanced",
      question: "Jobs and pipelines should be promoted from dev to prod from Git. What fits best?",
      options: [
        { id: "A", text: "Databricks Asset Bundles with targets per environment, deployed by CI/CD", rationale: "Correct. Resources are defined as code." },
        { id: "B", text: "Copying notebooks by hand", rationale: "Error-prone." },
        { id: "C", text: "Editing prod directly", rationale: "Uncontrolled." },
        { id: "D", text: "Exporting jobs as PDFs", rationale: "Not deployable." },
      ],
      answer: "A", explanation: "Use service principals for deployments.", reference: REF,
    },
    {
      id: "dp750-11", domain: "d4", objective: "Monitor and optimize workloads", difficulty: "intermediate",
      question: "One task in a Spark stage runs much longer than the others. What is the likely cause?",
      options: [
        { id: "A", text: "Data skew in one partition", rationale: "Correct. A long-tail task is a skew symptom." },
        { id: "B", text: "Too many catalogs", rationale: "Not related." },
        { id: "C", text: "A column mask", rationale: "Not a typical cause." },
        { id: "D", text: "Unity Catalog lineage", rationale: "Not related." },
      ],
      answer: "A", explanation: "Use the Spark UI and adaptive query execution.", reference: REF,
    },
    {
      id: "dp750-12", domain: "d4", objective: "Monitor and optimize workloads", difficulty: "intermediate",
      question: "Queries on a large table filter by customer_id and read too many files. What should you try?",
      options: [
        { id: "A", text: "Liquid clustering on customer_id", rationale: "Correct. Better layout enables data skipping." },
        { id: "B", text: "Partition by a unique ID", rationale: "Creates too many small partitions." },
        { id: "C", text: "Convert to CSV", rationale: "Loses Delta optimisations." },
        { id: "D", text: "Disable statistics", rationale: "Hurts skipping." },
      ],
      answer: "A", explanation: "Predictive optimization can maintain layout automatically.", reference: REF,
    },
  ],
};
