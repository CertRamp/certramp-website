import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft AZ-305 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam AZ-305",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-305/",
};

export const az305Questions: PracticeQuestionSet = {
  slug: "az-305",
  intro:
    "12 original AZ-305 practice questions across the four design areas, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AZ-305 Practice Questions with Answers (2026)",
    description:
      "12 free, original AZ-305 design questions on identity, governance, monitoring, storage, business continuity and infrastructure in Azure.",
  },
  questions: [
    {
      id: "az305-01",
      domain: "d1",
      objective: "Design governance",
      difficulty: "intermediate",
      question:
        "A company with 30 subscriptions must ensure that resources are only deployed to approved Azure regions, across all current and future subscriptions. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Assign an Azure Policy with allowed locations at a management group that contains all subscriptions",
          rationale:
            "Correct. Policies assigned at management group level apply to all subscriptions below it.",
        },
        {
          id: "B",
          text: "Ask every team to remember the approved regions",
          rationale: "Manual rules are not enforced.",
        },
        {
          id: "C",
          text: "Create a resource lock on each resource group",
          rationale:
            "Locks prevent deletion or changes; they do not restrict regions.",
        },
        {
          id: "D",
          text: "Use Azure Monitor alerts",
          rationale: "Alerts detect but do not prevent deployments.",
        },
      ],
      answer: "A",
      explanation:
        "Organize subscriptions in a management group hierarchy so governance is inherited.",
      reference: REF,
    },
    {
      id: "az305-02",
      domain: "d1",
      objective: "Design authentication and authorization solutions",
      difficulty: "intermediate",
      question:
        "An Azure web app must read secrets from Azure Key Vault without storing credentials in code or configuration. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Store a client secret in the app settings",
          rationale: "A stored secret still has to be protected and rotated.",
        },
        {
          id: "B",
          text: "Use a managed identity for the web app and grant it access to Key Vault",
          rationale:
            "Correct. Managed identities provide credentials managed by Azure.",
        },
        {
          id: "C",
          text: "Make the Key Vault public without authentication",
          rationale: "This exposes the secrets.",
        },
        {
          id: "D",
          text: "Share an administrator's password",
          rationale: "Personal credentials must never be used by applications.",
        },
      ],
      answer: "B",
      explanation:
        "Grant only the permissions the app needs, for example read access to secrets via Azure RBAC.",
      reference: REF,
    },
    {
      id: "az305-03",
      domain: "d1",
      objective: "Design solutions for logging and monitoring",
      difficulty: "foundation",
      question:
        "Security and operations teams need to query logs from many Azure resources in one place and create alerts. What should be the central component?",
      options: [
        {
          id: "A",
          text: "Azure Storage account blobs only",
          rationale:
            "Storage keeps logs but is not designed for querying and alerting.",
        },
        {
          id: "B",
          text: "A spreadsheet updated weekly",
          rationale: "Manual reporting is too slow.",
        },
        {
          id: "C",
          text: "A Log Analytics workspace with diagnostic settings sending resource logs to it",
          rationale:
            "Correct. Log Analytics provides central querying with KQL and alerting.",
        },
        {
          id: "D",
          text: "Azure DNS",
          rationale: "DNS has nothing to do with log analysis.",
        },
      ],
      answer: "C",
      explanation:
        "Microsoft Sentinel can be added on top of the workspace for security analytics.",
      reference: REF,
    },
    {
      id: "az305-04",
      domain: "d2",
      objective: "Design data storage solutions",
      difficulty: "intermediate",
      question:
        "An application needs a globally distributed NoSQL database with single-digit millisecond reads and writes in several regions. Which service fits?",
      options: [
        {
          id: "A",
          text: "Azure SQL Database single database",
          rationale:
            "A single relational database does not provide multi-region writes by default.",
        },
        {
          id: "B",
          text: "Azure Files",
          rationale: "Azure Files is a file share service.",
        },
        {
          id: "C",
          text: "Azure Blob Storage cool tier",
          rationale: "Blob storage is not a low-latency database.",
        },
        {
          id: "D",
          text: "Azure Cosmos DB with multi-region writes",
          rationale:
            "Correct. Cosmos DB is designed for global distribution with low latency.",
        },
      ],
      answer: "D",
      explanation:
        "Choose the consistency level based on the trade-off between consistency, latency and availability.",
      reference: REF,
    },
    {
      id: "az305-05",
      domain: "d2",
      objective: "Design data storage solutions",
      difficulty: "foundation",
      question:
        "Millions of images must be stored cheaply, are accessed rarely after 90 days and must be kept for seven years. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Premium SSD managed disks",
          rationale:
            "Disks are expensive and not designed for large object archives.",
        },
        {
          id: "B",
          text: "Azure Blob Storage with lifecycle management moving blobs to cooler tiers over time",
          rationale:
            "Correct. Lifecycle policies move data to cheaper tiers automatically.",
        },
        {
          id: "C",
          text: "Azure SQL Database",
          rationale:
            "Relational databases are not suited to storing large image files.",
        },
        {
          id: "D",
          text: "Azure Cache for Redis",
          rationale: "Redis is an in-memory cache.",
        },
      ],
      answer: "B",
      explanation:
        "Use the archive tier only if retrieval delays of hours are acceptable.",
      reference: REF,
    },
    {
      id: "az305-06",
      domain: "d2",
      objective: "Design data storage solutions",
      difficulty: "intermediate",
      question:
        "A company is migrating a SQL Server application that uses SQL Agent jobs and cross-database queries, and it wants a managed PaaS service with near-full SQL Server compatibility. What fits best?",
      options: [
        {
          id: "A",
          text: "Azure SQL Managed Instance",
          rationale:
            "Correct. Managed Instance offers high SQL Server compatibility, including SQL Agent and cross-database queries.",
        },
        {
          id: "B",
          text: "Azure Table Storage",
          rationale: "Table Storage is a key-value store, not SQL Server.",
        },
        {
          id: "C",
          text: "Azure Cosmos DB for MongoDB",
          rationale: "This is a NoSQL API, not SQL Server.",
        },
        {
          id: "D",
          text: "Azure Files",
          rationale: "Azure Files does not host databases.",
        },
      ],
      answer: "A",
      explanation:
        "Azure SQL Database suits new cloud applications; SQL Server on Azure VMs gives full control when needed.",
      reference: REF,
    },
    {
      id: "az305-07",
      domain: "d3",
      objective: "Design business continuity solutions",
      difficulty: "intermediate",
      question:
        "Virtual machines running a critical application must be recoverable in another Azure region with an RPO of minutes. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Daily VM backups to the same region",
          rationale:
            "Daily backups in the same region do not meet a minutes-level RPO or regional recovery.",
        },
        {
          id: "B",
          text: "Larger VM sizes",
          rationale: "Size does not provide disaster recovery.",
        },
        {
          id: "C",
          text: "Azure Site Recovery replicating the VMs to a secondary region",
          rationale:
            "Correct. Site Recovery continuously replicates VMs and supports orchestrated failover.",
        },
        {
          id: "D",
          text: "Availability sets",
          rationale:
            "Availability sets protect against failures within a datacenter, not a region.",
        },
      ],
      answer: "C",
      explanation: "Test failovers regularly without affecting production.",
      reference: REF,
    },
    {
      id: "az305-08",
      domain: "d3",
      objective: "Design business continuity solutions",
      difficulty: "foundation",
      question:
        "An application must stay available if one datacenter in an Azure region fails. What should the architect use?",
      options: [
        {
          id: "A",
          text: "Azure Advisor recommendations only",
          rationale: "Advisor gives advice but does not provide availability.",
        },
        {
          id: "B",
          text: "A single VM with premium storage",
          rationale: "A single VM is a single point of failure.",
        },
        {
          id: "C",
          text: "Resource locks",
          rationale:
            "Locks prevent accidental deletion; they do not add availability.",
        },
        {
          id: "D",
          text: "Deploy the VMs across availability zones behind a zone-redundant load balancer",
          rationale:
            "Correct. Availability zones are physically separate locations within a region.",
        },
      ],
      answer: "D",
      explanation:
        "For regional outages, combine zones with a disaster recovery design in a second region.",
      reference: REF,
    },
    {
      id: "az305-09",
      domain: "d4",
      objective: "Design compute solutions",
      difficulty: "intermediate",
      question:
        "A team wants to run containerized microservices without managing servers or Kubernetes clusters, with scale to zero when idle. What fits best?",
      options: [
        {
          id: "A",
          text: "Azure Kubernetes Service with manually managed node pools",
          rationale: "AKS requires managing the cluster.",
        },
        {
          id: "B",
          text: "Azure Virtual Machines with Docker installed",
          rationale: "This requires managing servers.",
        },
        {
          id: "C",
          text: "Azure Batch",
          rationale: "Batch is for large parallel jobs, not microservices.",
        },
        {
          id: "D",
          text: "Azure Container Apps",
          rationale:
            "Correct. Container Apps is serverless, supports microservices and can scale to zero.",
        },
      ],
      answer: "D",
      explanation: "Use AKS when you need full Kubernetes control and APIs.",
      reference: REF,
    },
    {
      id: "az305-10",
      domain: "d4",
      objective: "Design network solutions",
      difficulty: "intermediate",
      question:
        "Several spoke virtual networks must reach shared services and on-premises networks through a central point with consistent security inspection. Which design fits?",
      options: [
        {
          id: "A",
          text: "Connect every spoke directly to on-premises with separate VPNs",
          rationale: "This creates many connections and inconsistent security.",
        },
        {
          id: "B",
          text: "A hub-and-spoke topology with a central firewall in the hub and peered spokes",
          rationale:
            "Correct. The hub centralizes connectivity and inspection.",
        },
        {
          id: "C",
          text: "Put all workloads into one subnet",
          rationale: "This removes segmentation.",
        },
        {
          id: "D",
          text: "Use public IP addresses for all internal traffic",
          rationale: "This exposes internal traffic.",
        },
      ],
      answer: "B",
      explanation:
        "Azure Virtual WAN is a managed alternative for large hub-and-spoke networks.",
      reference: REF,
    },
    {
      id: "az305-11",
      domain: "d4",
      objective: "Design an application architecture",
      difficulty: "intermediate",
      question:
        "Order processing must continue even if the downstream shipping service is temporarily unavailable. Which design helps?",
      options: [
        {
          id: "A",
          text: "Call the shipping service synchronously and fail the order if it is down",
          rationale: "This couples the services tightly.",
        },
        {
          id: "B",
          text: "Increase the timeout to ten minutes",
          rationale: "Long timeouts block users and do not solve outages.",
        },
        {
          id: "C",
          text: "Place orders in Azure Service Bus queues that the shipping service processes when available",
          rationale:
            "Correct. Messaging decouples the services and buffers requests.",
        },
        {
          id: "D",
          text: "Store orders only in memory",
          rationale: "Data is lost if the process restarts.",
        },
      ],
      answer: "C",
      explanation:
        "Service Bus also supports features such as dead-letter queues for messages that cannot be processed.",
      reference: REF,
    },
    {
      id: "az305-12",
      domain: "d4",
      objective: "Design migrations",
      difficulty: "foundation",
      question:
        "A company wants to discover its on-premises servers, assess Azure readiness and estimate costs before migrating. Which service should it start with?",
      options: [
        {
          id: "A",
          text: "Azure Migrate",
          rationale:
            "Correct. Azure Migrate provides discovery, assessment and migration tooling.",
        },
        {
          id: "B",
          text: "Azure Front Door",
          rationale: "Front Door is a global entry point for web applications.",
        },
        {
          id: "C",
          text: "Microsoft Purview",
          rationale: "Purview is for data governance.",
        },
        {
          id: "D",
          text: "Azure DevTest Labs",
          rationale: "DevTest Labs manages test environments.",
        },
      ],
      answer: "A",
      explanation:
        "Assessments help right-size resources and choose between rehosting and modernizing.",
      reference: REF,
    },
  ],
};
