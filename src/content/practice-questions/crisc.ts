import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISACA CRISC sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISACA: CRISC exam content outline",
  url: "https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline",
};

export const criscQuestions: PracticeQuestionSet = {
  slug: "crisc",
  intro:
    "12 original CRISC practice questions across the four domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CRISC Practice Questions with Answers (2026)",
    description:
      "12 free, original CRISC practice questions on risk governance, risk assessment, risk response and reporting, and technology and security.",
  },
  questions: [
    {
      id: "crisc-01",
      domain: "d1",
      objective: "Risk Governance",
      difficulty: "intermediate",
      question:
        "Who should be accountable for deciding whether a specific IT risk is accepted?",
      options: [
        {
          id: "A",
          text: "The risk owner with the appropriate authority",
          rationale:
            "Correct. Risk owners are accountable for risk decisions within their authority.",
        },
        {
          id: "B",
          text: "The IT help desk",
          rationale: "The help desk has no authority over risk decisions.",
        },
        {
          id: "C",
          text: "The external auditor",
          rationale: "Auditors provide assurance and must remain independent.",
        },
        {
          id: "D",
          text: "The vendor of the affected system",
          rationale: "Vendors do not own the organization's risk.",
        },
      ],
      answer: "A",
      explanation:
        "Accepting risk beyond the risk owner's authority must be escalated.",
      reference: REF,
    },
    {
      id: "crisc-02",
      domain: "d1",
      objective: "Risk Governance",
      difficulty: "intermediate",
      question:
        "What is the main purpose of defining the organization's risk appetite?",
      options: [
        {
          id: "A",
          text: "To list every technical vulnerability",
          rationale: "Vulnerability lists are an input, not the appetite.",
        },
        {
          id: "B",
          text: "To set the IT budget",
          rationale: "The budget is related but not the purpose.",
        },
        {
          id: "C",
          text: "To eliminate all risk",
          rationale: "Eliminating all risk is neither possible nor desirable.",
        },
        {
          id: "D",
          text: "To guide decisions on how much risk the organization is willing to take in pursuit of its objectives",
          rationale:
            "Correct. Risk appetite guides risk-taking and response decisions.",
        },
      ],
      answer: "D",
      explanation:
        "Risk tolerance defines acceptable variation around the appetite.",
      reference: REF,
    },
    {
      id: "crisc-03",
      domain: "d1",
      objective: "Organizational Governance",
      difficulty: "foundation",
      question:
        "Which factor should most influence the design of an IT risk management program?",
      options: [
        {
          id: "A",
          text: "The preferences of the newest employee",
          rationale: "Individual preferences do not drive program design.",
        },
        {
          id: "B",
          text: "The latest security product on the market",
          rationale: "Products should follow requirements, not lead them.",
        },
        {
          id: "C",
          text: "The organization's business objectives and strategy",
          rationale:
            "Correct. Risk management exists to support business objectives.",
        },
        {
          id: "D",
          text: "The number of servers",
          rationale: "Asset counts are inputs, not the main driver.",
        },
      ],
      answer: "C",
      explanation:
        "Alignment with strategy is a recurring theme in CRISC answers.",
      reference: REF,
    },
    {
      id: "crisc-04",
      domain: "d2",
      objective: "Risk Identification",
      difficulty: "intermediate",
      question:
        "A company plans to move its customer database to a new cloud provider. What should the risk practitioner do first?",
      options: [
        {
          id: "A",
          text: "Sign the contract immediately",
          rationale: "Risks should be understood before committing.",
        },
        {
          id: "B",
          text: "Implement encryption on all files",
          rationale: "Controls come after the risks are identified.",
        },
        {
          id: "C",
          text: "Report the residual risk to the board",
          rationale:
            "Residual risk is known only after assessment and response.",
        },
        {
          id: "D",
          text: "Identify risks associated with the change, including third-party risks",
          rationale: "Correct. Risk identification is the first step.",
        },
      ],
      answer: "D",
      explanation:
        "Third-party risk assessment is part of identification for outsourcing.",
      reference: REF,
    },
    {
      id: "crisc-05",
      domain: "d2",
      objective: "Risk Analysis",
      difficulty: "intermediate",
      question: "What is inherent risk?",
      options: [
        {
          id: "A",
          text: "The level of risk before considering existing controls",
          rationale:
            "Correct. Inherent risk exists before controls are applied.",
        },
        {
          id: "B",
          text: "The level of risk after controls",
          rationale: "This is residual risk.",
        },
        {
          id: "C",
          text: "The risk the organization is willing to accept",
          rationale: "This is risk appetite.",
        },
        {
          id: "D",
          text: "The risk transferred to an insurer",
          rationale: "This describes transferred risk.",
        },
      ],
      answer: "A",
      explanation:
        "Comparing inherent and residual risk shows the effect of controls.",
      reference: REF,
    },
    {
      id: "crisc-06",
      domain: "d2",
      objective: "Risk Analysis",
      difficulty: "advanced",
      question:
        "Two risks have the same expected annual loss. One has high likelihood and low impact, the other low likelihood and catastrophic impact. What should the risk practitioner consider?",
      options: [
        {
          id: "A",
          text: "They are identical and need no further analysis",
          rationale:
            "Same expected loss can hide very different risk profiles.",
        },
        {
          id: "B",
          text: "Whether the catastrophic impact exceeds the organization's risk capacity or tolerance",
          rationale:
            "Correct. Impact beyond capacity may require a response regardless of expected loss.",
        },
        {
          id: "C",
          text: "Only the high-likelihood risk matters",
          rationale:
            "Low-likelihood, high-impact risks can threaten the organization.",
        },
        {
          id: "D",
          text: "Ignore both because expected loss is equal",
          rationale: "Equal expected loss does not mean acceptable.",
        },
      ],
      answer: "B",
      explanation:
        "Quantitative averages should be complemented by scenario and impact analysis.",
      reference: REF,
    },
    {
      id: "crisc-07",
      domain: "d3",
      objective: "Risk Response",
      difficulty: "intermediate",
      question:
        "After applying controls, residual risk is still above the risk appetite. What should happen next?",
      options: [
        {
          id: "A",
          text: "Hide the result from management",
          rationale: "Risk must be reported transparently.",
        },
        {
          id: "B",
          text: "Consider additional responses or escalate for a risk acceptance decision at the right level",
          rationale:
            "Correct. Residual risk above appetite needs further treatment or formal acceptance by an authorized person.",
        },
        {
          id: "C",
          text: "Remove all existing controls",
          rationale: "This increases risk.",
        },
        {
          id: "D",
          text: "Close the risk in the register",
          rationale: "The risk remains open.",
        },
      ],
      answer: "B",
      explanation:
        "Escalation ensures decisions are made by people with sufficient authority.",
      reference: REF,
    },
    {
      id: "crisc-08",
      domain: "d3",
      objective: "Control Design and Implementation",
      difficulty: "intermediate",
      question:
        "What is the best way to determine whether a newly implemented control is effective?",
      options: [
        {
          id: "A",
          text: "Ask the vendor whether it works",
          rationale: "Vendor assurance alone is not evidence of effectiveness.",
        },
        {
          id: "B",
          text: "Assume it works because it was expensive",
          rationale: "Cost does not prove effectiveness.",
        },
        {
          id: "C",
          text: "Test the control and monitor whether it reduces the risk as intended",
          rationale:
            "Correct. Testing and monitoring provide evidence of effectiveness.",
        },
        {
          id: "D",
          text: "Wait for an incident",
          rationale: "Waiting for incidents is reactive.",
        },
      ],
      answer: "C",
      explanation: "Key control indicators can support ongoing monitoring.",
      reference: REF,
    },
    {
      id: "crisc-09",
      domain: "d3",
      objective: "Risk Monitoring and Reporting",
      difficulty: "intermediate",
      question: "Which metric is a key risk indicator (KRI)?",
      options: [
        {
          id: "A",
          text: "Number of help desk tickets closed per day",
          rationale: "This is a performance metric.",
        },
        {
          id: "B",
          text: "Number of employees in the IT department",
          rationale: "This does not indicate risk exposure.",
        },
        {
          id: "C",
          text: "Total annual IT budget",
          rationale: "This is a financial metric.",
        },
        {
          id: "D",
          text: "Increasing number of critical systems with overdue security patches",
          rationale: "Correct. It signals a rising likelihood of a risk event.",
        },
      ],
      answer: "D",
      explanation:
        "Good KRIs are predictive and linked to specific risks and thresholds.",
      reference: REF,
    },
    {
      id: "crisc-10",
      domain: "d3",
      objective: "Risk Monitoring and Reporting",
      difficulty: "foundation",
      question: "What is the main purpose of a risk register?",
      options: [
        {
          id: "A",
          text: "To record identified risks with owners, ratings, responses and status",
          rationale:
            "Correct. The register is the central record for tracking risks.",
        },
        {
          id: "B",
          text: "To store user passwords",
          rationale: "Passwords never belong in a risk register.",
        },
        {
          id: "C",
          text: "To replace the business continuity plan",
          rationale: "The register does not replace continuity planning.",
        },
        {
          id: "D",
          text: "To list employee holidays",
          rationale: "This is unrelated.",
        },
      ],
      answer: "A",
      explanation: "The register should be updated regularly.",
      reference: REF,
    },
    {
      id: "crisc-11",
      domain: "d4",
      objective: "Information Security Principles",
      difficulty: "foundation",
      question:
        "Which principle limits users to only the access they need to perform their job?",
      options: [
        {
          id: "A",
          text: "Defense in depth",
          rationale: "Defense in depth layers controls.",
        },
        {
          id: "B",
          text: "Least privilege",
          rationale: "Correct. Least privilege grants only necessary access.",
        },
        {
          id: "C",
          text: "Separation of networks",
          rationale: "This describes network segmentation.",
        },
        {
          id: "D",
          text: "Availability",
          rationale:
            "Availability is a security objective, not an access principle.",
        },
      ],
      answer: "B",
      explanation: "Regular access reviews help maintain least privilege.",
      reference: REF,
    },
    {
      id: "crisc-12",
      domain: "d4",
      objective: "Technology and Security",
      difficulty: "intermediate",
      question:
        "An organization relies on an end-of-life operating system that no longer receives security patches. What is the best risk-based action?",
      options: [
        {
          id: "A",
          text: "Ignore it because it still works",
          rationale: "Unpatched systems are a growing risk.",
        },
        {
          id: "B",
          text: "Delete all data on the system immediately",
          rationale: "This may disrupt business without analysis.",
        },
        {
          id: "C",
          text: "Assess the risk and implement a response such as upgrade, isolation or compensating controls, with an owner and timeline",
          rationale: "Correct. The response should be risk-based and owned.",
        },
        {
          id: "D",
          text: "Publish the system details on the website",
          rationale: "This increases risk.",
        },
      ],
      answer: "C",
      explanation: "Compensating controls can reduce risk until replacement.",
      reference: REF,
    },
  ],
};
