import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft AB-650 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam AB-650",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ab-650/",
};

export const ab650Questions: PracticeQuestionSet = {
  slug: "ab-650",
  intro:
    "12 original AB-650 practice questions across the three skill areas, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AB-650 Practice Questions with Answers (2026)",
    description:
      "12 free, original AB-650 practice questions on Microsoft 365 tenants, Entra access, Purview data protection, Copilot and agents, each fully explained.",
  },
  questions: [
    {
      id: "ab650-01",
      domain: "d1",
      objective: "Configure and manage a Microsoft 365 tenant",
      difficulty: "foundation",
      question:
        "A new Microsoft 365 tenant must use the company's own domain name for user sign-in and email. What must the administrator do first?",
      options: [
        {
          id: "A",
          text: "Create a new tenant for each department",
          rationale:
            "Separate tenants are not required to use a custom domain.",
        },
        {
          id: "B",
          text: "Add the custom domain in the Microsoft 365 admin center and verify ownership with a DNS record",
          rationale:
            "Correct. Domain ownership must be verified before the domain can be used for sign-in and email.",
        },
        {
          id: "C",
          text: "Assign Copilot licenses to all users",
          rationale: "Licensing has nothing to do with adding a domain.",
        },
        {
          id: "D",
          text: "Disable multifactor authentication",
          rationale: "MFA settings are unrelated to domain setup.",
        },
      ],
      answer: "B",
      explanation:
        "After verification, the remaining DNS records (for example MX for Exchange Online) are added so services work with the domain.",
      reference: REF,
    },
    {
      id: "ab650-02",
      domain: "d1",
      objective: "Manage Microsoft 365 workloads",
      difficulty: "intermediate",
      question:
        "Helpdesk staff should be able to reset passwords for regular users but must not be able to change any other tenant settings. What should the administrator assign?",
      options: [
        {
          id: "A",
          text: "Global Administrator",
          rationale:
            "This role grants full control of the tenant, far more than required.",
        },
        {
          id: "B",
          text: "Exchange Administrator",
          rationale:
            "This role manages Exchange Online, not user passwords in general.",
        },
        {
          id: "C",
          text: "Helpdesk Administrator (or Password Administrator)",
          rationale:
            "Correct. These limited roles allow password resets without broad tenant control.",
        },
        {
          id: "D",
          text: "No role; share a Global Administrator account",
          rationale:
            "Shared admin accounts remove accountability and violate least privilege.",
        },
      ],
      answer: "C",
      explanation:
        "Use the least-privileged built-in role that covers the task, and consider administrative units to limit the scope further.",
      reference: REF,
    },
    {
      id: "ab650-03",
      domain: "d1",
      objective: "Configure and manage a Microsoft 365 tenant",
      difficulty: "foundation",
      question:
        "An administrator wants to see which licenses are assigned and which remain available before rolling out a new service. Where is this managed?",
      options: [
        {
          id: "A",
          text: "In the licenses section of the Microsoft 365 admin center",
          rationale:
            "Correct. The admin center shows purchased, assigned and available licenses and allows assignment.",
        },
        {
          id: "B",
          text: "In Microsoft Purview retention policies",
          rationale: "Retention policies govern data lifecycle, not licenses.",
        },
        {
          id: "C",
          text: "In the Exchange message trace",
          rationale: "Message trace tracks email delivery.",
        },
        {
          id: "D",
          text: "In Defender for Endpoint device inventory",
          rationale: "Device inventory lists devices, not licenses.",
        },
      ],
      answer: "A",
      explanation:
        "Group-based licensing in Microsoft Entra can assign licenses automatically based on group membership.",
      reference: REF,
    },
    {
      id: "ab650-04",
      domain: "d2",
      objective:
        "Implement and manage authentication and access in Microsoft Entra",
      difficulty: "intermediate",
      question:
        "Users must complete MFA when they access Microsoft 365 from outside the corporate network, but not from the office. Which feature fits?",
      options: [
        {
          id: "A",
          text: "Security defaults",
          rationale:
            "Security defaults enforce baseline protections but do not offer location-based conditions.",
        },
        {
          id: "B",
          text: "A Conditional Access policy that requires MFA and excludes the trusted office named location",
          rationale:
            "Correct. Conditional Access can require MFA based on conditions such as location.",
        },
        {
          id: "C",
          text: "Per-user password expiry",
          rationale: "Password expiry does not control MFA by location.",
        },
        {
          id: "D",
          text: "A retention label",
          rationale: "Retention labels govern data lifecycle.",
        },
      ],
      answer: "B",
      explanation:
        "Conditional Access evaluates signals such as user, location, device and risk. Test policies in report-only mode before enforcing them.",
      reference: REF,
    },
    {
      id: "ab650-05",
      domain: "d2",
      objective: "Manage identities in Microsoft Entra",
      difficulty: "intermediate",
      question:
        "Administrators currently hold the Global Administrator role permanently. Security wants them to activate it only when needed, with approval and a time limit. What should be used?",
      options: [
        {
          id: "A",
          text: "A Purview DLP policy",
          rationale: "DLP protects data, not administrative roles.",
        },
        {
          id: "B",
          text: "A shared break-glass account for daily work",
          rationale:
            "Emergency accounts are for emergencies only, not daily administration.",
        },
        {
          id: "C",
          text: "A stronger password policy",
          rationale: "Passwords do not limit how long roles are active.",
        },
        {
          id: "D",
          text: "Microsoft Entra Privileged Identity Management with eligible role assignments",
          rationale:
            "Correct. PIM provides just-in-time activation, approval workflows and time-bound access.",
        },
      ],
      answer: "D",
      explanation:
        "Keep a small number of emergency access accounts excluded from normal policies, and monitor their use.",
      reference: REF,
    },
    {
      id: "ab650-06",
      domain: "d2",
      objective: "Protect data in Microsoft 365 by using Microsoft Purview",
      difficulty: "foundation",
      question:
        "Documents classified as Confidential must be encrypted so that only employees can open them, even if a file is emailed outside the company. What should the administrator configure?",
      options: [
        {
          id: "A",
          text: "A mailbox size quota",
          rationale: "Quotas limit storage, not access to content.",
        },
        {
          id: "B",
          text: "A Conditional Access policy for SharePoint",
          rationale:
            "Conditional Access controls sign-in to services; it does not protect a file once it leaves.",
        },
        {
          id: "C",
          text: "A sensitivity label with encryption that grants access only to the organization",
          rationale:
            "Correct. Label-based encryption travels with the file wherever it goes.",
        },
        {
          id: "D",
          text: "A retention policy",
          rationale:
            "Retention keeps or deletes content; it does not encrypt it.",
        },
      ],
      answer: "C",
      explanation:
        "Sensitivity labels can also add markings and be applied automatically based on content.",
      reference: REF,
    },
    {
      id: "ab650-07",
      domain: "d2",
      objective: "Protect data in Microsoft 365 by using Microsoft Purview",
      difficulty: "intermediate",
      question:
        "Users must be warned, and blocked if they continue, when they try to email credit card numbers to external recipients. Which feature fits?",
      options: [
        {
          id: "A",
          text: "A Microsoft Purview data loss prevention policy for Exchange with policy tips and block actions",
          rationale:
            "Correct. DLP detects sensitive information types and can warn or block sharing.",
        },
        {
          id: "B",
          text: "A retention label",
          rationale:
            "Retention labels do not inspect or block outgoing messages.",
        },
        {
          id: "C",
          text: "Microsoft Entra Privileged Identity Management",
          rationale: "PIM manages admin roles.",
        },
        {
          id: "D",
          text: "A Teams meeting policy",
          rationale: "Meeting policies do not inspect email.",
        },
      ],
      answer: "A",
      explanation:
        "Start DLP policies in simulation mode to understand impact before enforcing blocks.",
      reference: REF,
    },
    {
      id: "ab650-08",
      domain: "d2",
      objective: "Secure Microsoft 365 workloads",
      difficulty: "intermediate",
      question:
        "Security wants a single place to investigate an attack that involved a phishing email, a compromised account and a malicious file on a laptop. Where should analysts work?",
      options: [
        {
          id: "A",
          text: "The Exchange admin center only",
          rationale: "Exchange covers only the email part of the incident.",
        },
        {
          id: "B",
          text: "The Microsoft 365 billing page",
          rationale: "Billing has nothing to do with security investigations.",
        },
        {
          id: "C",
          text: "SharePoint site settings",
          rationale: "Site settings do not correlate security signals.",
        },
        {
          id: "D",
          text: "The Microsoft Defender portal (Defender XDR), which correlates email, identity and endpoint signals into incidents",
          rationale:
            "Correct. Defender XDR combines alerts from several workloads into one incident.",
        },
      ],
      answer: "D",
      explanation:
        "Correlated incidents show the full attack story and allow coordinated response actions across workloads.",
      reference: REF,
    },
    {
      id: "ab650-09",
      domain: "d3",
      objective: "Enable and manage Microsoft 365 Copilot",
      difficulty: "intermediate",
      question:
        "After a Copilot pilot, users report that Copilot surfaces confidential HR files they should never have seen. What is the root cause and the right fix?",
      options: [
        {
          id: "A",
          text: "Copilot ignores permissions; disable Copilot for everyone",
          rationale:
            "Copilot works within the permissions users already have, so disabling it does not fix the exposure.",
        },
        {
          id: "B",
          text: "The files are overshared; review and correct permissions and use sensitivity labels and access reviews",
          rationale:
            "Correct. Copilot only surfaces content users can access, so oversharing must be fixed at the source.",
        },
        {
          id: "C",
          text: "Copilot needs more licenses",
          rationale: "Licensing does not change which files users can access.",
        },
        {
          id: "D",
          text: "Users must clear their browser cache",
          rationale: "Browser cache has no effect on file permissions.",
        },
      ],
      answer: "B",
      explanation:
        "Before broad rollout, organizations typically assess oversharing in SharePoint and OneDrive and tighten access.",
      reference: REF,
    },
    {
      id: "ab650-10",
      domain: "d3",
      objective: "Monitor AI services in Microsoft 365",
      difficulty: "foundation",
      question:
        "Management wants to know how many licensed users actively use Microsoft 365 Copilot. Where should the administrator look?",
      options: [
        {
          id: "A",
          text: "Microsoft Purview retention policies",
          rationale: "Retention policies do not report usage.",
        },
        {
          id: "B",
          text: "The Conditional Access policy list",
          rationale: "Policies do not show adoption.",
        },
        {
          id: "C",
          text: "Copilot usage reports in the Microsoft 365 admin center",
          rationale:
            "Correct. Usage reports show active users and adoption trends.",
        },
        {
          id: "D",
          text: "The DNS records of the tenant",
          rationale: "DNS records are unrelated to usage.",
        },
      ],
      answer: "C",
      explanation:
        "Usage data helps reassign unused licenses and target training.",
      reference: REF,
    },
    {
      id: "ab650-11",
      domain: "d3",
      objective: "Secure and govern agents by using Agent 365",
      difficulty: "intermediate",
      question:
        "Business users are creating many agents, and IT has no overview of which agents exist, who owns them and what data they access. What is the most important first step?",
      options: [
        {
          id: "A",
          text: "Delete all agents immediately",
          rationale:
            "Deleting everything disrupts legitimate use without understanding risk.",
        },
        {
          id: "B",
          text: "Ignore it until an incident occurs",
          rationale: "Waiting for an incident is not governance.",
        },
        {
          id: "C",
          text: "Ask users to stop using Microsoft 365",
          rationale: "This is disproportionate.",
        },
        {
          id: "D",
          text: "Build an inventory of agents with owners, data access and status, then apply governance policies",
          rationale:
            "Correct. Visibility comes first; policies and controls follow from the inventory.",
        },
      ],
      answer: "D",
      explanation:
        "Governing agents follows the same pattern as governing apps: inventory, ownership, least privilege, monitoring and lifecycle management.",
      reference: REF,
    },
    {
      id: "ab650-12",
      domain: "d3",
      objective: "Implement and manage agents in Microsoft 365 and Agent 365",
      difficulty: "intermediate",
      question:
        "An agent that answers HR policy questions should only use the HR policy site as its knowledge source and must not access other data. How should it be configured?",
      options: [
        {
          id: "A",
          text: "Restrict the agent's knowledge sources to the HR policy site and give it only the permissions it needs",
          rationale:
            "Correct. Limiting sources and permissions applies least privilege to the agent.",
        },
        {
          id: "B",
          text: "Give the agent access to all SharePoint sites so it can find everything",
          rationale:
            "Broad access risks exposing unrelated or confidential data.",
        },
        {
          id: "C",
          text: "Run the agent with a Global Administrator account",
          rationale:
            "Admin credentials give far more access than an HR agent needs.",
        },
        {
          id: "D",
          text: "Disable logging for the agent",
          rationale: "Logging is needed for monitoring and audit.",
        },
      ],
      answer: "A",
      explanation:
        "Agents should be treated like any other identity or app: scoped access, an owner and regular review.",
      reference: REF,
    },
  ],
};
