import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AWS Certified Developer - Associate (DVA-C03) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "AWS: DVA-C03 exam guide",
  url: "https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html",
};

export const awsDvaC03Questions: PracticeQuestionSet = {
  slug: "aws-dva-c03",
  intro:
    "12 original DVA-C03 practice questions across all four domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AWS DVA-C03 Practice Questions with Answers (2026)",
    description:
      "12 free, original AWS Developer Associate DVA-C03 practice questions on Lambda, DynamoDB, security, CI/CD and troubleshooting, each fully explained.",
  },
  questions: [
    {
      id: "dvac03-01",
      domain: "d1",
      objective: "Develop code for AWS Lambda.",
      difficulty: "intermediate",
      question:
        "A Lambda function opens a new database connection on every invocation, causing high latency. What is the best improvement?",
      options: [
        {
          id: "A",
          text: "Store the connection in an environment variable",
          rationale:
            "Environment variables hold strings, not live connections.",
        },
        {
          id: "B",
          text: "Increase the function timeout to 15 minutes",
          rationale: "A longer timeout does not reduce connection overhead.",
        },
        {
          id: "C",
          text: "Create a new function version for every request",
          rationale: "Versions do not affect connection reuse.",
        },
        {
          id: "D",
          text: "Initialize the connection outside the handler so it can be reused across invocations in the same execution environment",
          rationale:
            "Correct. Code outside the handler runs once per execution environment and can be reused.",
        },
      ],
      answer: "D",
      explanation:
        "For relational databases, RDS Proxy can also pool connections.",
      reference: REF,
    },
    {
      id: "dvac03-02",
      domain: "d1",
      objective: "Use data stores during application development.",
      difficulty: "intermediate",
      question:
        "A DynamoDB table stores orders with partition key customerId. The application must also query orders by status efficiently. What should the developer add?",
      options: [
        {
          id: "A",
          text: "A Scan with a filter expression for every query",
          rationale: "Scans read the whole table and are inefficient.",
        },
        {
          id: "B",
          text: "A global secondary index with status as the partition key",
          rationale:
            "Correct. A GSI enables efficient queries on a different key.",
        },
        {
          id: "C",
          text: "A second table with identical data written manually",
          rationale: "This adds complexity; a GSI is built for this.",
        },
        {
          id: "D",
          text: "A larger read capacity only",
          rationale: "More capacity does not change access patterns.",
        },
      ],
      answer: "B",
      explanation:
        "Consider key design carefully; low-cardinality keys can create hot partitions.",
      reference: REF,
    },
    {
      id: "dvac03-03",
      domain: "d1",
      objective: "Develop code for applications that are hosted on AWS.",
      difficulty: "intermediate",
      question:
        "An application sends orders to a downstream service that sometimes becomes unavailable for minutes. Orders must not be lost. What should the developer use?",
      options: [
        {
          id: "A",
          text: "Synchronous HTTP calls with no retries",
          rationale: "Orders would be lost during outages.",
        },
        {
          id: "B",
          text: "Writing orders to local disk on the web server",
          rationale: "Local disk is not durable across instances.",
        },
        {
          id: "C",
          text: "An Amazon SQS queue between the application and the downstream service",
          rationale:
            "Correct. SQS decouples components and buffers messages durably.",
        },
        {
          id: "D",
          text: "Amazon CloudFront",
          rationale: "CloudFront is a CDN, not a message queue.",
        },
      ],
      answer: "C",
      explanation:
        "A dead-letter queue can capture messages that repeatedly fail processing.",
      reference: REF,
    },
    {
      id: "dvac03-04",
      domain: "d1",
      objective: "Develop code for AWS Lambda.",
      difficulty: "intermediate",
      question:
        "A Lambda function processes messages from an SQS queue. Some messages fail repeatedly and block progress. What should the developer configure?",
      options: [
        {
          id: "A",
          text: "A shorter function name",
          rationale: "Names do not affect processing.",
        },
        {
          id: "B",
          text: "Disable retries in SQS entirely",
          rationale: "Messages would be lost.",
        },
        {
          id: "C",
          text: "Increase memory to the maximum",
          rationale: "Memory does not fix bad messages.",
        },
        {
          id: "D",
          text: "A dead-letter queue with a maximum receive count",
          rationale:
            "Correct. Failing messages move to a DLQ after the configured attempts.",
        },
      ],
      answer: "D",
      explanation:
        "Partial batch responses can also prevent successful messages from being retried.",
      reference: REF,
    },
    {
      id: "dvac03-05",
      domain: "d2",
      objective:
        "Implement authentication and authorization mechanisms for applications and AWS services.",
      difficulty: "foundation",
      question:
        "An application on EC2 needs to read objects from an S3 bucket. What is the most secure way to grant access?",
      options: [
        {
          id: "A",
          text: "Attach an IAM role with the required S3 permissions to the instance",
          rationale:
            "Correct. Instance roles provide temporary credentials automatically.",
        },
        {
          id: "B",
          text: "Store an access key in the application code",
          rationale: "Hard-coded keys can leak.",
        },
        {
          id: "C",
          text: "Make the bucket public",
          rationale: "This exposes data to everyone.",
        },
        {
          id: "D",
          text: "Use the root user's access keys",
          rationale: "Root keys should never be used by applications.",
        },
      ],
      answer: "A",
      explanation: "Grant only the permissions the application needs.",
      reference: REF,
    },
    {
      id: "dvac03-06",
      domain: "d2",
      objective:
        "Implement encryption and manage sensitive data by using AWS services.",
      difficulty: "intermediate",
      question:
        "A developer needs to store a database password, rotate it automatically and retrieve it at runtime. Which service fits best?",
      options: [
        {
          id: "A",
          text: "Amazon S3 with a text file",
          rationale: "S3 has no built-in rotation for secrets.",
        },
        {
          id: "B",
          text: "AWS Secrets Manager",
          rationale:
            "Correct. Secrets Manager stores secrets and supports automatic rotation.",
        },
        {
          id: "C",
          text: "Amazon CloudWatch Logs",
          rationale: "Logs should never contain passwords.",
        },
        {
          id: "D",
          text: "AWS CodeCommit",
          rationale: "Source repositories should not store secrets.",
        },
      ],
      answer: "B",
      explanation:
        "Parameter Store SecureString is an alternative without built-in rotation for most secrets.",
      reference: REF,
    },
    {
      id: "dvac03-07",
      domain: "d2",
      objective:
        "Implement authentication and authorization mechanisms for applications and AWS services.",
      difficulty: "intermediate",
      question:
        "A mobile app needs user sign-up and sign-in, and users should get temporary AWS credentials to upload files to S3. What should be used?",
      options: [
        {
          id: "A",
          text: "IAM users for every app user",
          rationale:
            "IAM users do not scale for app users and create long-term credentials.",
        },
        {
          id: "B",
          text: "API keys embedded in the app",
          rationale: "Embedded keys can be extracted.",
        },
        {
          id: "C",
          text: "Amazon Cognito user pools and identity pools",
          rationale:
            "Correct. User pools handle sign-in; identity pools issue temporary AWS credentials.",
        },
        {
          id: "D",
          text: "AWS Organizations",
          rationale: "Organizations manages accounts, not app users.",
        },
      ],
      answer: "C",
      explanation:
        "Scope identity pool roles to each user's own S3 prefix where possible.",
      reference: REF,
    },
    {
      id: "dvac03-08",
      domain: "d3",
      objective:
        "Deploy code by using AWS continuous integration and continuous delivery (CI/CD) services.",
      difficulty: "intermediate",
      question:
        "A team wants new Lambda versions to receive 10% of traffic for 10 minutes before full rollout, with automatic rollback on errors. What should it use?",
      options: [
        {
          id: "A",
          text: "Manual updates of the $LATEST version",
          rationale: "This gives no gradual rollout or rollback.",
        },
        {
          id: "B",
          text: "Amazon S3 versioning",
          rationale: "S3 versioning does not shift Lambda traffic.",
        },
        {
          id: "C",
          text: "Delete the old function first",
          rationale: "This causes downtime.",
        },
        {
          id: "D",
          text: "AWS CodeDeploy with a canary deployment configuration and CloudWatch alarms on a Lambda alias",
          rationale:
            "Correct. CodeDeploy shifts alias traffic gradually and rolls back on alarms.",
        },
      ],
      answer: "D",
      explanation: "AWS SAM can configure this with DeploymentPreference.",
      reference: REF,
    },
    {
      id: "dvac03-09",
      domain: "d3",
      objective: "Prepare application artifacts to be deployed to AWS.",
      difficulty: "foundation",
      question:
        "Which tool lets developers define serverless applications with simplified templates and test Lambda functions locally?",
      options: [
        {
          id: "A",
          text: "AWS SAM",
          rationale:
            "Correct. SAM extends CloudFormation and provides a CLI for local testing.",
        },
        {
          id: "B",
          text: "Amazon Inspector",
          rationale: "Inspector scans for vulnerabilities.",
        },
        {
          id: "C",
          text: "AWS Trusted Advisor",
          rationale: "Trusted Advisor gives best-practice checks.",
        },
        {
          id: "D",
          text: "Amazon Macie",
          rationale: "Macie discovers sensitive data in S3.",
        },
      ],
      answer: "A",
      explanation:
        "sam build, sam local invoke and sam deploy are common commands.",
      reference: REF,
    },
    {
      id: "dvac03-10",
      domain: "d3",
      objective:
        "Implement and automate application testing in AWS environments.",
      difficulty: "intermediate",
      question:
        "Where should automated unit tests run so that failing code never reaches production?",
      options: [
        {
          id: "A",
          text: "Only in production after deployment",
          rationale: "Bugs would already affect users.",
        },
        {
          id: "B",
          text: "In a build stage of the CI/CD pipeline before deployment",
          rationale: "Correct. Failing tests stop the pipeline early.",
        },
        {
          id: "C",
          text: "Only on the developer's laptop, optionally",
          rationale: "Optional local tests are unreliable.",
        },
        {
          id: "D",
          text: "In CloudFront edge locations",
          rationale: "Edge locations do not run build tests.",
        },
      ],
      answer: "B",
      explanation: "CodeBuild can run tests and report results.",
      reference: REF,
    },
    {
      id: "dvac03-11",
      domain: "d4",
      objective: "Troubleshooting and Optimization",
      difficulty: "intermediate",
      question:
        "Users report slow responses from an API made of API Gateway, several Lambda functions and DynamoDB. How can the developer find which component causes the delay?",
      options: [
        {
          id: "A",
          text: "Enable AWS X-Ray tracing and analyze the service map and traces",
          rationale:
            "Correct. X-Ray shows latency per component across a request.",
        },
        {
          id: "B",
          text: "Increase every timeout",
          rationale: "This hides the problem.",
        },
        {
          id: "C",
          text: "Delete and recreate the API",
          rationale: "This does not diagnose the cause.",
        },
        {
          id: "D",
          text: "Read the AWS bill",
          rationale: "Billing data does not show request latency.",
        },
      ],
      answer: "A",
      explanation: "CloudWatch Logs and metrics complement tracing.",
      reference: REF,
    },
    {
      id: "dvac03-12",
      domain: "d4",
      objective: "Troubleshooting and Optimization",
      difficulty: "intermediate",
      question:
        "DynamoDB requests are throttled during short traffic peaks on a table with provisioned capacity. The application uses an AWS SDK. What should the developer do first?",
      options: [
        {
          id: "A",
          text: "Remove all retries",
          rationale: "Retries help absorb short throttling.",
        },
        {
          id: "B",
          text: "Switch to a relational database",
          rationale: "This is a disproportionate change.",
        },
        {
          id: "C",
          text: "Ensure retries with exponential backoff, and consider on-demand capacity or auto scaling",
          rationale:
            "Correct. Backoff smooths peaks; capacity settings address sustained demand.",
        },
        {
          id: "D",
          text: "Make the table public",
          rationale: "Public access is unrelated and unsafe.",
        },
      ],
      answer: "C",
      explanation:
        "Also check for hot partitions caused by uneven key distribution.",
      reference: REF,
    },
  ],
};
