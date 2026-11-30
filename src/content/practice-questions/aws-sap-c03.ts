import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free SAP-C03 sample questions: ORIGINAL questions written by CertRamp against the
 * AWS SAP-C03 exam guide. Not taken from the paid practice exams, not recalled exam
 * content and not presented as real exam questions.
 */
const GUIDE = {
  label: "AWS: SAP-C03 Exam Guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html",
};

export const awsSapC03Questions: PracticeQuestionSet = {
  slug: "aws-sap-c03",
  intro:
    "16 original SAP-C03 practice questions across the five domains of the AWS exam guide, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "SAP-C03 Practice Questions with Answers (AWS SA Pro, 2026)",
    description:
      "16 free, original SAP-C03 practice questions on cloud architecture, AI integration, multi-account security, cost, disaster recovery, migration and automation.",
  },
  questions: [
    /* ── Domain 1 (25%) ───────────────────────────────────────────────────── */
    {
      id: "sapc03-d1-tgw",
      domain: "d1",
      objective: "Design network architectures.",
      difficulty: "intermediate",
      question:
        "A company has 60 VPCs across several accounts in one Region and two on-premises data centers connected with AWS Direct Connect. All VPCs need to reach each other and the data centers, and the network team wants central routing control with the least operational overhead. What should a solutions architect recommend?",
      options: [
        { id: "A", text: "Create VPC peering connections between every pair of VPCs", rationale: "A full mesh of 60 VPCs needs 1,770 peering connections, and peering is not transitive, so it does not give central routing to on-premises." },
        { id: "B", text: "Use AWS Transit Gateway shared through AWS Resource Access Manager, attach the VPCs and connect Direct Connect through a Direct Connect gateway", rationale: "Correct. Transit Gateway acts as a central hub with route tables for VPC-to-VPC and hybrid routing." },
        { id: "C", text: "Deploy a VPN appliance on Amazon EC2 in each VPC", rationale: "Self-managed appliances add significant operational overhead and single points of failure." },
        { id: "D", text: "Expose every service through public endpoints and restrict access with security groups", rationale: "This does not provide private connectivity and increases the attack surface." },
      ],
      answer: "B",
      explanation:
        "Transit Gateway scales hub-and-spoke routing across accounts, supports segmentation with multiple route tables and integrates with Direct Connect gateways for hybrid connectivity.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d1-global",
      domain: "d1",
      objective: "Design architectures built for the cloud.",
      difficulty: "advanced",
      question:
        "A global shopping app must serve users in North America and Europe with low latency, keep running if one Region fails, and let users read and write their shopping carts in both Regions. Which design meets these requirements?",
      options: [
        { id: "A", text: "Deploy the application in two Regions, use Amazon DynamoDB global tables for carts and Amazon Route 53 latency-based routing with health checks", rationale: "Correct. Global tables replicate writes across Regions, and Route 53 sends users to the nearest healthy Region." },
        { id: "B", text: "Deploy in one Region with an Amazon RDS Multi-AZ database and Amazon CloudFront in front", rationale: "Multi-AZ protects against an Availability Zone failure, not a Regional failure, and writes still go to one Region." },
        { id: "C", text: "Deploy in two Regions with an RDS read replica in the second Region", rationale: "A read replica cannot accept writes, so users in the second Region could not update carts without failover." },
        { id: "D", text: "Store carts in Amazon S3 in one Region and use S3 Transfer Acceleration", rationale: "This keeps a single Region as a point of failure and is not suited to low-latency cart updates." },
      ],
      answer: "A",
      explanation:
        "Active-active multi-Region designs need a data layer that accepts writes in every Region. DynamoDB global tables provide multi-Region replication with conflict resolution.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d1-bedrock",
      domain: "d1",
      objective: "Integrate AI and ML services into architectures.",
      difficulty: "intermediate",
      question:
        "A company wants to add a generative AI assistant that answers questions from its internal documents. It does not want to train or host its own foundation models and wants answers grounded in its own data. Which approach fits best?",
      options: [
        { id: "A", text: "Train a large language model from scratch on Amazon EC2 GPU instances", rationale: "Training a foundation model from scratch is costly and contradicts the requirement not to train models." },
        { id: "B", text: "Use Amazon Rekognition to analyze the documents", rationale: "Rekognition analyzes images and video; it does not generate answers to questions." },
        { id: "C", text: "Use Amazon Bedrock with a knowledge base that retrieves relevant document content for the model (retrieval-augmented generation)", rationale: "Correct. Bedrock provides managed foundation models, and knowledge bases ground answers in the company's documents." },
        { id: "D", text: "Load all documents into Amazon Redshift and query them with SQL", rationale: "SQL queries do not produce natural-language answers to free-form questions." },
      ],
      answer: "C",
      explanation:
        "Retrieval-augmented generation keeps company data out of model training and lets answers reflect current documents. Access to the knowledge base should follow existing permissions.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d1-hybrid-dx",
      domain: "d1",
      objective: "Design hybrid cloud integration patterns.",
      difficulty: "intermediate",
      question:
        "A company uses a single AWS Direct Connect connection for production traffic to AWS. It needs a cost-effective backup path if the connection fails. What should the solutions architect recommend?",
      options: [
        { id: "A", text: "Rely on the Direct Connect SLA and add no backup", rationale: "A single connection is a single point of failure, regardless of the provider's commitment." },
        { id: "B", text: "Move all traffic to the public internet without encryption", rationale: "This removes privacy and security for production traffic." },
        { id: "C", text: "Order a second Direct Connect connection in the same location on the same device", rationale: "A connection on the same device and location shares failure points, and it costs more than a VPN backup." },
        { id: "D", text: "Configure an AWS Site-to-Site VPN as a backup path to the same virtual private gateway or transit gateway", rationale: "Correct. A VPN over the internet is a low-cost backup that takes over automatically through BGP routing." },
      ],
      answer: "D",
      explanation:
        "For maximum resiliency, AWS recommends multiple Direct Connect connections in separate locations. When cost matters more, a Site-to-Site VPN is a common backup with lower bandwidth.",
      reference: GUIDE,
    },

    /* ── Domain 2 (25%) ───────────────────────────────────────────────────── */
    {
      id: "sapc03-d2-scp",
      domain: "d2",
      objective: "Design multi-account governance and compliance solutions.",
      difficulty: "intermediate",
      question:
        "Security requires that no one in any member account, including account administrators, can stop or delete the organization's AWS CloudTrail trails. What is the most effective control?",
      options: [
        { id: "A", text: "An IAM policy attached to every user in every account", rationale: "Administrators could remove or change their own IAM policies, and new users might be missed." },
        { id: "B", text: "A service control policy in AWS Organizations that denies the relevant CloudTrail actions", rationale: "Correct. SCPs set maximum permissions for member accounts and apply even to their administrators and root users." },
        { id: "C", text: "An Amazon CloudWatch alarm that sends an email when CloudTrail is stopped", rationale: "An alarm only detects the change after it happens; it does not prevent it." },
        { id: "D", text: "A tag on each trail that says do not delete", rationale: "Tags do not enforce anything on their own." },
      ],
      answer: "B",
      explanation:
        "SCPs are preventive guardrails across the organization. They do not grant permissions; they limit what IAM policies in member accounts can allow.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d2-identity-center",
      domain: "d2",
      objective: "Design identity security architectures.",
      difficulty: "foundation",
      question:
        "A company with 40 AWS accounts wants employees to sign in once with their corporate identity provider and receive role-based access to the accounts they need. Which service fits best?",
      options: [
        { id: "A", text: "AWS IAM Identity Center connected to the corporate identity provider", rationale: "Correct. IAM Identity Center provides single sign-on and permission sets across accounts in an organization." },
        { id: "B", text: "Separate IAM users in each account with shared passwords", rationale: "This duplicates identities, weakens security and is hard to manage at scale." },
        { id: "C", text: "Long-term access keys emailed to each employee", rationale: "Long-term keys are a security risk and do not provide single sign-on." },
        { id: "D", text: "Amazon Cognito user pools for employee console access", rationale: "Cognito is designed for customer identities in applications, not workforce access to AWS accounts." },
      ],
      answer: "A",
      explanation:
        "IAM Identity Center issues short-term credentials through permission sets, so access is centrally granted and revoked when people change roles or leave.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d2-kms-cross-account",
      domain: "d2",
      objective: "Design solutions to implement encryption and key management strategies.",
      difficulty: "advanced",
      question:
        "An analytics account must read objects in an S3 bucket in a data account. The objects are encrypted with a customer managed AWS KMS key in the data account. Reads fail with access denied even though the bucket policy allows the analytics role. What is missing?",
      options: [
        { id: "A", text: "S3 Transfer Acceleration on the bucket", rationale: "Transfer Acceleration speeds up transfers; it has nothing to do with permissions." },
        { id: "B", text: "A public bucket ACL", rationale: "Making the bucket public is insecure and would not grant use of the KMS key." },
        { id: "C", text: "Permission to use the KMS key: the key policy must allow the analytics account, and the analytics role needs kms:Decrypt in its IAM policy", rationale: "Correct. Cross-account access to SSE-KMS objects needs both S3 permissions and permission to use the key." },
        { id: "D", text: "Switching the bucket to a different Region", rationale: "Moving the bucket does not solve a missing key permission." },
      ],
      answer: "C",
      explanation:
        "For cross-account use of a customer managed key, the key policy must trust the other account and an IAM policy in that account must allow the specific KMS actions.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d2-guardrails",
      domain: "d2",
      objective: "Design security and responsible AI controls.",
      difficulty: "intermediate",
      question:
        "A company's customer-facing generative AI chatbot runs on Amazon Bedrock. It must block harmful content and avoid revealing personally identifiable information in responses. Which feature addresses this most directly?",
      options: [
        { id: "A", text: "Amazon GuardDuty", rationale: "GuardDuty detects threats in AWS accounts and workloads; it does not filter model inputs and outputs." },
        { id: "B", text: "AWS Shield Advanced", rationale: "Shield protects against DDoS attacks, not harmful model content." },
        { id: "C", text: "Amazon Inspector", rationale: "Inspector scans workloads for software vulnerabilities." },
        { id: "D", text: "Amazon Bedrock Guardrails with content filters and sensitive information filters", rationale: "Correct. Guardrails can filter harmful content and detect or mask PII in prompts and responses." },
      ],
      answer: "D",
      explanation:
        "Responsible AI controls work at the model interaction layer. They complement, but do not replace, identity, network and data protection controls.",
      reference: GUIDE,
    },

    /* ── Domain 3 (15%) ───────────────────────────────────────────────────── */
    {
      id: "sapc03-d3-savings-plans",
      domain: "d3",
      objective: "Design architectures based on AWS pricing models.",
      difficulty: "foundation",
      question:
        "A company runs a steady baseline of compute 24/7 across Amazon EC2, AWS Fargate and AWS Lambda, and expects to change instance families over the next three years. Which pricing option reduces cost while keeping this flexibility?",
      options: [
        { id: "A", text: "Spot Instances for the whole baseline", rationale: "Spot capacity can be interrupted and is not suitable for an always-on baseline." },
        { id: "B", text: "Standard Reserved Instances for a specific instance type", rationale: "Standard RIs are tied to instance attributes and do not cover Fargate or Lambda." },
        { id: "C", text: "Compute Savings Plans", rationale: "Correct. Compute Savings Plans apply across EC2 instance families, Regions, Fargate and Lambda in exchange for a usage commitment." },
        { id: "D", text: "On-Demand Instances only", rationale: "On-Demand gives flexibility but no discount for a predictable baseline." },
      ],
      answer: "C",
      explanation:
        "Commit to the predictable baseline with Savings Plans, cover peaks On-Demand and use Spot for interruption-tolerant workloads.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d3-gateway-endpoint",
      domain: "d3",
      objective: "Optimize data transfer and network costs.",
      difficulty: "intermediate",
      question:
        "Instances in private subnets download terabytes of data from Amazon S3 in the same Region every month through a NAT gateway, and the NAT data processing charges are high. What is the most cost-effective change?",
      options: [
        { id: "A", text: "Add a gateway VPC endpoint for S3 and update the private subnet route tables", rationale: "Correct. Gateway endpoints for S3 have no hourly or data processing charges and keep traffic off the NAT gateway." },
        { id: "B", text: "Add a second NAT gateway", rationale: "More NAT gateways add cost and still process the same data." },
        { id: "C", text: "Move the instances to public subnets with public IP addresses", rationale: "This weakens the security design that private subnets provide." },
        { id: "D", text: "Use S3 Transfer Acceleration", rationale: "Transfer Acceleration adds charges and is meant for long-distance transfers over the internet." },
      ],
      answer: "A",
      explanation:
        "Gateway endpoints exist for S3 and DynamoDB. For other services, interface endpoints (PrivateLink) can also avoid NAT traffic but carry their own charges.",
      reference: GUIDE,
    },

    /* ── Domain 4 (15%) ───────────────────────────────────────────────────── */
    {
      id: "sapc03-d4-warm-standby",
      domain: "d4",
      objective: "Design disaster recovery architectures.",
      difficulty: "intermediate",
      question:
        "A business-critical application needs an RTO of 15 minutes and an RPO of a few seconds after a Regional failure. Running full capacity in two Regions is too expensive. Which DR strategy fits best?",
      options: [
        { id: "A", text: "Backup and restore from daily snapshots", rationale: "Restoring from backups takes hours and loses up to a day of data." },
        { id: "B", text: "Pilot light with only data replicated and no running application servers", rationale: "Starting and scaling the application tier from scratch may not reliably meet a 15-minute RTO." },
        { id: "C", text: "Multi-site active-active at full capacity", rationale: "This meets the targets but is ruled out by the cost requirement." },
        { id: "D", text: "Warm standby: continuous data replication and a scaled-down but running copy of the application that scales up on failover", rationale: "Correct. Warm standby meets short RTO and RPO targets at lower cost than active-active." },
      ],
      answer: "D",
      explanation:
        "The four classic DR strategies trade cost against RTO and RPO: backup and restore, pilot light, warm standby and multi-site active-active.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d4-rehost",
      domain: "d4",
      objective: "Design migration strategies by using AWS frameworks.",
      difficulty: "foundation",
      question:
        "A company must move 300 on-premises virtual machines to AWS within four months because its data center lease ends. It wants to change the applications as little as possible. Which approach fits best?",
      options: [
        { id: "A", text: "Refactor every application to serverless before migrating", rationale: "Refactoring 300 workloads would not fit a four-month deadline." },
        { id: "B", text: "Rehost the servers with AWS Application Migration Service", rationale: "Correct. Rehost (lift and shift) with continuous block-level replication moves servers quickly with minimal changes." },
        { id: "C", text: "Repurchase all applications as SaaS products", rationale: "Replacing every application is slow and depends on suitable SaaS products." },
        { id: "D", text: "Retire all applications", rationale: "Retiring applications that are still needed would stop the business." },
      ],
      answer: "B",
      explanation:
        "Rehosting first and optimizing later is a common pattern when time is the main constraint. Applications can be refactored once they run on AWS.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d4-backup-central",
      domain: "d4",
      objective: "Design solutions to meet business continuity and resiliency requirements.",
      difficulty: "intermediate",
      question:
        "A company wants consistent backup policies for Amazon EBS, Amazon RDS and Amazon DynamoDB across all accounts in its organization, with backup copies in another Region. What should it use?",
      options: [
        { id: "A", text: "AWS Backup with organization-level backup policies and cross-Region copy rules", rationale: "Correct. AWS Backup centralizes backup plans across services and accounts and can copy backups to other Regions." },
        { id: "B", text: "Custom scripts on EC2 instances in each account", rationale: "Scripts are hard to keep consistent and auditable across many accounts." },
        { id: "C", text: "Amazon S3 Lifecycle rules", rationale: "Lifecycle rules manage S3 object storage classes; they do not back up EBS, RDS or DynamoDB." },
        { id: "D", text: "Manual snapshots taken by each team", rationale: "Manual processes are error-prone and not centrally enforced." },
      ],
      answer: "A",
      explanation:
        "Organization-wide backup policies reduce gaps between teams. Vault locks can additionally protect backups from deletion.",
      reference: GUIDE,
    },

    /* ── Domain 5 (20%) ───────────────────────────────────────────────────── */
    {
      id: "sapc03-d5-stacksets",
      domain: "d5",
      objective: "Design infrastructure as code.",
      difficulty: "intermediate",
      question:
        "A platform team must deploy the same baseline resources, such as IAM roles and AWS Config rules, to every existing and future account in specific organizational units. Which approach requires the least ongoing effort?",
      options: [
        { id: "A", text: "Deploy a CloudFormation stack manually in each account", rationale: "Manual deployments do not scale and miss new accounts." },
        { id: "B", text: "Ask each account owner to create the resources", rationale: "This leads to inconsistent baselines." },
        { id: "C", text: "AWS CloudFormation StackSets with service-managed permissions and automatic deployment to the target organizational units", rationale: "Correct. StackSets deploy across accounts and Regions and automatically include new accounts added to the OUs." },
        { id: "D", text: "Copy a golden AMI to every account", rationale: "An AMI defines instance images, not account-level resources such as IAM roles or Config rules." },
      ],
      answer: "C",
      explanation:
        "StackSets integrated with AWS Organizations keep account baselines consistent. AWS Control Tower uses similar mechanisms for its guardrails.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d5-remediation",
      domain: "d5",
      objective: "Design operational automation and resilient systems.",
      difficulty: "intermediate",
      question:
        "Security wants any S3 bucket that becomes publicly accessible to be detected and fixed automatically within minutes, without manual work. Which solution fits best?",
      options: [
        { id: "A", text: "A monthly manual review of bucket policies", rationale: "A monthly review is far too slow and not automated." },
        { id: "B", text: "An AWS Config managed rule for public S3 buckets with automatic remediation through an AWS Systems Manager Automation runbook", rationale: "Correct. AWS Config detects the noncompliant bucket, and the remediation action corrects it automatically." },
        { id: "C", text: "Amazon S3 Storage Lens dashboards", rationale: "Storage Lens provides storage usage and activity insights; it does not remediate public access." },
        { id: "D", text: "Larger instance types for the web servers", rationale: "Instance size has nothing to do with bucket access settings." },
      ],
      answer: "B",
      explanation:
        "Preventive controls such as S3 Block Public Access at the account level are even better. Config with remediation adds a detective and corrective layer.",
      reference: GUIDE,
    },
    {
      id: "sapc03-d5-observability",
      domain: "d5",
      objective: "Design observability and monitoring solutions.",
      difficulty: "intermediate",
      question:
        "Users report slow checkouts in a microservices application that spans Amazon API Gateway, AWS Lambda and Amazon ECS. The team needs to see which service in the request path adds the latency. What should the solutions architect add?",
      options: [
        { id: "A", text: "More Amazon CloudWatch dashboards showing CPU usage per service", rationale: "CPU metrics per service do not show how a single request moves through the services." },
        { id: "B", text: "AWS Trusted Advisor checks", rationale: "Trusted Advisor gives best-practice recommendations, not request-level latency analysis." },
        { id: "C", text: "AWS CloudTrail data events", rationale: "CloudTrail records API activity for auditing, not application request latency." },
        { id: "D", text: "Distributed tracing with AWS X-Ray, instrumenting the services and viewing the trace map", rationale: "Correct. X-Ray traces requests end to end and shows the latency of each segment in the path." },
      ],
      answer: "D",
      explanation:
        "Metrics, logs and traces complement each other. Tracing answers where time is spent in a distributed request; CloudWatch alarms and logs answer what failed and when.",
      reference: GUIDE,
    },
  ],
};
