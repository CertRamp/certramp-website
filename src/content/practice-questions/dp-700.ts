import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft DP-700 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam DP-700",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-700/",
};

export const dp700Questions: PracticeQuestionSet = {
  slug: "dp-700",
  intro:
    "12 original DP-700 practice questions, four from each skill area. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "DP-700 Practice Questions with Answers (2026)",
    description:
      "12 free, original DP-700 practice questions on Fabric lakehouses, pipelines, Spark, KQL, security, deployment and optimization, each fully explained.",
  },
  questions: [
    {
      id: "dp700-01",
      domain: "d1",
      objective: "Implement and manage an analytics solution",
      difficulty: "foundation",
      question:
        "Analysts should be able to view and query items in a Fabric workspace but must not create, edit or delete items. Which workspace role fits?",
      options: [
        {
          id: "A",
          text: "Admin",
          rationale: "Admins have full control of the workspace.",
        },
        {
          id: "B",
          text: "Member",
          rationale: "Members can add and edit content and share items.",
        },
        {
          id: "C",
          text: "Contributor",
          rationale: "Contributors can create and edit items.",
        },
        {
          id: "D",
          text: "Viewer",
          rationale:
            "Correct. Viewers can view and interact with content but cannot change it.",
        },
      ],
      answer: "D",
      explanation:
        "Item-level permissions and data-level security can restrict access further within a workspace.",
      reference: REF,
    },
    {
      id: "dp700-02",
      domain: "d1",
      objective: "Implement and manage an analytics solution",
      difficulty: "intermediate",
      question:
        "A team wants version control for its notebooks and pipelines and a controlled promotion from development to test to production. What should it use?",
      options: [
        {
          id: "A",
          text: "Manual export and import of items",
          rationale:
            "Manual steps are error-prone and do not provide version history.",
        },
        {
          id: "B",
          text: "Git integration for the workspace and Fabric deployment pipelines",
          rationale:
            "Correct. Git provides version control, and deployment pipelines promote content between stages.",
        },
        {
          id: "C",
          text: "A single production workspace for everything",
          rationale:
            "Working directly in production removes the safety of separate stages.",
        },
        {
          id: "D",
          text: "Email attachments of notebook files",
          rationale: "Email is not a source control system.",
        },
      ],
      answer: "B",
      explanation:
        "Deployment rules can change settings such as data source connections between stages.",
      reference: REF,
    },
    {
      id: "dp700-03",
      domain: "d1",
      objective: "Implement and manage an analytics solution",
      difficulty: "intermediate",
      question:
        "Sales managers may only see rows for their own region in a Fabric warehouse table. What should be implemented?",
      options: [
        {
          id: "A",
          text: "Row-level security on the table",
          rationale:
            "Correct. Row-level security filters rows based on the user running the query.",
        },
        {
          id: "B",
          text: "A separate workspace per region with copies of the data",
          rationale:
            "Copies increase cost and maintenance and can drift apart.",
        },
        {
          id: "C",
          text: "Workspace Viewer role for everyone",
          rationale: "Workspace roles do not filter rows.",
        },
        {
          id: "D",
          text: "Column encryption of the region column",
          rationale: "Encryption does not filter which rows users see.",
        },
      ],
      answer: "A",
      explanation:
        "Column-level security and dynamic data masking address other requirements, such as hiding specific columns.",
      reference: REF,
    },
    {
      id: "dp700-04",
      domain: "d1",
      objective: "Implement and manage an analytics solution",
      difficulty: "intermediate",
      question:
        "A nightly process must run a data pipeline, then a notebook, and send a notification if any step fails. Where should this orchestration be built?",
      options: [
        {
          id: "A",
          text: "In a KQL queryset",
          rationale: "KQL querysets run queries, not orchestration.",
        },
        {
          id: "B",
          text: "In a semantic model",
          rationale: "Semantic models are for reporting.",
        },
        {
          id: "C",
          text: "In a Fabric data pipeline with activities, dependencies and a failure path",
          rationale:
            "Correct. Pipelines orchestrate activities and can handle failures, for example with notification activities.",
        },
        {
          id: "D",
          text: "In a dashboard tile",
          rationale: "Dashboards display data, they do not orchestrate jobs.",
        },
      ],
      answer: "C",
      explanation:
        "Pipelines can be scheduled or triggered and support conditions such as on success, on failure and on completion.",
      reference: REF,
    },
    {
      id: "dp700-05",
      domain: "d2",
      objective: "Ingest and transform data",
      difficulty: "intermediate",
      question:
        "Data already stored in Azure Data Lake Storage Gen2 should be available in a Fabric lakehouse without copying it. What should the engineer create?",
      options: [
        {
          id: "A",
          text: "A OneLake shortcut to the ADLS Gen2 location",
          rationale:
            "Correct. Shortcuts reference external data in place without duplication.",
        },
        {
          id: "B",
          text: "A nightly full copy with a pipeline",
          rationale: "Copying duplicates data and adds cost and latency.",
        },
        {
          id: "C",
          text: "A Power BI report",
          rationale: "A report does not make data available in the lakehouse.",
        },
        {
          id: "D",
          text: "An eventstream",
          rationale:
            "Eventstreams handle streaming events, not existing files in a data lake.",
        },
      ],
      answer: "A",
      explanation:
        "Shortcuts can point to other OneLake locations, ADLS Gen2, Amazon S3 and other supported sources.",
      reference: REF,
    },
    {
      id: "dp700-06",
      domain: "d2",
      objective: "Ingest and transform data",
      difficulty: "intermediate",
      question:
        "A large source table receives new rows every day, and loading the whole table each night takes too long. What is the best approach?",
      options: [
        {
          id: "A",
          text: "Increase the capacity size and keep full loads",
          rationale: "More capacity treats the symptom and costs more.",
        },
        {
          id: "B",
          text: "Load only once a month",
          rationale: "This would not meet a daily requirement.",
        },
        {
          id: "C",
          text: "Delete the target table before each load",
          rationale: "This still reloads everything.",
        },
        {
          id: "D",
          text: "Implement an incremental load using a watermark column such as a modified date",
          rationale:
            "Correct. Loading only new or changed rows reduces time and cost.",
        },
      ],
      answer: "D",
      explanation:
        "Store the last loaded watermark and use it to filter the next extraction; handle late-arriving and deleted rows explicitly.",
      reference: REF,
    },
    {
      id: "dp700-07",
      domain: "d2",
      objective: "Ingest and transform data",
      difficulty: "foundation",
      question:
        "Telemetry events from IoT devices must be ingested in near real time and queried with KQL for operational dashboards. Which combination fits?",
      options: [
        {
          id: "A",
          text: "Dataflow Gen2 into a warehouse once per day",
          rationale: "Daily batch loads are not near real time.",
        },
        {
          id: "B",
          text: "An eventstream into an eventhouse (KQL database)",
          rationale:
            "Correct. Eventstreams capture streaming data and eventhouses are optimized for KQL queries on it.",
        },
        {
          id: "C",
          text: "Manual CSV upload into a lakehouse",
          rationale: "Manual uploads are not suitable for continuous streams.",
        },
        {
          id: "D",
          text: "A paginated report",
          rationale: "Reports display data; they do not ingest streams.",
        },
      ],
      answer: "B",
      explanation:
        "Real-Time Intelligence items in Fabric are designed for high-volume, time-series and event data.",
      reference: REF,
    },
    {
      id: "dp700-08",
      domain: "d2",
      objective: "Ingest and transform data",
      difficulty: "intermediate",
      question:
        "A data engineer needs complex transformations on large semi-structured JSON files with custom Python logic. Which Fabric item fits best?",
      options: [
        {
          id: "A",
          text: "A dashboard",
          rationale: "Dashboards visualize data.",
        },
        {
          id: "B",
          text: "A KQL queryset",
          rationale:
            "KQL is for querying data in eventhouses, not for custom Python transformations.",
        },
        {
          id: "C",
          text: "A notebook running PySpark",
          rationale:
            "Correct. Spark notebooks handle large-scale, code-based transformations of semi-structured data.",
        },
        {
          id: "D",
          text: "A semantic model measure",
          rationale: "Measures calculate results for reports.",
        },
      ],
      answer: "C",
      explanation:
        "Dataflows Gen2 suit low-code transformations; notebooks suit code-heavy and large-scale work.",
      reference: REF,
    },
    {
      id: "dp700-09",
      domain: "d3",
      objective: "Monitor and optimize an analytics solution",
      difficulty: "foundation",
      question:
        "Where can an engineer see the status and history of pipeline runs and notebook jobs across workspaces they have access to?",
      options: [
        {
          id: "A",
          text: "The Microsoft 365 message center",
          rationale: "The message center announces service changes.",
        },
        {
          id: "B",
          text: "The OneLake file explorer",
          rationale: "File explorer shows files, not job runs.",
        },
        {
          id: "C",
          text: "The Fabric monitoring hub",
          rationale:
            "Correct. The monitoring hub shows activities and their status across Fabric items.",
        },
        {
          id: "D",
          text: "A sensitivity label report",
          rationale: "Label reports do not show job runs.",
        },
      ],
      answer: "C",
      explanation:
        "For capacity-level resource usage, the Fabric Capacity Metrics app shows consumption and throttling.",
      reference: REF,
    },
    {
      id: "dp700-10",
      domain: "d3",
      objective: "Monitor and optimize an analytics solution",
      difficulty: "intermediate",
      question:
        "Queries on a Delta table in a lakehouse have become slow because the table consists of thousands of very small files. What should the engineer do?",
      options: [
        {
          id: "A",
          text: "Convert the table to CSV",
          rationale: "CSV loses Delta features and is usually slower.",
        },
        {
          id: "B",
          text: "Add more columns to the table",
          rationale: "More columns do not fix the small file problem.",
        },
        {
          id: "C",
          text: "Disable V-Order",
          rationale:
            "V-Order is a read optimization; disabling it does not merge files.",
        },
        {
          id: "D",
          text: "Run table maintenance with OPTIMIZE to compact small files",
          rationale:
            "Correct. Compaction merges small files into larger ones and improves read performance.",
        },
      ],
      answer: "D",
      explanation:
        "VACUUM removes old files no longer referenced by the table, after the retention period.",
      reference: REF,
    },
    {
      id: "dp700-11",
      domain: "d3",
      objective: "Monitor and optimize an analytics solution",
      difficulty: "intermediate",
      question:
        "Users report that jobs are delayed during the morning peak, and the capacity metrics show throttling. What is a sensible first step?",
      options: [
        {
          id: "A",
          text: "Identify the most expensive items and schedule heavy background jobs outside peak hours or optimize them",
          rationale:
            "Correct. Spreading and optimizing load reduces throttling before buying more capacity.",
        },
        {
          id: "B",
          text: "Delete the workspace",
          rationale: "This removes the solution instead of fixing performance.",
        },
        {
          id: "C",
          text: "Ignore it, throttling resolves itself permanently",
          rationale: "Throttling recurs if the load pattern stays the same.",
        },
        {
          id: "D",
          text: "Turn off monitoring",
          rationale: "Monitoring is needed to diagnose the problem.",
        },
      ],
      answer: "A",
      explanation:
        "If optimization is not enough, scaling the capacity is the next option.",
      reference: REF,
    },
    {
      id: "dp700-12",
      domain: "d3",
      objective: "Monitor and optimize an analytics solution",
      difficulty: "intermediate",
      question:
        "A pipeline copy activity fails every night with an authentication error after the source system's password was changed. What should the engineer fix?",
      options: [
        {
          id: "A",
          text: "Increase the pipeline timeout",
          rationale: "A timeout does not fix wrong credentials.",
        },
        {
          id: "B",
          text: "Update the credentials of the connection used by the copy activity, ideally using a managed identity or service principal",
          rationale:
            "Correct. The connection must use valid credentials; non-personal identities avoid breaks when passwords change.",
        },
        {
          id: "C",
          text: "Recreate the lakehouse",
          rationale: "The destination is not the problem.",
        },
        {
          id: "D",
          text: "Remove error handling from the pipeline",
          rationale: "Removing error handling hides failures.",
        },
      ],
      answer: "B",
      explanation:
        "Using service principals or managed identities with stored secrets in a secure location reduces failures caused by personal password changes.",
      reference: REF,
    },
  ],
};
