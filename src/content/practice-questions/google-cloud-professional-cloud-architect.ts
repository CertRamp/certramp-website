import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Google Cloud Professional Cloud Architect sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Google Cloud: Professional Cloud Architect",
  url: "https://cloud.google.com/learn/certification/cloud-architect",
};

export const gcpCloudArchitectQuestions: PracticeQuestionSet = {
  slug: "google-cloud-professional-cloud-architect",
  intro:
    "12 original Professional Cloud Architect practice questions across all six exam sections. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "Google Professional Cloud Architect Practice Questions (2026)",
    description:
      "12 free, original Google Cloud Professional Cloud Architect practice questions on design, provisioning, security, optimization and operations.",
  },
  questions: [
    {
      id: "gcppca-01",
      domain: "d1",
      objective: "1.3 Designing network, storage, and compute resources",
      difficulty: "intermediate",
      question:
        "A global application needs a relational database with strong consistency and horizontal scaling across regions. Which service fits best?",
      options: [
        {
          id: "A",
          text: "Cloud SQL",
          rationale: "Cloud SQL is regional and scales vertically.",
        },
        {
          id: "B",
          text: "Spanner",
          rationale:
            "Correct. Spanner offers global scale with strong consistency.",
        },
        {
          id: "C",
          text: "Memorystore",
          rationale: "Memorystore is an in-memory cache.",
        },
        {
          id: "D",
          text: "Cloud Storage",
          rationale: "Cloud Storage is object storage.",
        },
      ],
      answer: "B",
      explanation: "Bigtable is NoSQL and not relational.",
      reference: REF,
    },
    {
      id: "gcppca-02",
      domain: "d1",
      objective:
        "1.2 Designing a cloud solution infrastructure that meets technical requirements",
      difficulty: "intermediate",
      question:
        "A team wants to run stateless containers that scale to zero when idle, without managing clusters. What should they use?",
      options: [
        {
          id: "A",
          text: "Cloud Run",
          rationale:
            "Correct. Cloud Run is serverless for containers and scales to zero.",
        },
        {
          id: "B",
          text: "Compute Engine managed instance groups",
          rationale: "These require managing VMs.",
        },
        {
          id: "C",
          text: "GKE Standard",
          rationale: "Standard clusters require node management.",
        },
        {
          id: "D",
          text: "Bare Metal Solution",
          rationale: "This is for specialized workloads.",
        },
      ],
      answer: "A",
      explanation:
        "GKE Autopilot is an option when Kubernetes features are needed.",
      reference: REF,
    },
    {
      id: "gcppca-03",
      domain: "d1",
      objective:
        "1.4 Creating a migration plan (i.e., documents and architectural diagrams)",
      difficulty: "intermediate",
      question:
        "A company wants to move VMs to Google Cloud quickly with minimal changes, then modernize later. Which migration approach fits first?",
      options: [
        {
          id: "A",
          text: "Rewrite all applications as microservices before moving",
          rationale: "This delays migration.",
        },
        {
          id: "B",
          text: "Retire all applications",
          rationale: "Retiring needed apps is not migration.",
        },
        {
          id: "C",
          text: "Lift and shift (rehost) to Compute Engine",
          rationale: "Correct. Rehosting moves workloads with minimal change.",
        },
        {
          id: "D",
          text: "Buy new on-premises hardware",
          rationale: "This is not migration to the cloud.",
        },
      ],
      answer: "C",
      explanation: "Migrate to Virtual Machines can support rehosting.",
      reference: REF,
    },
    {
      id: "gcppca-04",
      domain: "d2",
      objective: "2.1 Configuring network topologies",
      difficulty: "intermediate",
      question:
        "Several projects owned by different teams must use a common, centrally managed VPC network. What should be used?",
      options: [
        {
          id: "A",
          text: "Separate VPCs with public IPs",
          rationale: "This lacks central control.",
        },
        {
          id: "B",
          text: "VPN between every project",
          rationale: "This is complex.",
        },
        { id: "C", text: "Cloud CDN", rationale: "CDN caches content." },
        {
          id: "D",
          text: "Shared VPC",
          rationale:
            "Correct. Shared VPC lets a host project share networks with service projects.",
        },
      ],
      answer: "D",
      explanation:
        "Network admins manage the host project; teams deploy in service projects.",
      reference: REF,
    },
    {
      id: "gcppca-05",
      domain: "d2",
      objective: "2.2 Configuring individual storage systems",
      difficulty: "foundation",
      question:
        "Logs must be kept for seven years at the lowest cost and are rarely accessed. Which Cloud Storage class fits best?",
      options: [
        {
          id: "A",
          text: "Archive storage",
          rationale:
            "Correct. Archive is lowest cost for rarely accessed data.",
        },
        {
          id: "B",
          text: "Standard storage",
          rationale: "Standard is for frequently accessed data.",
        },
        {
          id: "C",
          text: "Nearline for daily access",
          rationale: "Nearline is for roughly monthly access.",
        },
        { id: "D", text: "Local SSD", rationale: "Local SSD is ephemeral." },
      ],
      answer: "A",
      explanation: "Bucket lock with retention policies can enforce retention.",
      reference: REF,
    },
    {
      id: "gcppca-06",
      domain: "d3",
      objective: "3.1 Designing for security",
      difficulty: "intermediate",
      question:
        "An application on Compute Engine needs access to Cloud Storage. What is the recommended way to authenticate?",
      options: [
        {
          id: "A",
          text: "Store a user's password in the code",
          rationale: "This is insecure.",
        },
        {
          id: "B",
          text: "Use a dedicated service account with least-privilege roles attached to the VM",
          rationale:
            "Correct. Service accounts provide workload identity without stored keys.",
        },
        {
          id: "C",
          text: "Make the bucket public",
          rationale: "This exposes data.",
        },
        {
          id: "D",
          text: "Download a service account key and commit it to Git",
          rationale: "Keys in repositories can leak.",
        },
      ],
      answer: "B",
      explanation: "Avoid service account keys where possible.",
      reference: REF,
    },
    {
      id: "gcppca-07",
      domain: "d3",
      objective: "3.2 Designing for compliance",
      difficulty: "intermediate",
      question:
        "Regulations require that resources are only created in EU regions across the whole organization. What should be configured?",
      options: [
        {
          id: "A",
          text: "A naming convention",
          rationale: "Names do not enforce location.",
        },
        {
          id: "B",
          text: "A monthly manual audit",
          rationale: "This is detective and slow.",
        },
        {
          id: "C",
          text: "An organization policy restricting resource locations",
          rationale:
            "Correct. Organization policies enforce constraints across projects.",
        },
        {
          id: "D",
          text: "Cloud CDN",
          rationale: "CDN does not restrict locations.",
        },
      ],
      answer: "C",
      explanation: "Apply at the organization or folder level.",
      reference: REF,
    },
    {
      id: "gcppca-08",
      domain: "d4",
      objective: "Analyzing and optimizing technical and business processes",
      difficulty: "intermediate",
      question:
        "A batch workload can tolerate interruptions and must run at the lowest cost. Which compute option fits best?",
      options: [
        {
          id: "A",
          text: "Spot VMs",
          rationale:
            "Correct. Spot VMs are much cheaper and suitable for fault-tolerant workloads.",
        },
        { id: "B", text: "Sole-tenant nodes", rationale: "These cost more." },
        {
          id: "C",
          text: "Committed use for unpredictable short jobs",
          rationale: "Commitments fit steady usage.",
        },
        { id: "D", text: "Larger standard VMs", rationale: "These cost more." },
      ],
      answer: "A",
      explanation: "Design jobs to checkpoint progress.",
      reference: REF,
    },
    {
      id: "gcppca-09",
      domain: "d4",
      objective: "Analyzing and optimizing technical and business processes",
      difficulty: "intermediate",
      question:
        "Management wants to understand and attribute cloud costs by team. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Use one project for everything without labels",
          rationale: "This hides attribution.",
        },
        { id: "B", text: "Turn off billing", rationale: "This is impossible." },
        {
          id: "C",
          text: "Delete unused projects only",
          rationale: "This does not attribute costs.",
        },
        {
          id: "D",
          text: "Structure projects by team, apply labels and export billing data to BigQuery for analysis",
          rationale: "Correct. This enables cost attribution and reporting.",
        },
      ],
      answer: "D",
      explanation: "Budgets and alerts help control spending.",
      reference: REF,
    },
    {
      id: "gcppca-10",
      domain: "d5",
      objective: "Managing implementation",
      difficulty: "intermediate",
      question:
        "A team wants to manage Google Cloud infrastructure as code with review and repeatable deployments. What fits best?",
      options: [
        {
          id: "A",
          text: "Manual console changes",
          rationale: "These are not repeatable.",
        },
        {
          id: "B",
          text: "Terraform with code review and a CI/CD pipeline",
          rationale:
            "Correct. IaC with reviews provides repeatability and control.",
        },
        {
          id: "C",
          text: "Screenshots of configuration",
          rationale: "These do not deploy anything.",
        },
        {
          id: "D",
          text: "Spreadsheets of settings",
          rationale: "These are not executable.",
        },
      ],
      answer: "B",
      explanation:
        "Store state securely, for example in a Cloud Storage backend.",
      reference: REF,
    },
    {
      id: "gcppca-11",
      domain: "d6",
      objective: "Ensuring solution and operations excellence",
      difficulty: "intermediate",
      question:
        "An SRE team wants to balance reliability and release speed for a service. What should it define?",
      options: [
        {
          id: "A",
          text: "No metrics, to keep it simple",
          rationale: "Without metrics there is no objective basis.",
        },
        {
          id: "B",
          text: "Unlimited releases regardless of failures",
          rationale: "This ignores reliability.",
        },
        {
          id: "C",
          text: "Service level objectives with an error budget",
          rationale:
            "Correct. Error budgets govern how much unreliability is acceptable.",
        },
        {
          id: "D",
          text: "Daily full outages for testing",
          rationale: "This harms users.",
        },
      ],
      answer: "C",
      explanation:
        "When the error budget is exhausted, focus shifts to reliability work.",
      reference: REF,
    },
    {
      id: "gcppca-12",
      domain: "d6",
      objective: "Ensuring solution and operations excellence",
      difficulty: "foundation",
      question:
        "Which service collects metrics, logs and alerts for Google Cloud resources?",
      options: [
        { id: "A", text: "Cloud Build", rationale: "Cloud Build runs builds." },
        {
          id: "B",
          text: "Artifact Registry",
          rationale: "This stores artifacts.",
        },
        {
          id: "C",
          text: "Cloud Armor",
          rationale: "Cloud Armor protects applications.",
        },
        {
          id: "D",
          text: "Google Cloud Observability (Cloud Monitoring and Cloud Logging)",
          rationale: "Correct. It provides monitoring, logging and alerting.",
        },
      ],
      answer: "D",
      explanation: "Uptime checks and alerting policies support operations.",
      reference: REF,
    },
  ],
};
