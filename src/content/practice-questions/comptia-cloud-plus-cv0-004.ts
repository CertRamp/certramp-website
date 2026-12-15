import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CompTIA Cloud+ CV0-004 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam objectives. Not real exam content.
 */
const REF = { label: "CompTIA: Cloud+ certification", url: "https://www.comptia.org/en-us/certifications/cloud/" };

export const cloudPlusCv0004Questions: PracticeQuestionSet = {
  slug: "comptia-cloud-plus-cv0-004",
  intro:
    "12 original CompTIA Cloud+ (CV0-004) practice questions across all six domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "CompTIA Cloud+ CV0-004 Practice Questions (2026)",
    description: "12 free, original CompTIA Cloud+ CV0-004 practice questions on architecture, deployment, operations, security, DevOps and troubleshooting.",
  },
  questions: [
    {
      id: "cv4-01", domain: "d1", objective: "1.1 Use the appropriate cloud service model", difficulty: "foundation",
      question: "A team wants to deploy code without managing operating systems or runtime patching. Which service model fits best?",
      options: [
        { id: "A", text: "PaaS", rationale: "Correct. The provider manages OS and runtime; the team manages code and data." },
        { id: "B", text: "IaaS", rationale: "The team would manage the OS." },
        { id: "C", text: "On-premises hosting", rationale: "Everything is self-managed." },
        { id: "D", text: "Colocation", rationale: "Only space and power are provided." },
      ],
      answer: "A", explanation: "The shared responsibility split differs by service model.", reference: REF,
    },
    {
      id: "cv4-02", domain: "d1", objective: "1.4 Storage resources and technologies", difficulty: "intermediate",
      question: "Millions of images must be stored cheaply and served over HTTP. Which storage type fits best?",
      options: [
        { id: "A", text: "Object storage", rationale: "Correct. Scales cheaply and is accessed via HTTP APIs." },
        { id: "B", text: "Block storage attached to one VM", rationale: "Limited to one host and more expensive." },
        { id: "C", text: "Local ephemeral disk", rationale: "Data can be lost." },
        { id: "D", text: "A relational database", rationale: "Not designed for large binary files." },
      ],
      answer: "A", explanation: "Choose storage by access pattern, durability and cost.", reference: REF,
    },
    {
      id: "cv4-03", domain: "d1", objective: "1.2 Service availability", difficulty: "intermediate",
      question: "An application must stay available if one data centre in a region fails. What should you do?",
      options: [
        { id: "A", text: "Deploy instances across multiple availability zones behind a load balancer", rationale: "Correct. Zones are isolated failure domains." },
        { id: "B", text: "Use a larger instance", rationale: "Still a single point of failure." },
        { id: "C", text: "Take daily backups only", rationale: "Recovery, not availability." },
        { id: "D", text: "Put all instances in one zone", rationale: "Fails with that zone." },
      ],
      answer: "A", explanation: "Multi-region adds protection against regional failure.", reference: REF,
    },
    {
      id: "cv4-04", domain: "d2", objective: "2.2 Implement deployment strategies", difficulty: "intermediate",
      question: "A new release should first go to 5% of users and be expanded only if error rates stay low. Which strategy is this?",
      options: [
        { id: "A", text: "Canary deployment", rationale: "Correct. A small share of traffic tests the release." },
        { id: "B", text: "Big bang deployment", rationale: "Everyone gets it at once." },
        { id: "C", text: "Cold standby", rationale: "A recovery approach." },
        { id: "D", text: "Lift and shift", rationale: "A migration approach." },
      ],
      answer: "A", explanation: "Blue-green switches all traffic between two environments instead.", reference: REF,
    },
    {
      id: "cv4-05", domain: "d2", objective: "2.3 Cloud migration", difficulty: "intermediate",
      question: "An application is moved to cloud VMs without code changes to meet a deadline. Which migration approach is this?",
      options: [
        { id: "A", text: "Rehost (lift and shift)", rationale: "Correct. Moved as-is." },
        { id: "B", text: "Refactor", rationale: "Requires code changes." },
        { id: "C", text: "Repurchase", rationale: "Replaces it with a SaaS product." },
        { id: "D", text: "Retire", rationale: "Switches it off." },
      ],
      answer: "A", explanation: "Rehosting is fast but may not use cloud-native benefits.", reference: REF,
    },
    {
      id: "cv4-06", domain: "d2", objective: "2.4 Use code to deploy resources", difficulty: "foundation",
      question: "What is the main benefit of defining cloud resources as code?",
      options: [
        { id: "A", text: "Repeatable, version-controlled deployments", rationale: "Correct. The same code produces the same environment." },
        { id: "B", text: "No need for access controls", rationale: "Access controls are still needed." },
        { id: "C", text: "Lower network latency", rationale: "Not related." },
        { id: "D", text: "Unlimited free resources", rationale: "Not true." },
      ],
      answer: "A", explanation: "Infrastructure as code also reduces configuration drift.", reference: REF,
    },
    {
      id: "cv4-07", domain: "d3", objective: "3.2 Configure scaling approaches", difficulty: "intermediate",
      question: "Traffic doubles every Monday at 9:00 and is predictable. What scaling approach fits best?",
      options: [
        { id: "A", text: "Scheduled scaling ahead of the peak", rationale: "Correct. Capacity is ready before demand." },
        { id: "B", text: "Manual scaling after complaints", rationale: "Too late." },
        { id: "C", text: "Vertical scaling of one server only", rationale: "Limited and often needs a restart." },
        { id: "D", text: "No scaling", rationale: "Performance drops." },
      ],
      answer: "A", explanation: "Combine with metric-based scaling for unexpected spikes.", reference: REF,
    },
    {
      id: "cv4-08", domain: "d3", objective: "3.3 Backup and recovery methods", difficulty: "intermediate",
      question: "The business accepts losing at most 15 minutes of data. Which metric does this define?",
      options: [
        { id: "A", text: "Recovery point objective (RPO)", rationale: "Correct. RPO is the acceptable data loss." },
        { id: "B", text: "Recovery time objective (RTO)", rationale: "RTO is acceptable downtime." },
        { id: "C", text: "Mean time between failures", rationale: "Reliability metric." },
        { id: "D", text: "Service level indicator", rationale: "A measured value, not a target for data loss." },
      ],
      answer: "A", explanation: "Backup frequency must meet the RPO.", reference: REF,
    },
    {
      id: "cv4-09", domain: "d4", objective: "4.3 Implement identity and access management", difficulty: "foundation",
      question: "Developers need to read logs but must not change resources. Which principle should guide their access?",
      options: [
        { id: "A", text: "Least privilege", rationale: "Correct. Grant only what the task needs." },
        { id: "B", text: "Shared admin accounts", rationale: "No accountability and excessive rights." },
        { id: "C", text: "Full access for convenience", rationale: "Violates least privilege." },
        { id: "D", text: "Disabling MFA", rationale: "Weakens security." },
      ],
      answer: "A", explanation: "Use roles and groups to apply it consistently.", reference: REF,
    },
    {
      id: "cv4-10", domain: "d4", objective: "4.5 Apply security controls", difficulty: "intermediate",
      question: "A storage bucket with customer data is publicly readable by mistake. What is the first action?",
      options: [
        { id: "A", text: "Remove public access and review access logs", rationale: "Correct. Stop the exposure, then assess it." },
        { id: "B", text: "Rename the bucket", rationale: "Does not remove access." },
        { id: "C", text: "Add more data", rationale: "Increases exposure." },
        { id: "D", text: "Wait for the next audit", rationale: "Leaves data exposed." },
      ],
      answer: "A", explanation: "Then follow the incident response process.", reference: REF,
    },
    {
      id: "cv4-11", domain: "d5", objective: "5.2 CI/CD pipelines", difficulty: "foundation",
      question: "What does continuous integration mainly do?",
      options: [
        { id: "A", text: "Builds and tests code automatically whenever changes are merged", rationale: "Correct. Problems are found early." },
        { id: "B", text: "Backs up databases", rationale: "Not CI." },
        { id: "C", text: "Encrypts traffic", rationale: "Not CI." },
        { id: "D", text: "Monitors CPU usage", rationale: "Observability." },
      ],
      answer: "A", explanation: "Continuous deployment then releases passing builds automatically.", reference: REF,
    },
    {
      id: "cv4-12", domain: "d6", objective: "6.2 Troubleshoot network issues", difficulty: "advanced",
      question: "A new VM in a private subnet cannot download updates from the internet, but other VMs in a public subnet can. What is the most likely fix?",
      options: [
        { id: "A", text: "Route the private subnet's outbound traffic through a NAT gateway", rationale: "Correct. Private subnets need NAT for outbound internet access." },
        { id: "B", text: "Give the VM more memory", rationale: "Not a network issue." },
        { id: "C", text: "Change the VM's operating system", rationale: "Not the cause." },
        { id: "D", text: "Delete the route table", rationale: "Breaks routing further." },
      ],
      answer: "A", explanation: "Check routes, security groups and DNS in order.", reference: REF,
    },
  ],
};
