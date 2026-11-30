import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISACA CISM sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISACA: CISM exam content outline",
  url: "https://www.isaca.org/credentialing/cism/cism-exam-content-outline",
};

export const cismQuestions: PracticeQuestionSet = {
  slug: "cism",
  intro:
    "12 original CISM practice questions across the four domains of the current content outline, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CISM Practice Questions with Answers & Explanations (2026)",
    description:
      "12 free, original CISM practice questions on governance, risk management, the security program and incident management, each fully explained.",
  },
  questions: [
    {
      id: "cism-01",
      domain: "d1",
      objective: "Information Security Governance",
      difficulty: "foundation",
      question:
        "What should primarily drive an organization's information security strategy?",
      options: [
        {
          id: "A",
          text: "The latest security products on the market",
          rationale: "Products support a strategy but should not drive it.",
        },
        {
          id: "B",
          text: "Business objectives and the organization's risk appetite",
          rationale:
            "Correct. Security strategy must support business goals within acceptable risk.",
        },
        {
          id: "C",
          text: "The preferences of the IT department",
          rationale: "IT preferences alone do not reflect business needs.",
        },
        {
          id: "D",
          text: "Last year's security budget",
          rationale: "Budget is a constraint, not a driver of strategy.",
        },
      ],
      answer: "B",
      explanation:
        "Senior management support depends on showing how security enables business objectives.",
      reference: REF,
    },
    {
      id: "cism-02",
      domain: "d1",
      objective: "Information Security Governance",
      difficulty: "intermediate",
      question:
        "Senior management asks whether the security program is effective. What is the best way to answer?",
      options: [
        {
          id: "A",
          text: "Report the number of firewall rules",
          rationale:
            "Technical counts do not show business-relevant effectiveness.",
        },
        {
          id: "B",
          text: "List all purchased security tools",
          rationale: "Tools are inputs, not results.",
        },
        {
          id: "C",
          text: "Report metrics aligned to business objectives and risk, such as trends in key risk indicators",
          rationale:
            "Correct. Meaningful metrics show whether security supports the business.",
        },
        {
          id: "D",
          text: "Say that no incidents happened this year",
          rationale:
            "The absence of known incidents is not proof of effectiveness.",
        },
      ],
      answer: "C",
      explanation:
        "Good security metrics are relevant to the audience, measurable and tied to objectives.",
      reference: REF,
    },
    {
      id: "cism-03",
      domain: "d2",
      objective: "Information Security Risk Management",
      difficulty: "intermediate",
      question:
        "A risk assessment shows that a risk exceeds the organization's risk appetite. Who should decide how to treat it?",
      options: [
        {
          id: "A",
          text: "The risk owner, with management approval in line with the risk appetite",
          rationale:
            "Correct. Risk owners are accountable for deciding risk treatment.",
        },
        {
          id: "B",
          text: "The security analyst who found it",
          rationale:
            "Analysts identify and report risks; they do not own business risk decisions.",
        },
        {
          id: "C",
          text: "The external auditor",
          rationale: "Auditors provide assurance and must stay independent.",
        },
        {
          id: "D",
          text: "Nobody, because it is already documented",
          rationale: "Documentation does not treat the risk.",
        },
      ],
      answer: "A",
      explanation:
        "The security manager advises on treatment options; the business decides.",
      reference: REF,
    },
    {
      id: "cism-04",
      domain: "d2",
      objective: "Information Security Risk Management",
      difficulty: "intermediate",
      question:
        "The cost of a control is higher than the potential loss it would prevent. What is usually the most appropriate decision?",
      options: [
        {
          id: "A",
          text: "Implement the control anyway",
          rationale:
            "Spending more than the potential loss is usually not justified.",
        },
        {
          id: "B",
          text: "Ignore the risk and not document it",
          rationale: "Unrecorded risks cannot be monitored.",
        },
        {
          id: "C",
          text: "Consider accepting the risk formally or choosing a cheaper treatment option",
          rationale:
            "Correct. Risk treatment should be cost-effective and decisions documented.",
        },
        {
          id: "D",
          text: "Transfer all security to the vendor",
          rationale:
            "Transfer is not always possible and does not remove accountability.",
        },
      ],
      answer: "C",
      explanation:
        "Accepted risks must stay within risk appetite and be reviewed regularly.",
      reference: REF,
    },
    {
      id: "cism-05",
      domain: "d3",
      objective: "Information Security Program",
      difficulty: "foundation",
      question:
        "What is the first step when building an information security program?",
      options: [
        {
          id: "A",
          text: "Defining the program's objectives and scope based on business requirements and the current state",
          rationale:
            "Correct. Clear objectives and a gap analysis guide the program.",
        },
        {
          id: "B",
          text: "Buying a SIEM",
          rationale: "Tools come after requirements are understood.",
        },
        {
          id: "C",
          text: "Hiring a penetration testing team",
          rationale: "Testing comes later in the program.",
        },
        {
          id: "D",
          text: "Writing firewall rules",
          rationale: "Technical controls follow from requirements.",
        },
      ],
      answer: "A",
      explanation:
        "A roadmap then closes the gap between the current and desired state.",
      reference: REF,
    },
    {
      id: "cism-06",
      domain: "d3",
      objective: "Information Security Program",
      difficulty: "intermediate",
      question:
        "Employees often fall for phishing simulations despite annual training. What is the best program improvement?",
      options: [
        {
          id: "A",
          text: "Stop the simulations",
          rationale: "Removing simulations removes useful measurement.",
        },
        {
          id: "B",
          text: "Punish every employee who clicks",
          rationale: "Punishment alone tends to reduce reporting.",
        },
        {
          id: "C",
          text: "Replace training with a new firewall",
          rationale: "Firewalls do not address user behavior.",
        },
        {
          id: "D",
          text: "Provide ongoing, targeted awareness activities and measure improvement over time",
          rationale:
            "Correct. Continuous, relevant awareness work changes behavior better than once-a-year training.",
        },
      ],
      answer: "D",
      explanation:
        "Encouraging reporting of suspicious emails is as important as reducing clicks.",
      reference: REF,
    },
    {
      id: "cism-07",
      domain: "d3",
      objective: "Information Security Program",
      difficulty: "intermediate",
      question:
        "A business unit wants to adopt a new cloud service quickly. What should the security manager ensure?",
      options: [
        {
          id: "A",
          text: "Security requirements and a risk assessment are part of the selection, and contracts include security obligations",
          rationale:
            "Correct. Security is built into acquisition and third-party management.",
        },
        {
          id: "B",
          text: "The service is blocked permanently",
          rationale:
            "Blocking without assessment may hinder the business unnecessarily.",
        },
        {
          id: "C",
          text: "The business unit decides alone without security input",
          rationale: "This ignores third-party risk.",
        },
        {
          id: "D",
          text: "Only the price is considered",
          rationale: "Price alone ignores security risk.",
        },
      ],
      answer: "A",
      explanation:
        "Third-party risk management continues after selection with monitoring and reviews.",
      reference: REF,
    },
    {
      id: "cism-08",
      domain: "d3",
      objective: "Information Security Program",
      difficulty: "foundation",
      question:
        "Why should security policies be approved by senior management?",
      options: [
        {
          id: "A",
          text: "Because senior management writes all technical procedures",
          rationale: "Procedures are usually written by specialists.",
        },
        {
          id: "B",
          text: "To reduce the number of policies",
          rationale: "Approval does not reduce the number of policies.",
        },
        {
          id: "C",
          text: "Because auditors require it for every document",
          rationale:
            "Approval matters mainly for policy authority, not for every document.",
        },
        {
          id: "D",
          text: "To show commitment and give the policies authority across the organization",
          rationale:
            "Correct. Management approval makes policies binding and signals support.",
        },
      ],
      answer: "D",
      explanation:
        "Standards, procedures and guidelines then translate policies into specific requirements.",
      reference: REF,
    },
    {
      id: "cism-09",
      domain: "d4",
      objective: "Incident Management",
      difficulty: "foundation",
      question:
        "What should be done first when developing an incident response capability?",
      options: [
        {
          id: "A",
          text: "Buy forensic tools",
          rationale: "Tools support a plan but come after defining it.",
        },
        {
          id: "B",
          text: "Wait for the first major incident",
          rationale: "A reactive approach leads to confusion and damage.",
        },
        {
          id: "C",
          text: "Develop an incident response plan with roles, procedures and escalation paths",
          rationale:
            "Correct. A documented plan is the foundation of incident response.",
        },
        {
          id: "D",
          text: "Disable all logging to reduce noise",
          rationale: "Logging is essential for detection.",
        },
      ],
      answer: "C",
      explanation: "The plan should be tested and updated regularly.",
      reference: REF,
    },
    {
      id: "cism-10",
      domain: "d4",
      objective: "Incident Management",
      difficulty: "intermediate",
      question: "What is the main purpose of a business impact analysis (BIA)?",
      options: [
        {
          id: "A",
          text: "To list all IT assets",
          rationale: "An inventory supports the BIA but is not its purpose.",
        },
        {
          id: "B",
          text: "To identify critical business processes and the impact of their disruption, including recovery priorities",
          rationale:
            "Correct. The BIA sets recovery objectives and priorities.",
        },
        {
          id: "C",
          text: "To test firewall rules",
          rationale: "Firewall testing is a technical activity.",
        },
        {
          id: "D",
          text: "To calculate employee bonuses",
          rationale: "This has nothing to do with a BIA.",
        },
      ],
      answer: "B",
      explanation:
        "BIA results drive recovery time and recovery point objectives for continuity planning.",
      reference: REF,
    },
    {
      id: "cism-11",
      domain: "d4",
      objective: "Incident Management",
      difficulty: "intermediate",
      question:
        "During an incident, the team must decide which systems to restore first. What should guide this decision?",
      options: [
        {
          id: "A",
          text: "The order in which systems were installed",
          rationale: "Installation order does not reflect business priority.",
        },
        {
          id: "B",
          text: "The recovery priorities defined by the business impact analysis",
          rationale:
            "Correct. The BIA defines which processes and systems are most critical.",
        },
        {
          id: "C",
          text: "The preferences of the system administrators",
          rationale: "Personal preferences do not reflect business needs.",
        },
        {
          id: "D",
          text: "Alphabetical order of server names",
          rationale: "This is arbitrary.",
        },
      ],
      answer: "B",
      explanation:
        "Restoring systems in business priority order limits the overall impact.",
      reference: REF,
    },
    {
      id: "cism-12",
      domain: "d4",
      objective: "Incident Management",
      difficulty: "intermediate",
      question:
        "After a major incident is resolved, what is the most important next activity?",
      options: [
        {
          id: "A",
          text: "Close the ticket and move on",
          rationale: "This loses the opportunity to improve.",
        },
        {
          id: "B",
          text: "Blame the responsible team publicly",
          rationale: "Blame discourages honest reporting.",
        },
        {
          id: "C",
          text: "Delete incident records to save space",
          rationale: "Records may be needed for legal or regulatory reasons.",
        },
        {
          id: "D",
          text: "Conduct a post-incident review and update plans, controls and training",
          rationale:
            "Correct. Lessons learned improve future prevention and response.",
        },
      ],
      answer: "D",
      explanation:
        "Findings should be tracked to completion and reported to management.",
      reference: REF,
    },
  ],
};
