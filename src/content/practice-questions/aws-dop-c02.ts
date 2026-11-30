import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS Certified DevOps Engineer - Professional (DOP-C02) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: DOP-C02 exam guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html",
};

export const awsDopC02Questions: PracticeQuestionSet = {
  slug: "aws-dop-c02",
  intro:
    "12 original DOP-C02 practice questions across all six domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AWS DOP-C02 Practice Questions with Answers (2026)",
    description:
      "12 free, original AWS DevOps Engineer Professional DOP-C02 practice questions on CI/CD, IaC, resilience, monitoring, incident response and security.",
  },
  questions: [
    {
      id: "dopc02-01",
      domain: "d1",
      objective:
        "Implement deployment strategies for instance, container, and serverless environments.",
      difficulty: "intermediate",
      question:
        "A team deploys to an Auto Scaling group behind an ALB and needs zero downtime with instant rollback by switching traffic back. Which strategy fits best?",
      options: [
        {
          id: "A",
          text: "In-place deployment on all instances at once",
          rationale: "This causes downtime and slow rollback.",
        },
        {
          id: "B",
          text: "Blue/green deployment with a new environment and traffic switch at the load balancer",
          rationale:
            "Correct. Blue/green keeps the old environment for instant rollback.",
        },
        {
          id: "C",
          text: "Manual SSH updates",
          rationale: "This is error-prone and slow.",
        },
        {
          id: "D",
          text: "Deleting the Auto Scaling group before deploying",
          rationale: "This causes downtime.",
        },
      ],
      answer: "B",
      explanation: "CodeDeploy supports blue/green for EC2 and ECS.",
      reference: REF,
    },
    {
      id: "dopc02-02",
      domain: "d1",
      objective: "Integrate automated testing into CI/CD pipelines.",
      difficulty: "intermediate",
      question:
        "A pipeline should stop if integration tests fail in the staging stage. How should this be implemented in CodePipeline?",
      options: [
        {
          id: "A",
          text: "Ask testers to email results",
          rationale: "This is manual and slow.",
        },
        {
          id: "B",
          text: "Run tests weekly outside the pipeline",
          rationale: "Failures would not block deployments.",
        },
        {
          id: "C",
          text: "Add a test action, for example with CodeBuild, in the staging stage before the production stage",
          rationale: "Correct. A failing action stops the pipeline.",
        },
        {
          id: "D",
          text: "Add tests only in production",
          rationale: "Users would see failures.",
        },
      ],
      answer: "C",
      explanation: "Manual approval actions can add a human gate if required.",
      reference: REF,
    },
    {
      id: "dopc02-03",
      domain: "d1",
      objective: "Build and manage artifacts.",
      difficulty: "foundation",
      question:
        "Where should a team store versioned Docker images built by its pipeline for deployment to ECS?",
      options: [
        {
          id: "A",
          text: "Amazon S3 Glacier",
          rationale: "Glacier is archival storage.",
        },
        {
          id: "B",
          text: "An EC2 instance's local disk",
          rationale: "Local disks are not durable registries.",
        },
        {
          id: "C",
          text: "Amazon ECR",
          rationale:
            "Correct. ECR is a managed container registry with image scanning.",
        },
        {
          id: "D",
          text: "AWS CloudTrail",
          rationale: "CloudTrail logs API calls.",
        },
      ],
      answer: "C",
      explanation: "Lifecycle policies can remove old images.",
      reference: REF,
    },
    {
      id: "dopc02-04",
      domain: "d2",
      objective:
        "Deploy automation to create, onboard, and secure AWS accounts in a multi-account or multi-Region environment.",
      difficulty: "intermediate",
      question:
        "A company must deploy the same baseline CloudFormation template to all accounts in an organization, including new accounts. What is the most efficient solution?",
      options: [
        {
          id: "A",
          text: "Log in to each account and deploy manually",
          rationale: "This does not scale.",
        },
        {
          id: "B",
          text: "Email the template to account owners",
          rationale: "This is unreliable.",
        },
        {
          id: "C",
          text: "Use a single stack in the management account only",
          rationale: "This does not deploy to other accounts.",
        },
        {
          id: "D",
          text: "CloudFormation StackSets with service-managed permissions and automatic deployment",
          rationale:
            "Correct. StackSets deploy across accounts and to new accounts automatically.",
        },
      ],
      answer: "D",
      explanation: "Target organizational units to control scope.",
      reference: REF,
    },
    {
      id: "dopc02-05",
      domain: "d2",
      objective:
        "Define cloud infrastructure and reusable components to provision and manage systems throughout their lifecycle.",
      difficulty: "intermediate",
      question:
        "A team wants to detect when resources deployed by CloudFormation have been changed manually. What should it use?",
      options: [
        {
          id: "A",
          text: "CloudFormation drift detection",
          rationale:
            "Correct. Drift detection compares actual configuration with the template.",
        },
        { id: "B", text: "AWS Budgets", rationale: "Budgets track costs." },
        {
          id: "C",
          text: "Amazon Macie",
          rationale: "Macie finds sensitive data.",
        },
        {
          id: "D",
          text: "Route 53 health checks",
          rationale: "These check endpoint health.",
        },
      ],
      answer: "A",
      explanation:
        "AWS Config can also track configuration changes continuously.",
      reference: REF,
    },
    {
      id: "dopc02-06",
      domain: "d3",
      objective:
        "Implement automated recovery processes to meet RTO and RPO requirements.",
      difficulty: "intermediate",
      question:
        "A critical application must recover in another Region within minutes with minimal data loss. Which approach fits?",
      options: [
        {
          id: "A",
          text: "Backup and restore from weekly snapshots",
          rationale: "Recovery would be slow and lose up to a week of data.",
        },
        {
          id: "B",
          text: "Warm standby or active-active with continuous data replication to the second Region",
          rationale: "Correct. These strategies meet low RTO and RPO.",
        },
        {
          id: "C",
          text: "Single-AZ deployment",
          rationale: "This provides no regional recovery.",
        },
        {
          id: "D",
          text: "Manual rebuild from documentation",
          rationale: "This is slow.",
        },
      ],
      answer: "B",
      explanation: "Route 53 failover routing can redirect traffic.",
      reference: REF,
    },
    {
      id: "dopc02-07",
      domain: "d3",
      objective:
        "Implement solutions that are scalable to meet business requirements.",
      difficulty: "intermediate",
      question:
        "An application on ECS needs to scale with the number of messages waiting in an SQS queue. What should be configured?",
      options: [
        {
          id: "A",
          text: "A fixed number of tasks",
          rationale: "This does not scale.",
        },
        {
          id: "B",
          text: "Manual scaling by the on-call engineer",
          rationale: "This is slow.",
        },
        {
          id: "C",
          text: "Application Auto Scaling for the ECS service based on a queue backlog metric",
          rationale: "Correct. Scaling on backlog per task matches workload.",
        },
        {
          id: "D",
          text: "Larger instance types only",
          rationale: "This does not scale task count.",
        },
      ],
      answer: "C",
      explanation:
        "A custom metric of backlog per task often works better than raw queue depth.",
      reference: REF,
    },
    {
      id: "dopc02-08",
      domain: "d4",
      objective: "Monitoring and Logging",
      difficulty: "intermediate",
      question:
        "Logs from many accounts must be collected centrally for analysis and long-term retention. What is a suitable approach?",
      options: [
        {
          id: "A",
          text: "Keep logs only on each instance",
          rationale: "Local logs are lost and hard to analyze.",
        },
        {
          id: "B",
          text: "Email logs daily",
          rationale: "This does not scale.",
        },
        {
          id: "C",
          text: "Disable logging to save costs",
          rationale: "This removes visibility.",
        },
        {
          id: "D",
          text: "Send CloudWatch Logs from all accounts to a central logging account, for example with subscription filters and Kinesis Data Firehose to S3",
          rationale:
            "Correct. Central aggregation supports analysis and retention.",
        },
      ],
      answer: "D",
      explanation:
        "S3 lifecycle policies can move old logs to cheaper storage.",
      reference: REF,
    },
    {
      id: "dopc02-09",
      domain: "d4",
      objective: "Monitoring and Logging",
      difficulty: "foundation",
      question:
        "Which CloudWatch feature extracts numeric metrics from log data, such as counting ERROR entries?",
      options: [
        {
          id: "A",
          text: "Metric filters",
          rationale: "Correct. Metric filters turn log patterns into metrics.",
        },
        {
          id: "B",
          text: "CloudWatch Synthetics",
          rationale: "Synthetics runs canary scripts.",
        },
        { id: "C", text: "Service Quotas", rationale: "This manages limits." },
        {
          id: "D",
          text: "AWS Artifact",
          rationale: "Artifact provides compliance reports.",
        },
      ],
      answer: "A",
      explanation:
        "Alarms on these metrics can trigger notifications or automation.",
      reference: REF,
    },
    {
      id: "dopc02-10",
      domain: "d5",
      objective: "Incident and Event Response",
      difficulty: "intermediate",
      question:
        "When GuardDuty reports a compromised EC2 instance, the instance should be isolated automatically. What is the most efficient design?",
      options: [
        {
          id: "A",
          text: "An EventBridge rule for the GuardDuty finding that triggers automation to replace the instance's security group with an isolation group",
          rationale: "Correct. Event-driven automation responds immediately.",
        },
        {
          id: "B",
          text: "A weekly review of findings",
          rationale: "This is too slow.",
        },
        {
          id: "C",
          text: "Terminate all instances in the account",
          rationale: "This is disproportionate.",
        },
        {
          id: "D",
          text: "Disable GuardDuty",
          rationale: "This removes detection.",
        },
      ],
      answer: "A",
      explanation: "Snapshot volumes first to preserve forensic evidence.",
      reference: REF,
    },
    {
      id: "dopc02-11",
      domain: "d6",
      objective: "Security and Compliance",
      difficulty: "intermediate",
      question:
        "A company must prevent any account in its organization from disabling CloudTrail. What is the strongest control?",
      options: [
        {
          id: "A",
          text: "An IAM policy in each account",
          rationale: "Account admins could change it.",
        },
        {
          id: "B",
          text: "A service control policy denying CloudTrail stop and delete actions",
          rationale:
            "Correct. SCPs set guardrails that account admins cannot override.",
        },
        {
          id: "C",
          text: "A reminder in the wiki",
          rationale: "Documentation does not enforce.",
        },
        {
          id: "D",
          text: "A CloudWatch dashboard",
          rationale: "Dashboards only display data.",
        },
      ],
      answer: "B",
      explanation: "An organization trail adds central logging.",
      reference: REF,
    },
    {
      id: "dopc02-12",
      domain: "d6",
      objective: "Security and Compliance",
      difficulty: "intermediate",
      question:
        "Database credentials used by a pipeline and applications must be rotated automatically and never stored in source code. What fits best?",
      options: [
        {
          id: "A",
          text: "Environment variables committed in the repository",
          rationale: "Secrets would be in source control.",
        },
        {
          id: "B",
          text: "A shared spreadsheet",
          rationale: "This is insecure.",
        },
        {
          id: "C",
          text: "Hard-coded values in the build spec",
          rationale: "Build specs are in source control.",
        },
        {
          id: "D",
          text: "AWS Secrets Manager with rotation, referenced at runtime and in the pipeline",
          rationale:
            "Correct. Secrets Manager stores and rotates secrets securely.",
        },
      ],
      answer: "D",
      explanation: "IAM policies limit which roles can read each secret.",
      reference: REF,
    },
  ],
};
