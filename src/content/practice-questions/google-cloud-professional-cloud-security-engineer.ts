import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Google Cloud Professional Cloud Security Engineer sample questions: ORIGINAL questions written by
 * CertRamp against the published exam guide. Not real exam content.
 */
const REF = {
  label: "Google Cloud: Professional Cloud Security Engineer exam guide",
  url: "https://services.google.com/fh/files/misc/professional_cloud_security_engineer_exam_guide_english.pdf",
};

export const gcpPcseQuestions: PracticeQuestionSet = {
  slug: "google-cloud-professional-cloud-security-engineer",
  intro:
    "12 original Google Cloud Professional Cloud Security Engineer practice questions across the five exam guide sections. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Google Cloud Security Engineer Practice Questions (2026)",
    description: "12 free, original Professional Cloud Security Engineer practice questions on IAM, VPC Service Controls, KMS, logging and compliance.",
  },
  questions: [
    {
      id: "pcse-01", domain: "d1", objective: "Managing IAM roles", difficulty: "foundation",
      question: "A developer must deploy to Cloud Run in one project only. Which approach follows least privilege?",
      options: [
        { id: "A", text: "Grant a predefined Cloud Run role on that project", rationale: "Correct. A predefined role scoped to the project." },
        { id: "B", text: "Grant Owner on the organisation", rationale: "Far too broad." },
        { id: "C", text: "Grant Editor on every project", rationale: "Too broad." },
        { id: "D", text: "Share another developer's account", rationale: "Never share identities." },
      ],
      answer: "A", explanation: "Grant the narrowest role at the lowest level that works.", reference: REF,
    },
    {
      id: "pcse-02", domain: "d1", objective: "Managing service accounts", difficulty: "intermediate",
      question: "An application on GKE needs to call Cloud Storage. How should it authenticate without long-lived keys?",
      options: [
        { id: "A", text: "Workload Identity Federation for GKE, mapping the Kubernetes service account to a Google service account or IAM principal", rationale: "Correct. No key files to leak or rotate." },
        { id: "B", text: "Download a service account key and store it in the container image", rationale: "Long-lived key in the image is a major risk." },
        { id: "C", text: "Use a personal user account's credentials", rationale: "Wrong identity type." },
        { id: "D", text: "Make the bucket public", rationale: "Insecure." },
      ],
      answer: "A", explanation: "Avoid service account keys where a keyless option exists.", reference: REF,
    },
    {
      id: "pcse-03", domain: "d1", objective: "Organisation policies", difficulty: "intermediate",
      question: "No project in the organisation may create service account keys. What enforces this centrally?",
      options: [
        { id: "A", text: "An organisation policy constraint that disables service account key creation", rationale: "Correct. Organisation policies apply guardrails across the hierarchy." },
        { id: "B", text: "An email to all project owners", rationale: "Not enforced." },
        { id: "C", text: "A firewall rule", rationale: "Controls network traffic." },
        { id: "D", text: "A Cloud Monitoring dashboard", rationale: "Shows data, does not prevent." },
      ],
      answer: "A", explanation: "Organisation policies set preventive controls.", reference: REF,
    },
    {
      id: "pcse-04", domain: "d2", objective: "Configuring boundary protection", difficulty: "advanced",
      question: "Data in BigQuery must not be copied to projects outside the company, even by users with valid credentials. What fits best?",
      options: [
        { id: "A", text: "A VPC Service Controls perimeter around the projects", rationale: "Correct. Perimeters reduce exfiltration from Google-managed services." },
        { id: "B", text: "A VPC firewall rule", rationale: "Does not control Google API data movement." },
        { id: "C", text: "A Cloud NAT gateway", rationale: "Outbound connectivity, not exfiltration control." },
        { id: "D", text: "A larger BigQuery reservation", rationale: "Capacity, not security." },
      ],
      answer: "A", explanation: "Firewalls and VPC Service Controls protect different layers.", reference: REF,
    },
    {
      id: "pcse-05", domain: "d2", objective: "Private access to Google APIs", difficulty: "intermediate",
      question: "VMs without external IP addresses must reach Cloud Storage. What should you enable?",
      options: [
        { id: "A", text: "Private Google Access on the subnet", rationale: "Correct. It lets internal-only VMs reach Google APIs." },
        { id: "B", text: "External IPs on all VMs", rationale: "Increases exposure." },
        { id: "C", text: "A public load balancer", rationale: "For inbound traffic." },
        { id: "D", text: "Cloud CDN", rationale: "Content caching." },
      ],
      answer: "A", explanation: "Keep workloads private while still using Google APIs.", reference: REF,
    },
    {
      id: "pcse-06", domain: "d3", objective: "Managing encryption keys", difficulty: "intermediate",
      question: "A regulator requires the company to control and rotate the keys that encrypt its data. What should be used?",
      options: [
        { id: "A", text: "Customer-managed encryption keys (CMEK) in Cloud KMS", rationale: "Correct. The customer controls key lifecycle and rotation." },
        { id: "B", text: "Default Google-managed encryption only", rationale: "Google controls the keys." },
        { id: "C", text: "No encryption", rationale: "Not acceptable." },
        { id: "D", text: "Base64 encoding", rationale: "Not encryption." },
      ],
      answer: "A", explanation: "Match the key option to who must control the keys.", reference: REF,
    },
    {
      id: "pcse-07", domain: "d3", objective: "Protecting sensitive data", difficulty: "intermediate",
      question: "A team must find and mask credit card numbers in data before analysts see it. Which service fits?",
      options: [
        { id: "A", text: "Sensitive Data Protection", rationale: "Correct. It discovers, classifies and de-identifies sensitive data." },
        { id: "B", text: "Cloud DNS", rationale: "DNS service." },
        { id: "C", text: "Cloud Scheduler", rationale: "Job scheduling." },
        { id: "D", text: "Artifact Registry", rationale: "Stores build artifacts." },
      ],
      answer: "A", explanation: "Formerly known as Cloud DLP.", reference: REF,
    },
    {
      id: "pcse-08", domain: "d3", objective: "Managing secrets", difficulty: "foundation",
      question: "Where should an application's database password be stored on Google Cloud?",
      options: [
        { id: "A", text: "Secret Manager, with access granted to the application's service account", rationale: "Correct. Central, access-controlled and audited." },
        { id: "B", text: "In the source code", rationale: "Leaks with the code." },
        { id: "C", text: "In an environment variable committed to the repository", rationale: "Still in source control." },
        { id: "D", text: "In a public bucket", rationale: "Insecure." },
      ],
      answer: "A", explanation: "Secrets need their own store with IAM and audit logs.", reference: REF,
    },
    {
      id: "pcse-09", domain: "d4", objective: "Logging and monitoring", difficulty: "intermediate",
      question: "Security wants a record of who read objects in a sensitive bucket. What must be enabled?",
      options: [
        { id: "A", text: "Data Access audit logs for Cloud Storage", rationale: "Correct. Admin Activity logs do not record data reads." },
        { id: "B", text: "VPC Flow Logs only", rationale: "Network flows, not object reads by identity." },
        { id: "C", text: "Uptime checks", rationale: "Availability monitoring." },
        { id: "D", text: "Billing export", rationale: "Cost data." },
      ],
      answer: "A", explanation: "Data Access logs are off by default for most services.", reference: REF,
    },
    {
      id: "pcse-10", domain: "d4", objective: "Detecting and responding to threats", difficulty: "intermediate",
      question: "Which service gives a central view of misconfigurations and threats across the organisation?",
      options: [
        { id: "A", text: "Security Command Center", rationale: "Correct. Central security findings and posture." },
        { id: "B", text: "Cloud Build", rationale: "CI/CD." },
        { id: "C", text: "Memorystore", rationale: "Managed cache." },
        { id: "D", text: "Cloud Tasks", rationale: "Task queues." },
      ],
      answer: "A", explanation: "Use findings to prioritise and automate response.", reference: REF,
    },
    {
      id: "pcse-11", domain: "d5", objective: "Data residency", difficulty: "advanced",
      question: "All resources must be created only in EU regions. What enforces this before resources exist?",
      options: [
        { id: "A", text: "An organisation policy restricting resource locations to EU regions", rationale: "Correct. Preventive control on where resources can be created." },
        { id: "B", text: "A monthly report of resource locations", rationale: "Detects too late." },
        { id: "C", text: "A firewall rule", rationale: "Not about location." },
        { id: "D", text: "Labels on resources", rationale: "Metadata only." },
      ],
      answer: "A", explanation: "Preventive guardrails beat after-the-fact reports.", reference: REF,
    },
    {
      id: "pcse-12", domain: "d5", objective: "Supporting audits", difficulty: "intermediate",
      question: "Auditors need audit logs kept for 7 years in a way that cannot be altered. What fits best?",
      options: [
        { id: "A", text: "Route logs to a storage bucket with a locked retention policy", rationale: "Correct. A locked retention policy prevents deletion before the period ends." },
        { id: "B", text: "Keep logs in the default retention only", rationale: "Default retention is far shorter." },
        { id: "C", text: "Export logs to a spreadsheet", rationale: "Not tamper-resistant." },
        { id: "D", text: "Disable logging to reduce cost", rationale: "Breaks the requirement." },
      ],
      answer: "A", explanation: "Combine log sinks with bucket retention locks for long-term evidence.", reference: REF,
    },
  ],
};
