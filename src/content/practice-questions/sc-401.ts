import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft SC-401 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam SC-401",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-401/",
};

export const sc401Questions: PracticeQuestionSet = {
  slug: "sc-401",
  intro:
    "12 original SC-401 practice questions, four from each skill area. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "SC-401 Practice Questions with Answers (2026)",
    description:
      "12 free, original SC-401 practice questions on sensitivity labels, DLP, retention, insider risk and audit in Microsoft Purview, each fully explained.",
  },
  questions: [
    {
      id: "sc401-01",
      domain: "d1",
      objective: "Implement and manage data classification",
      difficulty: "foundation",
      question:
        "A company needs to detect its own employee ID format (EMP followed by six digits) in documents. What should the administrator create?",
      options: [
        {
          id: "A",
          text: "A retention label",
          rationale: "Retention labels do not detect patterns.",
        },
        {
          id: "B",
          text: "A custom sensitive information type with a matching pattern",
          rationale:
            "Correct. Custom SITs detect organization-specific patterns such as employee IDs.",
        },
        {
          id: "C",
          text: "A Conditional Access policy",
          rationale:
            "Conditional Access controls sign-in, not content classification.",
        },
        {
          id: "D",
          text: "A mail flow rule that deletes all attachments",
          rationale: "This is disproportionate and does not classify content.",
        },
      ],
      answer: "B",
      explanation:
        "Custom SITs can combine a primary pattern with keywords and confidence levels to reduce false positives.",
      reference: REF,
    },
    {
      id: "sc401-02",
      domain: "d1",
      objective: "Implement and manage sensitivity labels in Microsoft Purview",
      difficulty: "intermediate",
      question:
        "Documents labeled Highly Confidential must automatically show a footer and be readable only by the finance group. Which label settings are needed?",
      options: [
        {
          id: "A",
          text: "Content marking and encryption with permissions for the finance group",
          rationale:
            "Correct. Labels can add visual markings and apply encryption with specific permissions.",
        },
        {
          id: "B",
          text: "Only a label color",
          rationale: "Color does not protect or mark the document.",
        },
        {
          id: "C",
          text: "A retention period of seven years",
          rationale: "Retention does not restrict who can read the file.",
        },
        {
          id: "D",
          text: "A DLP policy tip",
          rationale:
            "Policy tips warn users but do not encrypt or mark documents.",
        },
      ],
      answer: "A",
      explanation:
        "Label policies then publish the label to users, and auto-labeling can apply it to matching content.",
      reference: REF,
    },
    {
      id: "sc401-03",
      domain: "d1",
      objective: "Implement and manage sensitivity labels in Microsoft Purview",
      difficulty: "intermediate",
      question:
        "Users often forget to label emails. The company wants every new email to start with the General label, while users can still choose a different one. What should be configured?",
      options: [
        {
          id: "A",
          text: "Mandatory labeling with no default",
          rationale:
            "Mandatory labeling forces a choice but does not preselect a label.",
        },
        {
          id: "B",
          text: "A retention policy for mailboxes",
          rationale: "Retention policies do not set sensitivity labels.",
        },
        {
          id: "C",
          text: "A default label for emails in the label policy",
          rationale:
            "Correct. A default label is applied automatically and users can change it if allowed.",
        },
        {
          id: "D",
          text: "Disabling sensitivity labels for email",
          rationale: "This removes protection instead of improving coverage.",
        },
      ],
      answer: "C",
      explanation:
        "Default labels and mandatory labeling can be combined depending on how strict the policy should be.",
      reference: REF,
    },
    {
      id: "sc401-04",
      domain: "d1",
      objective:
        "Implement information protection for Windows, file shares, and Exchange",
      difficulty: "advanced",
      question:
        "The company wants to discover and label sensitive files stored on on-premises file servers. Which capability fits?",
      options: [
        {
          id: "A",
          text: "Endpoint DLP on user laptops only",
          rationale:
            "Endpoint DLP monitors activity on devices, not files on servers.",
        },
        {
          id: "B",
          text: "Retention policies for SharePoint",
          rationale:
            "These apply to SharePoint content, not on-premises file shares.",
        },
        {
          id: "C",
          text: "Microsoft Teams sensitivity labels",
          rationale:
            "Teams labels apply to teams and groups, not file servers.",
        },
        {
          id: "D",
          text: "The Microsoft Purview Information Protection scanner",
          rationale:
            "Correct. The scanner discovers, classifies and can label files in on-premises repositories.",
        },
      ],
      answer: "D",
      explanation:
        "The scanner can run in discovery mode first to report findings before labels are applied.",
      reference: REF,
    },
    {
      id: "sc401-05",
      domain: "d2",
      objective: "Create and configure data loss prevention policies",
      difficulty: "foundation",
      question:
        "Before enforcing a new DLP policy, the compliance team wants to see how many messages and files it would affect. What should they do?",
      options: [
        {
          id: "A",
          text: "Run the policy in simulation mode and review the results",
          rationale:
            "Correct. Simulation mode shows matches without blocking users.",
        },
        {
          id: "B",
          text: "Enforce it immediately and wait for complaints",
          rationale: "This risks disrupting the business.",
        },
        {
          id: "C",
          text: "Create a retention label instead",
          rationale: "Retention does not test DLP impact.",
        },
        {
          id: "D",
          text: "Disable auditing",
          rationale: "Audit data is needed to evaluate impact.",
        },
      ],
      answer: "A",
      explanation:
        "Simulation results help tune conditions and exceptions before turning on enforcement.",
      reference: REF,
    },
    {
      id: "sc401-06",
      domain: "d2",
      objective: "Implement and monitor Microsoft Purview Endpoint DLP",
      difficulty: "intermediate",
      question:
        "Users must not copy files containing customer data to USB drives on their Windows devices. Which feature fits?",
      options: [
        {
          id: "A",
          text: "A sensitivity label without encryption",
          rationale: "A label alone does not control USB copying.",
        },
        {
          id: "B",
          text: "Endpoint DLP with a policy that blocks copying to removable media",
          rationale:
            "Correct. Endpoint DLP can audit or block activities such as copying to USB on onboarded devices.",
        },
        {
          id: "C",
          text: "Exchange mail flow rules",
          rationale: "Mail flow rules apply to email only.",
        },
        {
          id: "D",
          text: "A retention policy for OneDrive",
          rationale: "Retention does not control device activities.",
        },
      ],
      answer: "B",
      explanation:
        "Devices must be onboarded to Microsoft Purview for Endpoint DLP to apply.",
      reference: REF,
    },
    {
      id: "sc401-07",
      domain: "d2",
      objective: "Implement and manage retention",
      difficulty: "intermediate",
      question:
        "Contracts in a SharePoint library must be kept for ten years after their creation, while other files in the same library follow normal rules. What fits best?",
      options: [
        {
          id: "A",
          text: "A retention policy applied to the whole site",
          rationale:
            "A site-wide policy applies to all content, not only contracts.",
        },
        {
          id: "B",
          text: "A sensitivity label with encryption",
          rationale: "Encryption protects access but does not keep content.",
        },
        {
          id: "C",
          text: "A retention label applied to contract documents",
          rationale:
            "Correct. Retention labels apply settings to individual items rather than whole locations.",
        },
        {
          id: "D",
          text: "Deleting all other files",
          rationale: "This is not a retention strategy.",
        },
      ],
      answer: "C",
      explanation:
        "Retention labels can be applied manually, by default for a library or automatically based on content.",
      reference: REF,
    },
    {
      id: "sc401-08",
      domain: "d2",
      objective: "Implement and manage retention",
      difficulty: "intermediate",
      question:
        "An item is subject to a retention policy that keeps it for five years and a retention label that keeps it for seven years. How long is it retained?",
      options: [
        {
          id: "A",
          text: "Five years, because the policy was created first",
          rationale: "Creation order does not decide retention.",
        },
        {
          id: "B",
          text: "It is deleted immediately because of the conflict",
          rationale: "Conflicts do not cause deletion.",
        },
        {
          id: "C",
          text: "Only as long as the user decides",
          rationale: "Users cannot override retention settings.",
        },
        {
          id: "D",
          text: "Seven years, because the longest retention period wins",
          rationale:
            "Correct. Under the principles of retention, retention wins over deletion and the longest retention period applies.",
        },
      ],
      answer: "D",
      explanation:
        "Understanding the principles of retention is essential when several policies and labels apply to the same item.",
      reference: REF,
    },
    {
      id: "sc401-09",
      domain: "d3",
      objective: "Manage insider risk",
      difficulty: "intermediate",
      question:
        "HR wants alerts when a departing employee downloads large amounts of confidential data shortly before leaving. Which feature fits?",
      options: [
        {
          id: "A",
          text: "Insider risk management with a data theft by departing users policy",
          rationale:
            "Correct. This policy template correlates departure signals with data exfiltration activities.",
        },
        {
          id: "B",
          text: "A retention label",
          rationale: "Retention labels do not detect risky behavior.",
        },
        {
          id: "C",
          text: "Conditional Access",
          rationale: "Conditional Access controls sign-in conditions.",
        },
        {
          id: "D",
          text: "Microsoft 365 usage reports",
          rationale: "Usage reports do not analyze risky activity.",
        },
      ],
      answer: "A",
      explanation:
        "Insider risk management uses pseudonymization by default to protect user privacy during triage.",
      reference: REF,
    },
    {
      id: "sc401-10",
      domain: "d3",
      objective: "Manage risks, alerts, and activities",
      difficulty: "foundation",
      question:
        "A compliance officer needs to find out who deleted a set of files from a SharePoint site last week. Where should they search?",
      options: [
        {
          id: "A",
          text: "The Exchange address book",
          rationale: "The address book lists recipients, not activities.",
        },
        {
          id: "B",
          text: "The Microsoft 365 billing page",
          rationale: "Billing contains no activity records.",
        },
        {
          id: "C",
          text: "Sensitivity label settings",
          rationale: "Label settings do not show who deleted files.",
        },
        {
          id: "D",
          text: "Microsoft Purview Audit",
          rationale:
            "Correct. Audit logs record user and admin activities such as file deletions.",
        },
      ],
      answer: "D",
      explanation:
        "Audit retention depends on licensing and audit configuration, so check retention settings in advance.",
      reference: REF,
    },
    {
      id: "sc401-11",
      domain: "d3",
      objective: "Manage risks, alerts, and activities",
      difficulty: "intermediate",
      question:
        "The team wants to see how labeled content is being used, for example which labeled files were copied or printed. Which tool fits?",
      options: [
        {
          id: "A",
          text: "Microsoft Entra sign-in logs",
          rationale:
            "Sign-in logs show authentication, not activities on labeled files.",
        },
        {
          id: "B",
          text: "Activity explorer in Microsoft Purview",
          rationale:
            "Correct. Activity explorer shows label and DLP related activities across locations.",
        },
        {
          id: "C",
          text: "The Microsoft 365 message center",
          rationale: "The message center announces service changes.",
        },
        {
          id: "D",
          text: "SharePoint storage metrics",
          rationale: "Storage metrics show space usage only.",
        },
      ],
      answer: "B",
      explanation:
        "Content explorer shows where sensitive and labeled items are; activity explorer shows what happens to them.",
      reference: REF,
    },
    {
      id: "sc401-12",
      domain: "d3",
      objective: "Manage risks, alerts, and activities",
      difficulty: "intermediate",
      question:
        "DLP alerts are generated but nobody reviews them, and serious incidents are missed. What should the administrator do?",
      options: [
        {
          id: "A",
          text: "Disable alerts to reduce noise",
          rationale: "Disabling alerts hides incidents.",
        },
        {
          id: "B",
          text: "Delete the DLP policies",
          rationale: "Removing policies removes protection.",
        },
        {
          id: "C",
          text: "Configure alert severity and thresholds, assign owners and triage alerts regularly in the DLP alerts dashboard",
          rationale:
            "Correct. Alerts only help if they are tuned and handled through a defined process.",
        },
        {
          id: "D",
          text: "Export alerts to a printer monthly",
          rationale: "Monthly paper review is too slow and impractical.",
        },
      ],
      answer: "C",
      explanation:
        "Alerts can also flow into Microsoft Defender XDR so security teams see them alongside other incidents.",
      reference: REF,
    },
  ],
};
