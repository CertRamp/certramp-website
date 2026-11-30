import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PECB ISO/IEC 27001 Lead Implementer sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "PECB: ISO/IEC 27001 Lead Implementer",
  url: "https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001/iso-iec-27001-lead-implementer",
};

export const iso27001LeadImplementerQuestions: PracticeQuestionSet = {
  slug: "iso-27001-lead-implementer",
  intro:
    "12 original ISO/IEC 27001 Lead Implementer practice questions across the seven PECB competency domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "ISO 27001 Lead Implementer Practice Questions (2026)",
    description:
      "12 free, original ISO/IEC 27001 Lead Implementer practice questions on ISMS scope, risk treatment, SoA, controls, internal audit and improvement.",
  },
  questions: [
    {
      id: "iso27li-01",
      domain: "d1",
      objective: "Fundamental principles and concepts of an ISMS",
      difficulty: "foundation",
      question:
        "What are the three core properties of information that information security aims to preserve?",
      options: [
        {
          id: "A",
          text: "Privacy, legality and ethics",
          rationale: "These are related but not the core triad.",
        },
        {
          id: "B",
          text: "Speed, cost and quality",
          rationale: "These are project constraints.",
        },
        {
          id: "C",
          text: "Confidentiality, integrity and availability",
          rationale:
            "Correct. These are the core properties preserved by an ISMS.",
        },
        {
          id: "D",
          text: "Authentication, authorization and accounting",
          rationale: "These are access control concepts.",
        },
      ],
      answer: "C",
      explanation: "An ISMS manages risks to these properties systematically.",
      reference: REF,
    },
    {
      id: "iso27li-02",
      domain: "d1",
      objective: "Fundamental principles and concepts of an ISMS",
      difficulty: "intermediate",
      question:
        "What is the main idea behind an ISMS according to ISO/IEC 27001?",
      options: [
        {
          id: "A",
          text: "Buying as many security tools as possible",
          rationale: "Tools alone do not make a management system.",
        },
        {
          id: "B",
          text: "A systematic, risk-based approach to managing information security as part of the organization's processes",
          rationale: "Correct. An ISMS is a management system driven by risk.",
        },
        {
          id: "C",
          text: "Implementing every Annex A control without exception",
          rationale: "Controls are selected based on risk.",
        },
        {
          id: "D",
          text: "Leaving security only to the IT department",
          rationale: "An ISMS involves the whole organization.",
        },
      ],
      answer: "B",
      explanation: "The ISMS follows the plan-do-check-act cycle.",
      reference: REF,
    },
    {
      id: "iso27li-03",
      domain: "d2",
      objective: "ISMS requirements",
      difficulty: "intermediate",
      question:
        "Which clause of ISO/IEC 27001 requires the organization to determine internal and external issues and the needs of interested parties?",
      options: [
        {
          id: "A",
          text: "Clause 10, Improvement",
          rationale:
            "Clause 10 covers nonconformity and continual improvement.",
        },
        {
          id: "B",
          text: "Clause 9, Performance evaluation",
          rationale: "Clause 9 covers monitoring, audit and review.",
        },
        {
          id: "C",
          text: "Clause 4, Context of the organization",
          rationale:
            "Correct. Clause 4 covers context, interested parties and scope.",
        },
        {
          id: "D",
          text: "Annex A",
          rationale: "Annex A lists reference controls.",
        },
      ],
      answer: "C",
      explanation: "The context determines the scope of the ISMS.",
      reference: REF,
    },
    {
      id: "iso27li-04",
      domain: "d2",
      objective: "ISMS requirements",
      difficulty: "foundation",
      question: "Who must demonstrate leadership and commitment to the ISMS?",
      options: [
        {
          id: "A",
          text: "Only the IT administrator",
          rationale: "Leadership is required from top management.",
        },
        {
          id: "B",
          text: "External auditors",
          rationale: "Auditors assess, they do not lead.",
        },
        {
          id: "C",
          text: "Suppliers",
          rationale:
            "Suppliers are interested parties, not leaders of the ISMS.",
        },
        {
          id: "D",
          text: "Top management",
          rationale:
            "Correct. Clause 5 requires top management to lead and commit to the ISMS.",
        },
      ],
      answer: "D",
      explanation:
        "This includes establishing the policy and assigning roles and responsibilities.",
      reference: REF,
    },
    {
      id: "iso27li-05",
      domain: "d3",
      objective: "Planning of an ISMS implementation",
      difficulty: "intermediate",
      question:
        "An organization defines the ISMS scope. What must the scope document consider?",
      options: [
        {
          id: "A",
          text: "Internal and external issues, requirements of interested parties and interfaces and dependencies",
          rationale: "Correct. ISO/IEC 27001 requires these to be considered.",
        },
        {
          id: "B",
          text: "Only the IT department's budget",
          rationale: "The scope is not defined by budget alone.",
        },
        {
          id: "C",
          text: "The number of employees' cars",
          rationale: "This is irrelevant.",
        },
        {
          id: "D",
          text: "Only the locations of printers",
          rationale: "This is too narrow.",
        },
      ],
      answer: "A",
      explanation: "The scope must be documented and available.",
      reference: REF,
    },
    {
      id: "iso27li-06",
      domain: "d3",
      objective: "Planning of an ISMS implementation",
      difficulty: "intermediate",
      question:
        "After assessing risks, the organization decides how to treat them. What document lists the necessary controls and justifies inclusions and exclusions of Annex A controls?",
      options: [
        {
          id: "A",
          text: "The risk register only",
          rationale:
            "The register lists risks; it does not justify Annex A selection.",
        },
        {
          id: "B",
          text: "The Statement of Applicability (SoA)",
          rationale:
            "Correct. The SoA lists controls with justification and implementation status.",
        },
        {
          id: "C",
          text: "The audit report",
          rationale: "Audit reports record audit findings.",
        },
        {
          id: "D",
          text: "The organization chart",
          rationale: "This shows structure, not controls.",
        },
      ],
      answer: "B",
      explanation: "The SoA links risk treatment to the selected controls.",
      reference: REF,
    },
    {
      id: "iso27li-07",
      domain: "d3",
      objective: "Planning of an ISMS implementation",
      difficulty: "intermediate",
      question:
        "A risk is assessed as above the organization's risk acceptance criteria. Which is NOT a valid risk treatment option?",
      options: [
        {
          id: "A",
          text: "Modify the risk by applying controls",
          rationale: "This is valid.",
        },
        {
          id: "B",
          text: "Share the risk, for example through insurance",
          rationale: "This is valid.",
        },
        {
          id: "C",
          text: "Avoid the risk by stopping the activity",
          rationale: "This is valid.",
        },
        {
          id: "D",
          text: "Ignore the risk without documenting a decision",
          rationale:
            "Correct. Ignoring a risk without a documented decision is not a treatment option.",
        },
      ],
      answer: "D",
      explanation:
        "Retaining a risk is valid only as an informed, documented decision by the risk owner.",
      reference: REF,
    },
    {
      id: "iso27li-08",
      domain: "d4",
      objective: "Implementation of an ISMS",
      difficulty: "intermediate",
      question:
        "Employees keep falling for phishing emails. Which implementation activity addresses this most directly?",
      options: [
        {
          id: "A",
          text: "Awareness and training on information security",
          rationale:
            "Correct. Competence and awareness are ISMS requirements and reduce human risk.",
        },
        {
          id: "B",
          text: "Removing all email accounts",
          rationale: "This is disproportionate.",
        },
        {
          id: "C",
          text: "Changing the ISMS scope",
          rationale: "Scope changes do not address behavior.",
        },
        {
          id: "D",
          text: "Skipping the management review",
          rationale: "This does not help.",
        },
      ],
      answer: "A",
      explanation: "Effectiveness of awareness activities should be evaluated.",
      reference: REF,
    },
    {
      id: "iso27li-09",
      domain: "d4",
      objective: "Implementation of an ISMS",
      difficulty: "foundation",
      question:
        "Which document should communicate management's direction and commitment to information security to all employees?",
      options: [
        {
          id: "A",
          text: "The information security policy",
          rationale: "Correct. The policy states direction and commitments.",
        },
        {
          id: "B",
          text: "A server configuration file",
          rationale: "This is a technical artifact.",
        },
        {
          id: "C",
          text: "An internal audit checklist",
          rationale: "This is an audit tool.",
        },
        {
          id: "D",
          text: "A supplier invoice",
          rationale: "This is unrelated.",
        },
      ],
      answer: "A",
      explanation:
        "The policy must be communicated and available to interested parties as appropriate.",
      reference: REF,
    },
    {
      id: "iso27li-10",
      domain: "d5",
      objective: "Monitoring and measurement of an ISMS",
      difficulty: "intermediate",
      question: "What is the purpose of internal audits in an ISMS?",
      options: [
        {
          id: "A",
          text: "To replace the certification audit",
          rationale: "Internal audits do not replace external certification.",
        },
        {
          id: "B",
          text: "To provide information on whether the ISMS conforms to requirements and is effectively implemented",
          rationale:
            "Correct. Internal audits check conformity and effectiveness.",
        },
        {
          id: "C",
          text: "To punish employees",
          rationale: "Audits are about the system, not punishment.",
        },
        {
          id: "D",
          text: "To write the security policy",
          rationale: "The policy is set by top management.",
        },
      ],
      answer: "B",
      explanation:
        "Internal audits must be planned and performed by objective, impartial auditors.",
      reference: REF,
    },
    {
      id: "iso27li-11",
      domain: "d6",
      objective: "Continual improvement of an ISMS",
      difficulty: "intermediate",
      question:
        "An internal audit finds a nonconformity. Besides fixing the immediate problem, what must the organization do?",
      options: [
        {
          id: "A",
          text: "Hide the finding until the external audit",
          rationale: "Concealment violates the standard.",
        },
        {
          id: "B",
          text: "Nothing more once it is fixed",
          rationale: "Root causes must be addressed.",
        },
        {
          id: "C",
          text: "Determine the cause and take corrective action to prevent recurrence",
          rationale: "Correct. Corrective action addresses root causes.",
        },
        {
          id: "D",
          text: "Change auditors",
          rationale: "This does not fix the problem.",
        },
      ],
      answer: "C",
      explanation:
        "A correction fixes the immediate issue; a corrective action prevents it from happening again.",
      reference: REF,
    },
    {
      id: "iso27li-12",
      domain: "d7",
      objective: "Preparation for an ISMS certification audit",
      difficulty: "intermediate",
      question:
        "What should an organization have completed before the certification audit?",
      options: [
        {
          id: "A",
          text: "Only the purchase of security tools",
          rationale: "Tools are not a certification requirement.",
        },
        {
          id: "B",
          text: "Nothing; the auditor builds the ISMS",
          rationale: "Auditors do not implement the ISMS.",
        },
        {
          id: "C",
          text: "Removing all documented information",
          rationale: "Documented information is required.",
        },
        {
          id: "D",
          text: "At least one cycle of internal audit and management review, with documented results",
          rationale:
            "Correct. Certification bodies expect evidence that the ISMS operates.",
        },
      ],
      answer: "D",
      explanation:
        "The certification audit usually has two stages: documentation review and implementation assessment.",
      reference: REF,
    },
  ],
};
