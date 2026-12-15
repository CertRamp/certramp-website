import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS DEA-C01 sample questions: ORIGINAL questions written by CertRamp against the published exam
 * guide. Not taken from the paid practice exams and not presented as real exam questions.
 */
const REF = {
  label: "AWS: Data Engineer – Associate exam guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html",
};

export const awsDeaC01Questions: PracticeQuestionSet = {
  slug: "aws-dea-c01",
  intro:
    "12 original AWS Data Engineer – Associate (DEA-C01) practice questions across the four domains, weighted like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AWS DEA-C01 Practice Questions (2026)",
    description: "12 free, original AWS Data Engineer Associate practice questions on ingestion, transformation, data stores, operations and security.",
  },
  questions: [
    {
      id: "dea-01", domain: "d1", objective: "Perform data ingestion", difficulty: "intermediate",
      question: "Clickstream events must be ingested continuously with seconds of latency and delivered to Amazon S3 without managing servers. Which service fits best?",
      options: [
        { id: "A", text: "Amazon Data Firehose", rationale: "Correct. Managed streaming delivery to S3 with buffering." },
        { id: "B", text: "A nightly AWS Glue batch job", rationale: "Batch, not near real time." },
        { id: "C", text: "Manual uploads to S3", rationale: "Not continuous." },
        { id: "D", text: "Amazon RDS snapshots", rationale: "Not an ingestion tool for events." },
      ],
      answer: "A", explanation: "Choose streaming services for continuous, low-latency ingestion.", reference: REF,
    },
    {
      id: "dea-02", domain: "d1", objective: "Transform and process data", difficulty: "intermediate",
      question: "A team needs serverless Spark ETL to transform data in S3 with a catalogue of the schemas. Which service fits best?",
      options: [
        { id: "A", text: "AWS Glue", rationale: "Correct. Serverless Spark ETL with the Glue Data Catalog." },
        { id: "B", text: "Amazon EC2 with a self-managed Hadoop cluster", rationale: "Not serverless; high operational effort." },
        { id: "C", text: "Amazon Route 53", rationale: "DNS service." },
        { id: "D", text: "AWS CloudTrail", rationale: "API auditing." },
      ],
      answer: "A", explanation: "Least operational effort is a common deciding constraint.", reference: REF,
    },
    {
      id: "dea-03", domain: "d1", objective: "Orchestrate data pipelines", difficulty: "advanced",
      question: "A pipeline has several dependent steps, retries and branching on failure, using Lambda and Glue. Which service orchestrates it with the least custom code?",
      options: [
        { id: "A", text: "AWS Step Functions", rationale: "Correct. Managed state machines with retries and branching." },
        { id: "B", text: "A cron job on one EC2 instance", rationale: "Fragile and needs custom error handling." },
        { id: "C", text: "Amazon S3 lifecycle rules", rationale: "Manage object storage classes." },
        { id: "D", text: "Amazon CloudFront", rationale: "Content delivery network." },
      ],
      answer: "A", explanation: "Amazon MWAA is the alternative when the team standardises on Airflow.", reference: REF,
    },
    {
      id: "dea-04", domain: "d1", objective: "Apply programming concepts", difficulty: "foundation",
      question: "Why do many data lakes store analytics data in Apache Parquet rather than CSV?",
      options: [
        { id: "A", text: "Parquet is columnar and compressed, so queries scan less data", rationale: "Correct. Less data scanned means faster and cheaper queries." },
        { id: "B", text: "Parquet can be read by people in any text editor", rationale: "It is a binary format." },
        { id: "C", text: "CSV cannot be stored in S3", rationale: "It can." },
        { id: "D", text: "Parquet removes the need for a schema", rationale: "Parquet stores a schema." },
      ],
      answer: "A", explanation: "Format and partitioning drive Athena and Redshift Spectrum cost.", reference: REF,
    },
    {
      id: "dea-05", domain: "d2", objective: "Choose a data store", difficulty: "intermediate",
      question: "An application needs single-digit millisecond key-value lookups at any scale. Which store fits best?",
      options: [
        { id: "A", text: "Amazon DynamoDB", rationale: "Correct. Key-value with consistent low latency at scale." },
        { id: "B", text: "Amazon Redshift", rationale: "Built for analytics, not point lookups." },
        { id: "C", text: "Amazon S3 Glacier", rationale: "Archive storage with retrieval delays." },
        { id: "D", text: "Amazon Athena", rationale: "Query service, not a store." },
      ],
      answer: "A", explanation: "Match the store to the access pattern.", reference: REF,
    },
    {
      id: "dea-06", domain: "d2", objective: "Manage the lifecycle of data", difficulty: "intermediate",
      question: "Raw logs are queried for 30 days and then kept for 7 years for compliance. How do you reduce storage cost with the least effort?",
      options: [
        { id: "A", text: "An S3 lifecycle rule that moves objects to an archive storage class after 30 days", rationale: "Correct. Automatic tiering by age." },
        { id: "B", text: "Delete logs after 30 days", rationale: "Breaks the retention requirement." },
        { id: "C", text: "Copy logs by hand every month", rationale: "Manual effort." },
        { id: "D", text: "Store everything in DynamoDB", rationale: "More expensive for this use." },
      ],
      answer: "A", explanation: "Lifecycle rules automate data aging.", reference: REF,
    },
    {
      id: "dea-07", domain: "d2", objective: "Design data models and schema evolution", difficulty: "advanced",
      question: "Athena queries always filter by date but scan the whole table. What change helps most?",
      options: [
        { id: "A", text: "Partition the data by date and query with a partition filter", rationale: "Correct. Partition pruning skips data outside the date range." },
        { id: "B", text: "Convert the data to JSON", rationale: "Usually increases data scanned." },
        { id: "C", text: "Add more columns", rationale: "Does not reduce scanning." },
        { id: "D", text: "Run queries at night", rationale: "Timing does not reduce data scanned." },
      ],
      answer: "A", explanation: "Partitioning and columnar formats together cut cost.", reference: REF,
    },
    {
      id: "dea-08", domain: "d3", objective: "Maintain and monitor pipelines", difficulty: "intermediate",
      question: "A Glue job fails occasionally at night and nobody notices until morning. What is the best fix?",
      options: [
        { id: "A", text: "Alert on job failure through Amazon EventBridge or CloudWatch to a notification target", rationale: "Correct. Automated alerts on failure states." },
        { id: "B", text: "Check the console every morning", rationale: "Still late and manual." },
        { id: "C", text: "Run the job twice every night", rationale: "Hides the problem." },
        { id: "D", text: "Disable logging", rationale: "Removes the data needed to diagnose." },
      ],
      answer: "A", explanation: "Monitoring and alerting are part of data operations.", reference: REF,
    },
    {
      id: "dea-09", domain: "d3", objective: "Ensure data quality", difficulty: "advanced",
      question: "Downstream reports break when source files arrive with null customer IDs. What should the pipeline include?",
      options: [
        { id: "A", text: "Data quality rules that check the data and stop or quarantine bad records before loading", rationale: "Correct. Validate before data reaches consumers." },
        { id: "B", text: "Larger compute for the reports", rationale: "Does not fix bad data." },
        { id: "C", text: "Removing the customer ID column", rationale: "Loses needed data." },
        { id: "D", text: "Asking report users to ignore errors", rationale: "Not a control." },
      ],
      answer: "A", explanation: "AWS Glue Data Quality is one way to define such rules.", reference: REF,
    },
    {
      id: "dea-10", domain: "d3", objective: "Analyse data", difficulty: "foundation",
      question: "Analysts want to run ad hoc SQL on data in S3 without loading it into a database. Which service fits?",
      options: [
        { id: "A", text: "Amazon Athena", rationale: "Correct. Serverless SQL directly on S3." },
        { id: "B", text: "Amazon SQS", rationale: "Message queue." },
        { id: "C", text: "AWS KMS", rationale: "Key management." },
        { id: "D", text: "Amazon SNS", rationale: "Notifications." },
      ],
      answer: "A", explanation: "Athena uses the Glue Data Catalog for table definitions.", reference: REF,
    },
    {
      id: "dea-11", domain: "d4", objective: "Apply authorization mechanisms", difficulty: "advanced",
      question: "Different teams must see different columns and rows of the same data lake tables. What gives fine-grained access with the least custom work?",
      options: [
        { id: "A", text: "AWS Lake Formation permissions on tables, columns and rows", rationale: "Correct. Central fine-grained access for the data lake." },
        { id: "B", text: "One copy of each table per team", rationale: "Duplicates data and effort." },
        { id: "C", text: "Public S3 buckets", rationale: "Insecure." },
        { id: "D", text: "Sharing root credentials", rationale: "Never." },
      ],
      answer: "A", explanation: "Lake Formation centralises data lake permissions.", reference: REF,
    },
    {
      id: "dea-12", domain: "d4", objective: "Ensure data encryption and masking", difficulty: "intermediate",
      question: "Data at rest in S3 must be encrypted with keys the company controls and can audit. What should be used?",
      options: [
        { id: "A", text: "Server-side encryption with AWS KMS customer managed keys", rationale: "Correct. Customer control of keys with audit through CloudTrail." },
        { id: "B", text: "No encryption, but a private bucket", rationale: "Does not meet the requirement." },
        { id: "C", text: "Base64-encoding the files", rationale: "Encoding is not encryption." },
        { id: "D", text: "Storing keys in the file names", rationale: "Insecure." },
      ],
      answer: "A", explanation: "KMS key policies and CloudTrail logging give control and auditability.", reference: REF,
    },
  ],
};
