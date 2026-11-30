import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS Certified Security - Specialty (SCS-C03) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: SCS-C03 exam guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html",
};

export const awsScsC03Questions: PracticeQuestionSet = {
  slug: "aws-scs-c03",
  intro:
    "12 original SCS-C03 practice questions, two from each domain. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AWS SCS-C03 Practice Questions with Answers (2026)",
    description:
      "12 free, original AWS Security Specialty SCS-C03 practice questions on detection, incident response, infrastructure, IAM, data protection and governance.",
  },
  questions: [
    {
      id: "scsc03-01",
      domain: "d1",
      objective:
        "Design and implement monitoring and alerting solutions for an AWS account or organization",
      difficulty: "intermediate",
      question:
        "A company wants a central view of security findings from GuardDuty, Inspector and Macie across all accounts, checked against best-practice standards. What should it use?",
      options: [
        {
          id: "A",
          text: "AWS Security Hub with a delegated administrator account",
          rationale:
            "Correct. Security Hub aggregates findings and runs standards checks.",
        },
        {
          id: "B",
          text: "Amazon CloudFront",
          rationale: "CloudFront delivers content.",
        },
        {
          id: "C",
          text: "AWS Cost Explorer",
          rationale: "Cost Explorer shows costs.",
        },
        { id: "D", text: "Amazon SQS", rationale: "SQS is a message queue." },
      ],
      answer: "A",
      explanation: "Cross-Region aggregation can centralize findings further.",
      reference: REF,
    },
    {
      id: "scsc03-02",
      domain: "d1",
      objective: "Design and implement logging solutions",
      difficulty: "intermediate",
      question:
        "CloudTrail log files must be protected so that tampering can be detected. What should be enabled?",
      options: [
        {
          id: "A",
          text: "S3 Transfer Acceleration",
          rationale: "This speeds up uploads.",
        },
        {
          id: "B",
          text: "Route 53 query logging",
          rationale: "This logs DNS queries.",
        },
        {
          id: "C",
          text: "CloudWatch detailed monitoring",
          rationale: "This is for metrics.",
        },
        {
          id: "D",
          text: "CloudTrail log file integrity validation",
          rationale:
            "Correct. Digest files let you verify logs were not changed.",
        },
      ],
      answer: "D",
      explanation: "Store logs in a separate, locked-down logging account.",
      reference: REF,
    },
    {
      id: "scsc03-03",
      domain: "d2",
      objective: "Respond to security events",
      difficulty: "intermediate",
      question:
        "An IAM access key has been exposed publicly. What should be done first?",
      options: [
        {
          id: "A",
          text: "Delete the CloudTrail logs",
          rationale: "Logs are needed for investigation.",
        },
        {
          id: "B",
          text: "Wait to see if it is used",
          rationale: "Waiting increases damage.",
        },
        {
          id: "C",
          text: "Deactivate or delete the exposed key and rotate credentials",
          rationale:
            "Correct. Stop further misuse first, then investigate activity.",
        },
        {
          id: "D",
          text: "Make the S3 buckets public",
          rationale: "This increases exposure.",
        },
      ],
      answer: "C",
      explanation: "Review CloudTrail for actions taken with the key.",
      reference: REF,
    },
    {
      id: "scsc03-04",
      domain: "d2",
      objective: "Design and test an incident response plan",
      difficulty: "intermediate",
      question:
        "Before terminating a compromised EC2 instance, what should the team do to support forensics?",
      options: [
        {
          id: "A",
          text: "Nothing, terminate it immediately",
          rationale: "Evidence would be lost.",
        },
        {
          id: "B",
          text: "Change the instance type",
          rationale: "This does not preserve evidence.",
        },
        {
          id: "C",
          text: "Disable CloudTrail",
          rationale: "This removes audit data.",
        },
        {
          id: "D",
          text: "Isolate the instance and capture EBS snapshots and memory if possible",
          rationale: "Correct. Preserve evidence while containing the threat.",
        },
      ],
      answer: "D",
      explanation: "Tag the instance and restrict access to the evidence.",
      reference: REF,
    },
    {
      id: "scsc03-05",
      domain: "d3",
      objective:
        "Design, implement, and troubleshoot security controls for network edge services",
      difficulty: "intermediate",
      question:
        "A public web application must be protected against SQL injection and common web exploits. What should be deployed?",
      options: [
        {
          id: "A",
          text: "AWS WAF with managed rule groups on the ALB or CloudFront",
          rationale: "Correct. WAF filters malicious HTTP requests.",
        },
        {
          id: "B",
          text: "AWS Backup",
          rationale: "Backup does not block attacks.",
        },
        {
          id: "C",
          text: "Amazon Inspector only",
          rationale:
            "Inspector finds vulnerabilities but does not filter traffic.",
        },
        {
          id: "D",
          text: "A larger instance",
          rationale: "Size does not block attacks.",
        },
      ],
      answer: "A",
      explanation: "Shield Advanced adds enhanced DDoS protection.",
      reference: REF,
    },
    {
      id: "scsc03-06",
      domain: "d3",
      objective:
        "Design, implement, and troubleshoot security controls for compute workloads",
      difficulty: "intermediate",
      question:
        "Administrators need shell access to EC2 instances without opening inbound SSH ports or managing keys. What fits best?",
      options: [
        {
          id: "A",
          text: "Open port 22 to 0.0.0.0/0",
          rationale: "This exposes instances.",
        },
        {
          id: "B",
          text: "AWS Systems Manager Session Manager",
          rationale:
            "Correct. Session Manager provides audited access without inbound ports.",
        },
        {
          id: "C",
          text: "Share a key pair among admins",
          rationale: "This weakens accountability.",
        },
        {
          id: "D",
          text: "Disable security groups",
          rationale: "This is unsafe.",
        },
      ],
      answer: "B",
      explanation: "Session activity can be logged to CloudWatch Logs or S3.",
      reference: REF,
    },
    {
      id: "scsc03-07",
      domain: "d4",
      objective: "Identity and Access Management",
      difficulty: "intermediate",
      question:
        "An IAM policy allows s3:* on a bucket, but an SCP for the account denies s3:DeleteObject. Can users delete objects?",
      options: [
        {
          id: "A",
          text: "Yes, because the IAM policy allows it",
          rationale: "An explicit deny in an SCP applies.",
        },
        {
          id: "B",
          text: "Yes, if they use the console",
          rationale: "The interface does not matter.",
        },
        {
          id: "C",
          text: "No, because the explicit deny in the SCP overrides the allow",
          rationale: "Correct. Explicit deny always wins.",
        },
        {
          id: "D",
          text: "Only the root user of a member account can bypass the SCP",
          rationale: "SCPs also apply to the root user of member accounts.",
        },
      ],
      answer: "C",
      explanation: "SCPs set maximum permissions; they never grant access.",
      reference: REF,
    },
    {
      id: "scsc03-08",
      domain: "d4",
      objective: "Identity and Access Management",
      difficulty: "intermediate",
      question:
        "A company wants developers to create IAM roles for their applications but never grant more permissions than a defined maximum. What should be used?",
      options: [
        {
          id: "A",
          text: "Give developers AdministratorAccess",
          rationale: "This gives unlimited permissions.",
        },
        {
          id: "B",
          text: "Share the root user",
          rationale: "Never share root.",
        },
        {
          id: "C",
          text: "Disable IAM",
          rationale: "This is impossible and unsafe.",
        },
        {
          id: "D",
          text: "Permissions boundaries that developers must attach to roles they create",
          rationale: "Correct. Boundaries cap the effective permissions.",
        },
      ],
      answer: "D",
      explanation:
        "Enforce with a condition requiring the boundary on iam:CreateRole.",
      reference: REF,
    },
    {
      id: "scsc03-09",
      domain: "d5",
      objective: "Data Protection",
      difficulty: "intermediate",
      question:
        "Data in S3 must be encrypted with a key whose use is logged and controlled by the company, with the ability to disable the key. What fits best?",
      options: [
        {
          id: "A",
          text: "SSE-KMS with a customer managed key",
          rationale:
            "Correct. Customer managed keys give control and CloudTrail logging of key use.",
        },
        {
          id: "B",
          text: "No encryption",
          rationale: "This fails the requirement.",
        },
        {
          id: "C",
          text: "Client-side encoding with Base64",
          rationale: "Encoding is not encryption.",
        },
        {
          id: "D",
          text: "SSE-S3 only",
          rationale: "SSE-S3 keys are not managed by the customer.",
        },
      ],
      answer: "A",
      explanation: "S3 Bucket Keys can reduce KMS request costs.",
      reference: REF,
    },
    {
      id: "scsc03-10",
      domain: "d5",
      objective: "Data Protection",
      difficulty: "foundation",
      question:
        "Which service discovers sensitive data such as personal information in S3 buckets?",
      options: [
        {
          id: "A",
          text: "AWS Shield",
          rationale: "Shield protects against DDoS.",
        },
        {
          id: "B",
          text: "Amazon Macie",
          rationale:
            "Correct. Macie uses discovery to find sensitive data in S3.",
        },
        { id: "C", text: "Amazon Route 53", rationale: "Route 53 is DNS." },
        { id: "D", text: "AWS Batch", rationale: "Batch runs compute jobs." },
      ],
      answer: "B",
      explanation: "Findings can be sent to Security Hub and EventBridge.",
      reference: REF,
    },
    {
      id: "scsc03-11",
      domain: "d6",
      objective: "Security Foundations and Governance",
      difficulty: "intermediate",
      question:
        "A company wants to set up a secure multi-account environment with guardrails and account vending quickly. What should it use?",
      options: [
        {
          id: "A",
          text: "A single account for everything",
          rationale: "This limits isolation.",
        },
        {
          id: "B",
          text: "AWS Control Tower",
          rationale:
            "Correct. Control Tower sets up a landing zone with guardrails.",
        },
        {
          id: "C",
          text: "Amazon Lightsail",
          rationale: "Lightsail is for simple workloads.",
        },
        {
          id: "D",
          text: "AWS Snowball",
          rationale: "Snowball moves data offline.",
        },
      ],
      answer: "B",
      explanation:
        "Control Tower builds on Organizations and IAM Identity Center.",
      reference: REF,
    },
    {
      id: "scsc03-12",
      domain: "d6",
      objective: "Security Foundations and Governance",
      difficulty: "intermediate",
      question:
        "Resources must be continuously evaluated against required configurations, such as encrypted EBS volumes, with automatic remediation. What should be used?",
      options: [
        {
          id: "A",
          text: "Manual quarterly reviews",
          rationale: "These are slow.",
        },
        {
          id: "B",
          text: "CloudFront signed URLs",
          rationale: "These control content access.",
        },
        {
          id: "C",
          text: "AWS Config rules with automatic remediation using Systems Manager Automation",
          rationale:
            "Correct. Config evaluates and can remediate noncompliant resources.",
        },
        {
          id: "D",
          text: "Amazon Polly",
          rationale: "Polly converts text to speech.",
        },
      ],
      answer: "C",
      explanation: "Conformance packs group rules for frameworks.",
      reference: REF,
    },
  ],
};
