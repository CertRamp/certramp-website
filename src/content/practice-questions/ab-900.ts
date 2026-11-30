import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft AB-900 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam AB-900",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ab-900/",
};

export const ab900Questions: PracticeQuestionSet = {
  slug: "ab-900",
  intro:
    "12 original AB-900 practice questions, four from each skill area. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AB-900 Practice Questions with Answers (2026)",
    description:
      "12 free, original AB-900 practice questions on Microsoft 365 services, data protection, governance, Copilot and agent administration.",
  },
  questions: [
    {
      id: "ab900-01",
      domain: "d1",
      objective:
        "Identify the core features and objects of Microsoft 365 services",
      difficulty: "foundation",
      question:
        "Which Microsoft 365 service is mainly used for team websites and shared document libraries?",
      options: [
        {
          id: "A",
          text: "SharePoint Online",
          rationale:
            "Correct. SharePoint provides sites and document libraries for teams.",
        },
        {
          id: "B",
          text: "Exchange Online",
          rationale: "Exchange provides email and calendars.",
        },
        {
          id: "C",
          text: "Microsoft Entra ID",
          rationale: "Entra ID manages identities.",
        },
        {
          id: "D",
          text: "Windows Update",
          rationale: "This updates Windows devices.",
        },
      ],
      answer: "A",
      explanation: "Files shared in Teams channels are stored in SharePoint.",
      reference: REF,
    },
    {
      id: "ab900-02",
      domain: "d1",
      objective:
        "Identify the core features and objects of Microsoft 365 services",
      difficulty: "foundation",
      question:
        "Where are a user's personal work files stored by default in Microsoft 365?",
      options: [
        {
          id: "A",
          text: "Exchange Online",
          rationale: "Exchange stores mailboxes.",
        },
        {
          id: "B",
          text: "OneDrive",
          rationale:
            "Correct. OneDrive is personal cloud storage for work files.",
        },
        {
          id: "C",
          text: "Microsoft Purview",
          rationale: "Purview provides compliance tools.",
        },
        {
          id: "D",
          text: "Microsoft Defender",
          rationale: "Defender provides security protection.",
        },
      ],
      answer: "B",
      explanation:
        "Files can be shared from OneDrive with colleagues and external users, depending on policy.",
      reference: REF,
    },
    {
      id: "ab900-03",
      domain: "d1",
      objective:
        "Identify the core features and objects of Microsoft 365 services",
      difficulty: "foundation",
      question:
        "Which service manages user identities and sign-in for Microsoft 365?",
      options: [
        {
          id: "A",
          text: "Microsoft Teams",
          rationale: "Teams is for collaboration.",
        },
        {
          id: "B",
          text: "SharePoint Online",
          rationale: "SharePoint is for sites and files.",
        },
        {
          id: "C",
          text: "Microsoft Entra ID",
          rationale:
            "Correct. Entra ID handles identities, authentication and access.",
        },
        {
          id: "D",
          text: "OneNote",
          rationale: "OneNote is a note-taking app.",
        },
      ],
      answer: "C",
      explanation: "Groups in Entra ID are used to assign access and licenses.",
      reference: REF,
    },
    {
      id: "ab900-04",
      domain: "d1",
      objective:
        "Identify the core features and objects of Microsoft 365 services",
      difficulty: "intermediate",
      question:
        "A department needs a shared mailbox, calendar, files and chat in one place for a project team. Which object provides this together?",
      options: [
        {
          id: "A",
          text: "A single user account",
          rationale: "A user account is for one person.",
        },
        {
          id: "B",
          text: "A device group",
          rationale: "Device groups manage devices.",
        },
        {
          id: "C",
          text: "A retention policy",
          rationale: "Retention policies govern data lifecycle.",
        },
        {
          id: "D",
          text: "A Microsoft 365 group, for example connected to a team",
          rationale:
            "Correct. Microsoft 365 groups provide shared resources across services.",
        },
      ],
      answer: "D",
      explanation:
        "Creating a team in Teams creates a Microsoft 365 group behind it.",
      reference: REF,
    },
    {
      id: "ab900-05",
      domain: "d2",
      objective:
        "Understand data protection and governance tasks for Microsoft 365 and Copilot",
      difficulty: "intermediate",
      question:
        "Which statement about Microsoft 365 Copilot and permissions is correct?",
      options: [
        {
          id: "A",
          text: "Copilot can only use content the user already has permission to access",
          rationale: "Correct. Copilot respects existing permissions.",
        },
        {
          id: "B",
          text: "Copilot can read all data in the tenant",
          rationale: "Copilot does not bypass permissions.",
        },
        {
          id: "C",
          text: "Copilot ignores sensitivity labels",
          rationale: "Copilot respects label protections.",
        },
        {
          id: "D",
          text: "Copilot needs Global Administrator rights for every user",
          rationale: "Users do not need admin rights.",
        },
      ],
      answer: "A",
      explanation:
        "Overshared content is therefore a risk to address before a broad rollout.",
      reference: REF,
    },
    {
      id: "ab900-06",
      domain: "d2",
      objective:
        "Understand data protection and governance tasks for Microsoft 365 and Copilot",
      difficulty: "foundation",
      question:
        "Which feature classifies and protects documents, for example with encryption and visual markings?",
      options: [
        {
          id: "A",
          text: "Retention labels",
          rationale: "Retention labels keep or delete content.",
        },
        {
          id: "B",
          text: "Sensitivity labels",
          rationale:
            "Correct. Sensitivity labels classify and protect content.",
        },
        { id: "C", text: "Mailbox quotas", rationale: "Quotas limit storage." },
        {
          id: "D",
          text: "Teams meeting policies",
          rationale: "These control meeting settings.",
        },
      ],
      answer: "B",
      explanation: "Labels can be applied manually or automatically.",
      reference: REF,
    },
    {
      id: "ab900-07",
      domain: "d2",
      objective:
        "Understand data protection and governance tasks for Microsoft 365 and Copilot",
      difficulty: "intermediate",
      question:
        "A company wants to prevent users from emailing credit card numbers to external recipients. What should be used?",
      options: [
        {
          id: "A",
          text: "A Conditional Access policy",
          rationale: "Conditional Access controls sign-in.",
        },
        {
          id: "B",
          text: "A retention policy",
          rationale: "Retention does not inspect outgoing messages.",
        },
        {
          id: "C",
          text: "A data loss prevention (DLP) policy",
          rationale:
            "Correct. DLP detects sensitive data and can warn or block sharing.",
        },
        {
          id: "D",
          text: "A sensitivity label without encryption",
          rationale: "A label alone does not inspect messages.",
        },
      ],
      answer: "C",
      explanation:
        "DLP policies can cover Exchange, SharePoint, OneDrive, Teams and devices.",
      reference: REF,
    },
    {
      id: "ab900-08",
      domain: "d2",
      objective:
        "Understand data protection and governance tasks for Microsoft 365 and Copilot",
      difficulty: "intermediate",
      question:
        "Legal requires that contracts are kept for seven years and cannot be deleted earlier. Which feature fits?",
      options: [
        {
          id: "A",
          text: "A DLP policy",
          rationale: "DLP prevents sharing, not deletion.",
        },
        {
          id: "B",
          text: "Sensitivity labels",
          rationale: "Sensitivity labels protect access, not retention.",
        },
        {
          id: "C",
          text: "Conditional Access",
          rationale: "Conditional Access controls sign-in.",
        },
        {
          id: "D",
          text: "Retention policies or retention labels",
          rationale:
            "Correct. Retention settings keep content for a defined period.",
        },
      ],
      answer: "D",
      explanation:
        "Retention labels can apply to individual items; policies apply to locations.",
      reference: REF,
    },
    {
      id: "ab900-09",
      domain: "d3",
      objective: "Perform basic administrative tasks for Copilot and agents",
      difficulty: "foundation",
      question:
        "What must an administrator do so that a user can use Microsoft 365 Copilot?",
      options: [
        {
          id: "A",
          text: "Assign a Microsoft 365 Copilot license to the user",
          rationale: "Correct. Copilot requires a license assignment.",
        },
        {
          id: "B",
          text: "Give the user Global Administrator rights",
          rationale: "Admin rights are not required.",
        },
        { id: "C", text: "Disable MFA", rationale: "MFA should stay enabled." },
        {
          id: "D",
          text: "Delete the user's mailbox",
          rationale: "This is unrelated.",
        },
      ],
      answer: "A",
      explanation: "Group-based licensing can simplify assignments.",
      reference: REF,
    },
    {
      id: "ab900-10",
      domain: "d3",
      objective: "Perform basic administrative tasks for Copilot and agents",
      difficulty: "foundation",
      question:
        "Where can an administrator see how actively licensed users use Copilot?",
      options: [
        {
          id: "A",
          text: "In Microsoft Purview retention settings",
          rationale: "Retention settings do not show usage.",
        },
        {
          id: "B",
          text: "In Copilot usage reports in the Microsoft 365 admin center",
          rationale: "Correct. Usage reports show active users and trends.",
        },
        {
          id: "C",
          text: "In DNS records",
          rationale: "DNS has no usage data.",
        },
        {
          id: "D",
          text: "In Windows Device Manager",
          rationale: "Device Manager shows hardware.",
        },
      ],
      answer: "B",
      explanation:
        "Usage data helps target training and reassign unused licenses.",
      reference: REF,
    },
    {
      id: "ab900-11",
      domain: "d3",
      objective: "Perform basic administrative tasks for Copilot and agents",
      difficulty: "intermediate",
      question:
        "Business users have created several agents. What is a basic governance task for administrators?",
      options: [
        {
          id: "A",
          text: "Ignore agents because they are harmless",
          rationale: "Agents can access data and need oversight.",
        },
        {
          id: "B",
          text: "Delete every agent immediately",
          rationale: "Deleting all agents blocks legitimate use.",
        },
        {
          id: "C",
          text: "Review which agents exist, who owns them and what data they use, and manage them in the admin center",
          rationale:
            "Correct. Visibility and ownership are the basis of agent governance.",
        },
        {
          id: "D",
          text: "Give every agent administrator rights",
          rationale: "Agents should follow least privilege.",
        },
      ],
      answer: "C",
      explanation: "Agents should be reviewed regularly like other apps.",
      reference: REF,
    },
    {
      id: "ab900-12",
      domain: "d3",
      objective: "Perform basic administrative tasks for Copilot and agents",
      difficulty: "intermediate",
      question:
        "An employee leaves the company. What should happen to their Copilot license?",
      options: [
        {
          id: "A",
          text: "Keep it assigned forever",
          rationale: "Unused licenses cost money.",
        },
        {
          id: "B",
          text: "Transfer it to an external guest automatically",
          rationale: "Licenses are not transferred automatically to guests.",
        },
        {
          id: "C",
          text: "Delete the whole tenant",
          rationale: "This is disproportionate.",
        },
        {
          id: "D",
          text: "Remove it from the departed user so it can be reassigned",
          rationale: "Correct. Freed licenses can be assigned to other users.",
        },
      ],
      answer: "D",
      explanation:
        "Joiner-mover-leaver processes should include license management.",
      reference: REF,
    },
  ],
};
