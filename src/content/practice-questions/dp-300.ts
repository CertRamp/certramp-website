import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft DP-300 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Azure Database Administrator Associate",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/",
};

export const dp300Questions: PracticeQuestionSet = {
  slug: "dp-300",
  intro:
    "12 original DP-300 practice questions across all five skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "DP-300 Practice Questions with Answers (2026)",
    description:
      "12 free, original DP-300 practice questions on Azure SQL deployment, security, performance, automation and HA/DR, each fully explained.",
  },
  questions: [
    {
      id: "dp300-01",
      domain: "d1",
      objective: "Plan and implement data platform resources",
      difficulty: "intermediate",
      question:
        "A company wants to migrate SQL Server databases that use SQL Agent jobs and cross-database queries to a PaaS service with minimal changes. Which option fits best?",
      options: [
        {
          id: "A",
          text: "Azure Table Storage",
          rationale: "Table Storage is a key-value store.",
        },
        {
          id: "B",
          text: "Azure SQL Database single database",
          rationale:
            "Single databases lack some instance-level features like SQL Agent.",
        },
        {
          id: "C",
          text: "Azure Cosmos DB",
          rationale: "Cosmos DB is a NoSQL service.",
        },
        {
          id: "D",
          text: "Azure SQL Managed Instance",
          rationale:
            "Correct. Managed Instance offers near-full SQL Server compatibility as PaaS.",
        },
      ],
      answer: "D",
      explanation: "SQL Server on Azure VMs offers full control as IaaS.",
      reference: REF,
    },
    {
      id: "dp300-02",
      domain: "d1",
      objective: "Plan and implement data platform resources",
      difficulty: "intermediate",
      question:
        "Several databases have unpredictable, varying usage peaks at different times. How can costs be optimized?",
      options: [
        {
          id: "A",
          text: "Give each database the maximum size",
          rationale: "This is expensive.",
        },
        {
          id: "B",
          text: "Place them in an elastic pool to share resources",
          rationale:
            "Correct. Elastic pools share resources across databases with varying usage.",
        },
        {
          id: "C",
          text: "Use a single database with fixed compute per database",
          rationale: "Each would need capacity for its own peak.",
        },
        {
          id: "D",
          text: "Move them to Azure Files",
          rationale: "Azure Files is not a database service.",
        },
      ],
      answer: "B",
      explanation:
        "Serverless compute is another option for intermittent single databases.",
      reference: REF,
    },
    {
      id: "dp300-03",
      domain: "d2",
      objective: "Implement a secure environment",
      difficulty: "intermediate",
      question:
        "Database administrators must not be able to read credit card numbers stored in a column, even with full database access. What should be used?",
      options: [
        {
          id: "A",
          text: "Transparent Data Encryption",
          rationale: "TDE encrypts data at rest but DBAs can still read data.",
        },
        {
          id: "B",
          text: "Dynamic data masking",
          rationale: "Masking can be bypassed by privileged users.",
        },
        {
          id: "C",
          text: "Always Encrypted",
          rationale:
            "Correct. Data is encrypted client-side and keys are not available to the database engine.",
        },
        {
          id: "D",
          text: "Firewall rules",
          rationale: "Firewall rules control network access.",
        },
      ],
      answer: "C",
      explanation:
        "Always Encrypted with secure enclaves allows richer queries.",
      reference: REF,
    },
    {
      id: "dp300-04",
      domain: "d2",
      objective: "Implement a secure environment",
      difficulty: "foundation",
      question:
        "Which authentication method lets users sign in to Azure SQL with their organizational identities and MFA?",
      options: [
        {
          id: "A",
          text: "SQL authentication only",
          rationale: "SQL logins do not use organizational identities.",
        },
        {
          id: "B",
          text: "Anonymous access",
          rationale: "Azure SQL does not allow anonymous access.",
        },
        {
          id: "C",
          text: "Shared accounts",
          rationale: "Shared accounts remove accountability.",
        },
        {
          id: "D",
          text: "Microsoft Entra authentication",
          rationale:
            "Correct. Entra ID supports organizational identities and MFA.",
        },
      ],
      answer: "D",
      explanation:
        "Managed identities let applications connect without passwords.",
      reference: REF,
    },
    {
      id: "dp300-05",
      domain: "d2",
      objective: "Implement a secure environment",
      difficulty: "intermediate",
      question:
        "An auditor requires a record of database events such as logins and schema changes for Azure SQL Database. What should be enabled?",
      options: [
        {
          id: "A",
          text: "Auditing to a Log Analytics workspace or storage account",
          rationale: "Correct. Auditing tracks database events for compliance.",
        },
        {
          id: "B",
          text: "Query Store",
          rationale: "Query Store tracks query performance.",
        },
        { id: "C", text: "Elastic pools", rationale: "Pools share resources." },
        { id: "D", text: "Read scale-out", rationale: "This offloads reads." },
      ],
      answer: "A",
      explanation: "Microsoft Defender for SQL can add threat detection.",
      reference: REF,
    },
    {
      id: "dp300-06",
      domain: "d3",
      objective: "Monitor, configure, and optimize database resources",
      difficulty: "intermediate",
      question:
        "A query became slower after a plan change. Which feature helps identify the regression and force the previous plan?",
      options: [
        { id: "A", text: "Database Mail", rationale: "Mail sends emails." },
        {
          id: "B",
          text: "Query Store",
          rationale:
            "Correct. Query Store records plans and runtime statistics and can force plans.",
        },
        {
          id: "C",
          text: "Geo-replication",
          rationale: "This is for disaster recovery.",
        },
        {
          id: "D",
          text: "Azure Backup",
          rationale: "Backups do not fix plans.",
        },
      ],
      answer: "B",
      explanation: "Automatic tuning can force last good plans automatically.",
      reference: REF,
    },
    {
      id: "dp300-07",
      domain: "d3",
      objective: "Monitor, configure, and optimize database resources",
      difficulty: "intermediate",
      question:
        "An Azure SQL Database shows high CPU and missing-index recommendations. What is a good first step?",
      options: [
        {
          id: "A",
          text: "Delete all indexes",
          rationale: "This usually makes performance worse.",
        },
        {
          id: "B",
          text: "Disable monitoring",
          rationale: "This removes visibility.",
        },
        {
          id: "C",
          text: "Review and test the index recommendations, for example with automatic tuning or manual creation",
          rationale: "Correct. Appropriate indexes can reduce CPU for queries.",
        },
        {
          id: "D",
          text: "Restore an old backup",
          rationale: "This does not address the cause.",
        },
      ],
      answer: "C",
      explanation: "Validate the effect of index changes on writes too.",
      reference: REF,
    },
    {
      id: "dp300-08",
      domain: "d4",
      objective: "Configure and manage automation of tasks",
      difficulty: "intermediate",
      question:
        "Index maintenance jobs must run on a schedule across many Azure SQL databases. What can be used?",
      options: [
        {
          id: "A",
          text: "Manual execution every night",
          rationale: "This is not automation.",
        },
        {
          id: "B",
          text: "Azure Front Door",
          rationale: "Front Door is a web entry point.",
        },
        {
          id: "C",
          text: "Dynamic data masking",
          rationale: "Masking hides data.",
        },
        {
          id: "D",
          text: "Elastic jobs",
          rationale:
            "Correct. Elastic jobs run T-SQL on a schedule across many databases.",
        },
      ],
      answer: "D",
      explanation: "SQL Agent fills this role on Managed Instance and VMs.",
      reference: REF,
    },
    {
      id: "dp300-09",
      domain: "d4",
      objective: "Configure and manage automation of tasks",
      difficulty: "foundation",
      question:
        "A team wants to deploy Azure SQL resources consistently in several environments. What should it use?",
      options: [
        {
          id: "A",
          text: "Infrastructure as code such as Bicep or ARM templates",
          rationale: "Correct. Templates make deployments repeatable.",
        },
        {
          id: "B",
          text: "Screenshots of portal settings",
          rationale: "These cannot be deployed.",
        },
        {
          id: "C",
          text: "Manual portal clicks each time",
          rationale: "These are error-prone.",
        },
        {
          id: "D",
          text: "Email instructions",
          rationale: "These are not repeatable.",
        },
      ],
      answer: "A",
      explanation: "Pipelines can deploy templates automatically.",
      reference: REF,
    },
    {
      id: "dp300-10",
      domain: "d5",
      objective:
        "Plan and configure a high availability and disaster recovery (HA/DR) environment",
      difficulty: "intermediate",
      question:
        "An application must fail over to another region automatically with the same connection string. Which feature fits best for Azure SQL Database?",
      options: [
        {
          id: "A",
          text: "Long-term backup retention",
          rationale: "Backups require manual restore.",
        },
        {
          id: "B",
          text: "Failover groups",
          rationale:
            "Correct. Failover groups provide listener endpoints that follow failover.",
        },
        { id: "C", text: "Query Store", rationale: "This is for performance." },
        { id: "D", text: "Elastic jobs", rationale: "This is for automation." },
      ],
      answer: "B",
      explanation:
        "Active geo-replication alone requires connection changes on failover.",
      reference: REF,
    },
    {
      id: "dp300-11",
      domain: "d5",
      objective:
        "Plan and configure a high availability and disaster recovery (HA/DR) environment",
      difficulty: "foundation",
      question:
        "A user accidentally deleted rows an hour ago. How can the data be recovered in Azure SQL Database?",
      options: [
        {
          id: "A",
          text: "Restore the database to a point in time before the deletion",
          rationale: "Correct. Point-in-time restore uses automated backups.",
        },
        {
          id: "B",
          text: "Increase the service tier",
          rationale: "This does not restore data.",
        },
        {
          id: "C",
          text: "Enable TDE",
          rationale: "Encryption does not restore data.",
        },
        {
          id: "D",
          text: "Add a firewall rule",
          rationale: "This controls access.",
        },
      ],
      answer: "A",
      explanation:
        "Restore creates a new database from which data can be copied back.",
      reference: REF,
    },
    {
      id: "dp300-12",
      domain: "d5",
      objective:
        "Plan and configure a high availability and disaster recovery (HA/DR) environment",
      difficulty: "intermediate",
      question:
        "A SQL Server on Azure VMs deployment needs high availability across Availability Zones with automatic failover. What should be configured?",
      options: [
        {
          id: "A",
          text: "A single VM with a larger disk",
          rationale: "This is a single point of failure.",
        },
        {
          id: "B",
          text: "Dynamic data masking",
          rationale: "This hides data.",
        },
        {
          id: "C",
          text: "An Always On availability group across VMs in different zones",
          rationale:
            "Correct. Availability groups provide automatic failover for SQL Server.",
        },
        {
          id: "D",
          text: "Database Mail",
          rationale: "Mail does not provide HA.",
        },
      ],
      answer: "C",
      explanation: "Failover cluster instances are another option.",
      reference: REF,
    },
  ],
};
