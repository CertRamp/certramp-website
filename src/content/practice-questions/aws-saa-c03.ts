import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS SAA-C03 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: SAA-C03 Exam Guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html",
};

export const awsSaaC03Questions: PracticeQuestionSet = {
  slug: "aws-saa-c03",
  intro:
    "12 original SAA-C03 practice questions across the four domains of the AWS exam guide, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "SAA-C03 Practice Questions with Answers (AWS SA Associate, 2026)",
    description:
      "12 free, original SAA-C03 practice questions on secure, resilient, high-performing and cost-optimized AWS architectures, each fully explained.",
  },
  questions: [
    {
      id: "saac03-01",
      domain: "d1",
      objective: "Design secure access to AWS resources",
      difficulty: "foundation",
      question:
        "An application on Amazon EC2 needs to read objects from an S3 bucket. What is the most secure way to give it access?",
      options: [
        {
          id: "A",
          text: "Store an IAM user's access keys in the application code",
          rationale: "Long-term keys in code can leak and are hard to rotate.",
        },
        {
          id: "B",
          text: "Attach an IAM role with a least-privilege policy to the EC2 instance",
          rationale:
            "Correct. The instance profile provides temporary credentials automatically.",
        },
        {
          id: "C",
          text: "Make the bucket public",
          rationale: "Public access exposes the data to everyone.",
        },
        {
          id: "D",
          text: "Use the root user's credentials",
          rationale: "The root user should never be used for applications.",
        },
      ],
      answer: "B",
      explanation:
        "IAM roles give AWS services temporary, automatically rotated credentials.",
      reference: REF,
    },
    {
      id: "saac03-02",
      domain: "d1",
      objective: "Design secure workloads and applications",
      difficulty: "intermediate",
      question:
        "A web application in private subnets must download software updates from the internet, but must not be reachable from the internet. What should be used?",
      options: [
        {
          id: "A",
          text: "An internet gateway route in the private subnets",
          rationale: "This would make the subnets public.",
        },
        {
          id: "B",
          text: "Elastic IP addresses on every instance",
          rationale: "Public IPs would make the instances reachable.",
        },
        {
          id: "C",
          text: "A VPC peering connection to another VPC",
          rationale:
            "Peering connects VPCs; it does not provide internet access.",
        },
        {
          id: "D",
          text: "A NAT gateway in a public subnet with a route from the private subnets",
          rationale:
            "Correct. A NAT gateway allows outbound connections while blocking inbound connections from the internet.",
        },
      ],
      answer: "D",
      explanation:
        "Deploy one NAT gateway per Availability Zone for high availability.",
      reference: REF,
    },
    {
      id: "saac03-03",
      domain: "d1",
      objective: "Determine appropriate data security controls",
      difficulty: "foundation",
      question:
        "A company must encrypt data at rest in Amazon S3 and control and audit the use of the encryption keys. Which option fits best?",
      options: [
        {
          id: "A",
          text: "Server-side encryption with AWS KMS keys (SSE-KMS)",
          rationale:
            "Correct. KMS keys allow key policies and CloudTrail auditing of key use.",
        },
        {
          id: "B",
          text: "No encryption, but a strong bucket policy",
          rationale: "Access policies do not encrypt data.",
        },
        {
          id: "C",
          text: "Client-side compression",
          rationale: "Compression is not encryption.",
        },
        {
          id: "D",
          text: "Enabling S3 Transfer Acceleration",
          rationale: "Transfer Acceleration speeds up transfers.",
        },
      ],
      answer: "A",
      explanation:
        "SSE-S3 is simpler but gives less control over keys than SSE-KMS.",
      reference: REF,
    },
    {
      id: "saac03-04",
      domain: "d1",
      objective: "Design secure workloads and applications",
      difficulty: "intermediate",
      question:
        "A public web application is receiving SQL injection attempts. Which service can block them at the edge with minimal changes to the application?",
      options: [
        {
          id: "A",
          text: "Amazon Inspector",
          rationale:
            "Inspector scans for vulnerabilities; it does not block requests.",
        },
        {
          id: "B",
          text: "AWS WAF attached to the Application Load Balancer or CloudFront distribution",
          rationale:
            "Correct. AWS WAF managed rules can block common attacks such as SQL injection.",
        },
        {
          id: "C",
          text: "Amazon Macie",
          rationale: "Macie discovers sensitive data in S3.",
        },
        {
          id: "D",
          text: "AWS Backup",
          rationale: "Backup protects data, it does not filter requests.",
        },
      ],
      answer: "B",
      explanation:
        "AWS Shield adds DDoS protection; AWS WAF handles application-layer filtering.",
      reference: REF,
    },
    {
      id: "saac03-05",
      domain: "d2",
      objective: "Design scalable and loosely coupled architectures",
      difficulty: "intermediate",
      question:
        "Orders are submitted faster than the processing service can handle during peaks, and orders are lost. Which change decouples the components?",
      options: [
        {
          id: "A",
          text: "Increase the timeout of the API",
          rationale: "A longer timeout does not buffer peaks.",
        },
        {
          id: "B",
          text: "Process orders synchronously on a larger instance",
          rationale:
            "A larger instance can still be overwhelmed and remains tightly coupled.",
        },
        {
          id: "C",
          text: "Put orders into an Amazon SQS queue and have the processing service consume from it",
          rationale:
            "Correct. The queue buffers requests and lets the consumer process at its own pace.",
        },
        {
          id: "D",
          text: "Store orders in instance memory",
          rationale: "Memory is lost if the instance fails.",
        },
      ],
      answer: "C",
      explanation:
        "Queues absorb bursts; consumers can scale based on queue depth.",
      reference: REF,
    },
    {
      id: "saac03-06",
      domain: "d2",
      objective: "Design highly available and/or fault-tolerant architectures",
      difficulty: "foundation",
      question:
        "A relational database must survive the failure of an Availability Zone with automatic failover. What should be configured?",
      options: [
        {
          id: "A",
          text: "An Amazon RDS read replica in the same Availability Zone",
          rationale:
            "A replica in the same AZ fails with it and does not provide automatic failover.",
        },
        {
          id: "B",
          text: "A single larger RDS instance",
          rationale: "Size does not protect against AZ failure.",
        },
        {
          id: "C",
          text: "Daily snapshots only",
          rationale: "Restoring snapshots takes time and loses recent data.",
        },
        {
          id: "D",
          text: "An Amazon RDS Multi-AZ deployment",
          rationale:
            "Correct. Multi-AZ keeps a standby in another AZ and fails over automatically.",
        },
      ],
      answer: "D",
      explanation:
        "Read replicas are mainly for read scaling; Multi-AZ is for availability.",
      reference: REF,
    },
    {
      id: "saac03-07",
      domain: "d2",
      objective: "Design highly available and/or fault-tolerant architectures",
      difficulty: "intermediate",
      question:
        "A web tier runs on EC2 instances in one Availability Zone. How can it be made highly available?",
      options: [
        {
          id: "A",
          text: "Use an Auto Scaling group across multiple Availability Zones behind an Application Load Balancer",
          rationale:
            "Correct. Spreading instances across AZs and balancing traffic survives an AZ failure.",
        },
        {
          id: "B",
          text: "Use larger instances in the same AZ",
          rationale: "This keeps a single point of failure.",
        },
        {
          id: "C",
          text: "Take an AMI once a week",
          rationale: "AMIs help recovery but do not provide availability.",
        },
        {
          id: "D",
          text: "Move the instances to a dedicated host",
          rationale: "Dedicated hosts do not add AZ redundancy.",
        },
      ],
      answer: "A",
      explanation:
        "Health checks let the load balancer and Auto Scaling replace unhealthy instances automatically.",
      reference: REF,
    },
    {
      id: "saac03-08",
      domain: "d3",
      objective: "Determine high-performing and/or scalable storage solutions",
      difficulty: "intermediate",
      question:
        "Several Linux EC2 instances in different Availability Zones need to read and write the same files concurrently. Which storage fits?",
      options: [
        {
          id: "A",
          text: "Amazon EBS gp3 volumes",
          rationale: "EBS volumes are attached to instances in a single AZ.",
        },
        {
          id: "B",
          text: "Amazon EFS",
          rationale:
            "Correct. EFS is a shared, elastic file system accessible from multiple AZs.",
        },
        {
          id: "C",
          text: "Instance store",
          rationale: "Instance store is temporary and local to one instance.",
        },
        {
          id: "D",
          text: "Amazon S3 Glacier Flexible Retrieval",
          rationale: "Glacier is for archival, not shared file access.",
        },
      ],
      answer: "B",
      explanation:
        "For Windows workloads, Amazon FSx for Windows File Server provides shared SMB storage.",
      reference: REF,
    },
    {
      id: "saac03-09",
      domain: "d3",
      objective: "Determine high-performing database solutions",
      difficulty: "intermediate",
      question:
        "A read-heavy application suffers from slow repeated queries for the same product data. What improves performance with the least change to the database?",
      options: [
        {
          id: "A",
          text: "Add an Amazon ElastiCache layer to cache frequent query results",
          rationale:
            "Correct. Caching serves repeated reads from memory and reduces database load.",
        },
        {
          id: "B",
          text: "Change the database engine",
          rationale:
            "Migration is a large change and may not fix repeated reads.",
        },
        {
          id: "C",
          text: "Increase the backup retention",
          rationale: "Backups do not affect read performance.",
        },
        {
          id: "D",
          text: "Disable indexes",
          rationale: "Removing indexes makes queries slower.",
        },
      ],
      answer: "A",
      explanation:
        "Read replicas are another option for scaling reads, especially when caching is not suitable.",
      reference: REF,
    },
    {
      id: "saac03-10",
      domain: "d3",
      objective:
        "Determine high-performing and/or scalable network architectures",
      difficulty: "foundation",
      question:
        "Users around the world download static images from an S3 bucket in one Region and report slow load times. What should be used?",
      options: [
        {
          id: "A",
          text: "A larger S3 storage class",
          rationale:
            "Storage classes affect cost and availability, not global latency.",
        },
        {
          id: "B",
          text: "More EC2 instances",
          rationale: "The images are served from S3, not EC2.",
        },
        {
          id: "C",
          text: "Amazon CloudFront in front of the S3 bucket",
          rationale:
            "Correct. CloudFront caches content at edge locations close to users.",
        },
        {
          id: "D",
          text: "An AWS Direct Connect connection",
          rationale:
            "Direct Connect links on-premises networks to AWS, not global users.",
        },
      ],
      answer: "C",
      explanation:
        "Use origin access control so users reach the content only through CloudFront.",
      reference: REF,
    },
    {
      id: "saac03-11",
      domain: "d4",
      objective: "Design cost-optimized storage solutions",
      difficulty: "foundation",
      question:
        "Log files are read frequently for 30 days and then rarely, but must be kept for five years. What is the most cost-effective approach?",
      options: [
        {
          id: "A",
          text: "Keep everything in S3 Standard",
          rationale:
            "Standard is the most expensive class for rarely accessed data.",
        },
        {
          id: "B",
          text: "Store the logs on EBS volumes",
          rationale:
            "EBS is more expensive and not suited to long-term archives.",
        },
        {
          id: "C",
          text: "Delete logs after 30 days",
          rationale: "This violates the five-year retention requirement.",
        },
        {
          id: "D",
          text: "Use an S3 Lifecycle rule to move objects to a colder storage class after 30 days and expire them after five years",
          rationale:
            "Correct. Lifecycle rules automate transitions and expiration.",
        },
      ],
      answer: "D",
      explanation:
        "Choose the archive class based on how quickly data must be retrieved.",
      reference: REF,
    },
    {
      id: "saac03-12",
      domain: "d4",
      objective: "Design cost-optimized compute solutions",
      difficulty: "intermediate",
      question:
        "A nightly batch job can be interrupted and restarted without problems. Which EC2 purchase option minimizes cost?",
      options: [
        {
          id: "A",
          text: "On-Demand Instances",
          rationale: "On-Demand works but is more expensive.",
        },
        {
          id: "B",
          text: "Dedicated Hosts",
          rationale:
            "Dedicated Hosts are the most expensive option and not needed here.",
        },
        {
          id: "C",
          text: "Spot Instances",
          rationale:
            "Correct. Spot offers large discounts for interruption-tolerant workloads.",
        },
        {
          id: "D",
          text: "Reserved Instances for three years",
          rationale: "Reservations suit steady 24/7 usage, not a nightly job.",
        },
      ],
      answer: "C",
      explanation:
        "Combine Spot with checkpointing so interrupted work can resume.",
      reference: REF,
    },
  ],
};
