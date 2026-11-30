import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft SC-100 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam SC-100",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-100/",
};

export const sc100Questions: PracticeQuestionSet = {
  slug: "sc-100",
  intro:
    "12 original SC-100 practice questions, three from each design area. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "SC-100 Practice Questions with Answers (2026)",
    description:
      "12 free, original SC-100 design questions on Zero Trust, ransomware resilience, security operations, identity, infrastructure, apps and data.",
  },
  questions: [
    {
      id: "sc100-01",
      domain: "d1",
      objective:
        "Design solutions that align with security best practices and priorities",
      difficulty: "foundation",
      question:
        "Which set of principles defines Microsoft's Zero Trust approach?",
      options: [
        {
          id: "A",
          text: "Trust the internal network, verify external users",
          rationale: "Zero Trust removes implicit trust in the network.",
        },
        {
          id: "B",
          text: "Verify explicitly, use least privilege access, assume breach",
          rationale:
            "Correct. These three principles underpin Microsoft's Zero Trust guidance.",
        },
        {
          id: "C",
          text: "Encrypt everything, log nothing, allow all",
          rationale: "This is not a security model.",
        },
        {
          id: "D",
          text: "Perimeter first, identity second, data last",
          rationale: "Zero Trust does not rely on a perimeter-first approach.",
        },
      ],
      answer: "B",
      explanation:
        "Zero Trust applies across identities, endpoints, data, applications, infrastructure and networks.",
      reference: REF,
    },
    {
      id: "sc100-02",
      domain: "d1",
      objective: "Design a resiliency strategy for ransomware",
      difficulty: "intermediate",
      question:
        "A company wants to make sure it can recover from a ransomware attack even if attackers gain administrative access. Which design element is most important?",
      options: [
        {
          id: "A",
          text: "Backups that are stored online with the same admin accounts",
          rationale:
            "Attackers with admin access could delete or encrypt them.",
        },
        {
          id: "B",
          text: "A larger number of file servers",
          rationale: "More servers mean more targets, not better recovery.",
        },
        {
          id: "C",
          text: "Immutable or otherwise protected backups isolated from production admin credentials, with tested recovery",
          rationale:
            "Correct. Protected backups that attackers cannot delete enable recovery.",
        },
        {
          id: "D",
          text: "Disabling all logging",
          rationale: "Logging is needed for detection and investigation.",
        },
      ],
      answer: "C",
      explanation:
        "Microsoft's ransomware guidance also stresses privileged access protection and rapid detection.",
      reference: REF,
    },
    {
      id: "sc100-03",
      domain: "d1",
      objective: "Design solutions that align with MCRA and MCSB",
      difficulty: "intermediate",
      question:
        "An architect needs a set of prescriptive security controls to assess and improve the security posture of Azure and multicloud workloads. Which reference fits best?",
      options: [
        {
          id: "A",
          text: "Microsoft Cloud Security Benchmark (MCSB)",
          rationale:
            "Correct. MCSB provides security controls and recommendations for cloud workloads.",
        },
        {
          id: "B",
          text: "Azure pricing calculator",
          rationale: "The calculator estimates costs.",
        },
        {
          id: "C",
          text: "Microsoft 365 roadmap",
          rationale: "The roadmap lists upcoming features.",
        },
        {
          id: "D",
          text: "Azure Status page",
          rationale: "The status page reports service health.",
        },
      ],
      answer: "A",
      explanation:
        "Microsoft Defender for Cloud uses MCSB as its default security standard.",
      reference: REF,
    },
    {
      id: "sc100-04",
      domain: "d2",
      objective: "Design a security operations strategy",
      difficulty: "intermediate",
      question:
        "The SOC wants to collect security data from Microsoft and third-party sources, correlate it and automate responses. What should be the central platform?",
      options: [
        {
          id: "A",
          text: "Microsoft Sentinel together with Microsoft Defender XDR",
          rationale:
            "Correct. Sentinel provides SIEM and SOAR, and Defender XDR correlates Microsoft workload signals.",
        },
        {
          id: "B",
          text: "Azure DevOps",
          rationale: "DevOps tools manage code and pipelines.",
        },
        {
          id: "C",
          text: "Microsoft Purview retention policies",
          rationale: "Retention policies do not correlate security events.",
        },
        {
          id: "D",
          text: "Azure Advisor",
          rationale: "Advisor gives best-practice recommendations.",
        },
      ],
      answer: "A",
      explanation:
        "Automation with playbooks reduces response time for repetitive incidents.",
      reference: REF,
    },
    {
      id: "sc100-05",
      domain: "d2",
      objective: "Design an identity security strategy",
      difficulty: "intermediate",
      question:
        "Administrators should only receive privileged roles when needed, from secured devices, with approval. Which design fits Microsoft's privileged access strategy?",
      options: [
        {
          id: "A",
          text: "Permanent Global Administrator for all IT staff",
          rationale: "Permanent privileged access increases risk.",
        },
        {
          id: "B",
          text: "Shared admin accounts",
          rationale: "Shared accounts remove accountability.",
        },
        {
          id: "C",
          text: "Admin rights granted through personal email accounts",
          rationale:
            "Personal accounts are not controlled by the organization.",
        },
        {
          id: "D",
          text: "Just-in-time access with Privileged Identity Management, approval and privileged access workstations",
          rationale:
            "Correct. JIT access and secured devices reduce the attack surface for privileged accounts.",
        },
      ],
      answer: "D",
      explanation:
        "Combine this with phishing-resistant MFA and Conditional Access for administrators.",
      reference: REF,
    },
    {
      id: "sc100-06",
      domain: "d2",
      objective: "Design a regulatory compliance strategy",
      difficulty: "foundation",
      question:
        "Management wants to track how well Microsoft 365 configurations meet regulatory requirements and get recommended improvement actions. Which tool fits?",
      options: [
        {
          id: "A",
          text: "Microsoft Teams admin center",
          rationale: "The Teams admin center manages Teams settings.",
        },
        {
          id: "B",
          text: "Azure Cost Management",
          rationale: "Cost Management tracks spending.",
        },
        {
          id: "C",
          text: "Microsoft Purview Compliance Manager",
          rationale:
            "Correct. Compliance Manager assesses compliance and suggests improvement actions.",
        },
        {
          id: "D",
          text: "Azure Load Balancer",
          rationale: "Load balancers distribute traffic.",
        },
      ],
      answer: "C",
      explanation:
        "For Azure workloads, Defender for Cloud's regulatory compliance dashboard offers a similar view.",
      reference: REF,
    },
    {
      id: "sc100-07",
      domain: "d3",
      objective: "Design security solutions for infrastructure",
      difficulty: "intermediate",
      question:
        "An organization uses Azure, AWS and Google Cloud and wants one view of security posture and threat protection for all three. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Separate spreadsheets per cloud",
          rationale: "Manual tracking does not scale or detect threats.",
        },
        {
          id: "B",
          text: "Azure Backup only",
          rationale: "Backup protects data but does not manage posture.",
        },
        {
          id: "C",
          text: "Azure Front Door",
          rationale: "Front Door is a web entry point.",
        },
        {
          id: "D",
          text: "Microsoft Defender for Cloud with multicloud connectors",
          rationale:
            "Correct. Defender for Cloud supports posture management and protection across Azure, AWS and GCP.",
        },
      ],
      answer: "D",
      explanation:
        "Cloud security posture management helps prioritize misconfigurations by risk.",
      reference: REF,
    },
    {
      id: "sc100-08",
      domain: "d3",
      objective: "Design security solutions for infrastructure",
      difficulty: "intermediate",
      question:
        "Remote administrators must reach Azure VMs without exposing RDP or SSH ports to the internet. What should be recommended?",
      options: [
        {
          id: "A",
          text: "Open RDP to the internet with a strong password",
          rationale: "Exposed RDP is a common attack target.",
        },
        {
          id: "B",
          text: "Assign public IP addresses to all VMs",
          rationale: "Public IPs increase exposure.",
        },
        {
          id: "C",
          text: "Use Azure Bastion, optionally with just-in-time VM access",
          rationale:
            "Correct. Bastion provides browser-based access over TLS without public RDP or SSH.",
        },
        {
          id: "D",
          text: "Disable network security groups",
          rationale: "NSGs are needed to restrict traffic.",
        },
      ],
      answer: "C",
      explanation:
        "Just-in-time access in Defender for Cloud opens management ports only for approved, time-limited requests.",
      reference: REF,
    },
    {
      id: "sc100-09",
      domain: "d3",
      objective: "Design security solutions for infrastructure",
      difficulty: "foundation",
      question:
        "Which approach reduces the impact of a compromised workload by limiting lateral movement in the network?",
      options: [
        {
          id: "A",
          text: "A single flat network for all workloads",
          rationale: "Flat networks make lateral movement easy.",
        },
        {
          id: "B",
          text: "Network segmentation with tightly controlled traffic between segments",
          rationale:
            "Correct. Segmentation contains attackers and limits blast radius.",
        },
        {
          id: "C",
          text: "Disabling all firewalls to improve performance",
          rationale: "This removes protection.",
        },
        {
          id: "D",
          text: "Sharing administrator passwords across servers",
          rationale: "Shared credentials make lateral movement easier.",
        },
      ],
      answer: "B",
      explanation:
        "Segmentation supports the Zero Trust principle of assuming breach.",
      reference: REF,
    },
    {
      id: "sc100-10",
      domain: "d4",
      objective: "Design security solutions for applications",
      difficulty: "intermediate",
      question:
        "A development team wants to find security issues in code and dependencies early, before deployment. What should the architect recommend?",
      options: [
        {
          id: "A",
          text: "Security testing only after release",
          rationale: "Late testing makes fixes expensive.",
        },
        {
          id: "B",
          text: "Integrating code scanning, dependency scanning and secret scanning into the CI/CD pipeline",
          rationale:
            "Correct. Shift-left security finds issues during development.",
        },
        {
          id: "C",
          text: "Removing all third-party libraries",
          rationale:
            "This is impractical and does not address the need for scanning.",
        },
        {
          id: "D",
          text: "Relying on users to report bugs",
          rationale: "User reports are reactive and incomplete.",
        },
      ],
      answer: "B",
      explanation:
        "Tools such as GitHub Advanced Security and Defender for DevOps support this approach.",
      reference: REF,
    },
    {
      id: "sc100-11",
      domain: "d4",
      objective: "Design a strategy for securing data",
      difficulty: "intermediate",
      question:
        "Sensitive customer data is spread across Microsoft 365, Azure SQL and storage accounts. What is the first step of a data protection strategy?",
      options: [
        {
          id: "A",
          text: "Encrypt every file with the same password",
          rationale: "A shared password is not a data protection strategy.",
        },
        {
          id: "B",
          text: "Delete all old data immediately",
          rationale: "Deletion without classification may remove needed data.",
        },
        {
          id: "C",
          text: "Buy more storage",
          rationale: "Capacity does not protect data.",
        },
        {
          id: "D",
          text: "Discover and classify sensitive data across locations, for example with Microsoft Purview",
          rationale:
            "Correct. You need to know where sensitive data is before protecting it.",
        },
      ],
      answer: "D",
      explanation:
        "Classification then drives labeling, DLP, access controls and encryption.",
      reference: REF,
    },
    {
      id: "sc100-12",
      domain: "d4",
      objective: "Design a strategy for securing data",
      difficulty: "intermediate",
      question:
        "An Azure application stores secrets and certificates. The security team wants central management, access control and auditing of these secrets. What fits?",
      options: [
        {
          id: "A",
          text: "Azure Key Vault with access controlled through Azure RBAC and logging enabled",
          rationale:
            "Correct. Key Vault centralizes secrets, keys and certificates with auditing.",
        },
        {
          id: "B",
          text: "Storing secrets in source code",
          rationale: "Secrets in code can leak through repositories.",
        },
        {
          id: "C",
          text: "Sending secrets by email",
          rationale: "Email is insecure for secrets.",
        },
        {
          id: "D",
          text: "Writing secrets into VM tags",
          rationale: "Tags are visible metadata, not secure storage.",
        },
      ],
      answer: "A",
      explanation:
        "Applications should access Key Vault with managed identities rather than stored credentials.",
      reference: REF,
    },
  ],
};
