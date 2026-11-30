import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS Certified CloudOps Engineer - Associate (SOA-C03) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: SOA-C03 exam guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html",
};

export const awsSoaC03Questions: PracticeQuestionSet = {
  slug: "aws-soa-c03",
  intro:
    "12 original SOA-C03 practice questions across all five domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AWS SOA-C03 Practice Questions with Answers (2026)",
    description:
      "12 free, original AWS CloudOps Engineer SOA-C03 practice questions on CloudWatch, resilience, automation, security and networking.",
  },
  questions: [
    {
      id: "soac03-01",
      domain: "d1",
      objective:
        "Implement metrics, alarms, and filters by using AWS monitoring and logging services.",
      difficulty: "intermediate",
      question:
        "An operations team needs to monitor memory utilization of EC2 instances in CloudWatch. What must they do?",
      options: [
        {
          id: "A",
          text: "Nothing, memory is a default EC2 metric",
          rationale: "Memory is not collected by default.",
        },
        {
          id: "B",
          text: "Install and configure the CloudWatch agent on the instances",
          rationale:
            "Correct. The agent publishes OS-level metrics such as memory.",
        },
        {
          id: "C",
          text: "Enable detailed monitoring only",
          rationale:
            "Detailed monitoring increases frequency, not metric types.",
        },
        {
          id: "D",
          text: "Enable VPC Flow Logs",
          rationale: "Flow logs capture network traffic metadata.",
        },
      ],
      answer: "B",
      explanation: "The agent can also send log files to CloudWatch Logs.",
      reference: REF,
    },
    {
      id: "soac03-02",
      domain: "d1",
      objective:
        "Identify and remediate issues by using monitoring and availability metrics.",
      difficulty: "intermediate",
      question:
        "When an EC2 instance fails its system status check, it should recover automatically. What is the simplest solution?",
      options: [
        {
          id: "A",
          text: "Increase the instance size",
          rationale: "Size does not fix hardware failures.",
        },
        {
          id: "B",
          text: "A daily Lambda function that reboots all instances",
          rationale: "This is unnecessary and disruptive.",
        },
        {
          id: "C",
          text: "Manual checks by the team every hour",
          rationale: "This is slow and error-prone.",
        },
        {
          id: "D",
          text: "A CloudWatch alarm on StatusCheckFailed_System with the EC2 recover action",
          rationale:
            "Correct. The recover action moves the instance to healthy hardware.",
        },
      ],
      answer: "D",
      explanation: "Auto Scaling groups can also replace unhealthy instances.",
      reference: REF,
    },
    {
      id: "soac03-03",
      domain: "d1",
      objective:
        "Implement performance optimization strategies for compute, storage, and database resources.",
      difficulty: "intermediate",
      question:
        "An RDS database is under heavy read load from reporting queries, slowing down the main application. What helps most?",
      options: [
        {
          id: "A",
          text: "Disable automated backups",
          rationale: "Backups do not cause steady read load.",
        },
        {
          id: "B",
          text: "Move the database to a smaller instance",
          rationale: "This makes performance worse.",
        },
        {
          id: "C",
          text: "Create a read replica and send reporting queries to it",
          rationale: "Correct. Read replicas offload read traffic.",
        },
        {
          id: "D",
          text: "Turn off Multi-AZ",
          rationale:
            "Multi-AZ standby does not serve reads; removing it reduces availability.",
        },
      ],
      answer: "C",
      explanation: "Caching with ElastiCache can also reduce read load.",
      reference: REF,
    },
    {
      id: "soac03-04",
      domain: "d2",
      objective: "Implement scalability and elasticity.",
      difficulty: "foundation",
      question:
        "A web application behind an Application Load Balancer must handle varying load by adding and removing instances automatically. What should be used?",
      options: [
        {
          id: "A",
          text: "A single large EC2 instance",
          rationale: "This does not scale automatically.",
        },
        {
          id: "B",
          text: "An Amazon S3 lifecycle policy",
          rationale: "Lifecycle policies manage objects.",
        },
        {
          id: "C",
          text: "AWS Config rules",
          rationale: "Config evaluates compliance.",
        },
        {
          id: "D",
          text: "An Auto Scaling group with a target tracking scaling policy",
          rationale:
            "Correct. Target tracking adjusts capacity to keep a metric near a target.",
        },
      ],
      answer: "D",
      explanation: "Use ALB health checks so unhealthy instances are replaced.",
      reference: REF,
    },
    {
      id: "soac03-05",
      domain: "d2",
      objective: "Implement backup and restore strategies.",
      difficulty: "intermediate",
      question:
        "A company wants centralized, policy-based backups for EC2, EBS, RDS and DynamoDB across accounts. Which service fits?",
      options: [
        {
          id: "A",
          text: "AWS Backup with backup plans",
          rationale:
            "Correct. AWS Backup centralizes backup policies across services and accounts.",
        },
        {
          id: "B",
          text: "Amazon CloudFront",
          rationale: "CloudFront delivers content.",
        },
        {
          id: "C",
          text: "Amazon Inspector",
          rationale: "Inspector scans for vulnerabilities.",
        },
        {
          id: "D",
          text: "AWS Shield",
          rationale: "Shield protects against DDoS.",
        },
      ],
      answer: "A",
      explanation:
        "Backup vaults and vault lock can protect backups from deletion.",
      reference: REF,
    },
    {
      id: "soac03-06",
      domain: "d2",
      objective: "Implement highly available and resilient environments.",
      difficulty: "intermediate",
      question:
        "An RDS MySQL database must survive the failure of an Availability Zone with automatic failover. What should be enabled?",
      options: [
        {
          id: "A",
          text: "A larger storage volume",
          rationale: "Storage size does not provide failover.",
        },
        {
          id: "B",
          text: "Multi-AZ deployment",
          rationale:
            "Correct. Multi-AZ keeps a standby in another AZ with automatic failover.",
        },
        {
          id: "C",
          text: "Cross-Region snapshots only",
          rationale: "Snapshots require manual restore.",
        },
        {
          id: "D",
          text: "Enhanced Monitoring",
          rationale: "Monitoring does not provide failover.",
        },
      ],
      answer: "B",
      explanation:
        "Applications should connect via the DB endpoint, which follows the failover.",
      reference: REF,
    },
    {
      id: "soac03-07",
      domain: "d3",
      objective: "Automate the management of existing resources.",
      difficulty: "intermediate",
      question:
        "A team must apply OS patches to hundreds of EC2 instances on a schedule and report compliance. What should it use?",
      options: [
        {
          id: "A",
          text: "SSH into each instance manually",
          rationale: "This does not scale.",
        },
        {
          id: "B",
          text: "AWS Systems Manager Patch Manager with maintenance windows",
          rationale:
            "Correct. Patch Manager automates patching and compliance reporting.",
        },
        {
          id: "C",
          text: "Amazon Route 53 health checks",
          rationale: "Health checks do not patch instances.",
        },
        { id: "D", text: "AWS Budgets", rationale: "Budgets track costs." },
      ],
      answer: "B",
      explanation:
        "Instances need the SSM Agent and an instance profile with the right permissions.",
      reference: REF,
    },
    {
      id: "soac03-08",
      domain: "d3",
      objective: "Provision and maintain cloud resources.",
      difficulty: "intermediate",
      question:
        "A CloudFormation stack update would replace a production database. How can the team see this before applying the update?",
      options: [
        {
          id: "A",
          text: "Delete the stack and recreate it",
          rationale: "This destroys resources.",
        },
        {
          id: "B",
          text: "Run the update and check afterwards",
          rationale: "The database would already be replaced.",
        },
        {
          id: "C",
          text: "Create a change set and review the proposed changes",
          rationale:
            "Correct. Change sets show which resources will be modified or replaced.",
        },
        {
          id: "D",
          text: "Disable rollback",
          rationale: "This increases risk.",
        },
      ],
      answer: "C",
      explanation: "Stack policies and DeletionPolicy can add protection.",
      reference: REF,
    },
    {
      id: "soac03-09",
      domain: "d4",
      objective: "Security and Compliance",
      difficulty: "intermediate",
      question:
        "The security team wants to be notified when any S3 bucket in the account becomes publicly accessible, and track configuration compliance over time. What fits best?",
      options: [
        {
          id: "A",
          text: "AWS Config with a managed rule for public S3 buckets and notifications",
          rationale:
            "Correct. Config evaluates resources against rules and records compliance history.",
        },
        {
          id: "B",
          text: "Amazon CloudFront logs",
          rationale: "CloudFront logs do not evaluate bucket settings.",
        },
        {
          id: "C",
          text: "AWS Cost Explorer",
          rationale: "Cost Explorer shows costs.",
        },
        { id: "D", text: "EC2 Auto Recovery", rationale: "This is unrelated." },
      ],
      answer: "A",
      explanation:
        "S3 Block Public Access prevents public exposure in the first place.",
      reference: REF,
    },
    {
      id: "soac03-10",
      domain: "d4",
      objective: "Security and Compliance",
      difficulty: "foundation",
      question:
        "Which service records API calls made in an AWS account for auditing?",
      options: [
        {
          id: "A",
          text: "Amazon CloudWatch Metrics",
          rationale: "Metrics show numeric data, not API calls.",
        },
        {
          id: "B",
          text: "AWS Trusted Advisor",
          rationale: "Trusted Advisor gives recommendations.",
        },
        {
          id: "C",
          text: "Amazon GuardDuty",
          rationale:
            "GuardDuty detects threats using logs but is not the audit record.",
        },
        {
          id: "D",
          text: "AWS CloudTrail",
          rationale: "Correct. CloudTrail logs API activity for auditing.",
        },
      ],
      answer: "D",
      explanation:
        "An organization trail can log all accounts to a central S3 bucket.",
      reference: REF,
    },
    {
      id: "soac03-11",
      domain: "d5",
      objective: "Networking and Content Delivery",
      difficulty: "intermediate",
      question:
        "Instances in a private subnet must download updates from the internet but must not be reachable from the internet. What should be configured?",
      options: [
        {
          id: "A",
          text: "An internet gateway route in the private subnet with public IPs",
          rationale: "This makes instances reachable.",
        },
        {
          id: "B",
          text: "A VPC peering connection",
          rationale: "Peering connects VPCs, not the internet.",
        },
        {
          id: "C",
          text: "A NAT gateway in a public subnet and a route from the private subnet to it",
          rationale: "Correct. NAT allows outbound connections only.",
        },
        {
          id: "D",
          text: "A security group allowing all inbound traffic",
          rationale: "This increases exposure.",
        },
      ],
      answer: "C",
      explanation: "Deploy a NAT gateway per AZ for resilience.",
      reference: REF,
    },
    {
      id: "soac03-12",
      domain: "d5",
      objective: "Networking and Content Delivery",
      difficulty: "intermediate",
      question:
        "An instance can send requests to a server, but responses never arrive. The security group allows the traffic. The subnet's network ACL allows inbound and outbound on port 443 only. What is the likely cause?",
      options: [
        {
          id: "A",
          text: "The network ACL does not allow return traffic on ephemeral ports",
          rationale:
            "Correct. NACLs are stateless, so return traffic on ephemeral ports must be allowed.",
        },
        {
          id: "B",
          text: "Security groups are stateless",
          rationale: "Security groups are stateful.",
        },
        {
          id: "C",
          text: "The instance type is too small",
          rationale: "Size does not block responses.",
        },
        {
          id: "D",
          text: "Route 53 is not configured",
          rationale: "DNS is not the issue if requests are sent.",
        },
      ],
      answer: "A",
      explanation: "Use VPC Flow Logs to see accepted and rejected traffic.",
      reference: REF,
    },
  ],
};
