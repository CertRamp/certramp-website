import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PMI-RMP sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "PMI: PMI-RMP certification",
  url: "https://www.pmi.org/certifications/risk-management-rmp",
};

export const pmiRmpQuestions: PracticeQuestionSet = {
  slug: "pmi-rmp",
  intro:
    "12 original PMI-RMP practice questions across all five domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "PMI-RMP Practice Questions with Answers (2026)",
    description:
      "12 free, original PMI-RMP practice questions on risk planning, identification, analysis, response and monitoring, each fully explained.",
  },
  questions: [
    {
      id: "pmirmp-01",
      domain: "d1",
      objective: "Risk Strategy and Planning",
      difficulty: "foundation",
      question:
        "Which document defines how risk management will be structured and performed on a project?",
      options: [
        {
          id: "A",
          text: "The risk management plan",
          rationale:
            "Correct. It defines methodology, roles, budget, timing and risk categories.",
        },
        {
          id: "B",
          text: "The issue log",
          rationale: "The issue log tracks current problems.",
        },
        {
          id: "C",
          text: "The lessons learned register",
          rationale: "It records lessons, not the approach.",
        },
        {
          id: "D",
          text: "The project charter only",
          rationale: "The charter authorizes the project.",
        },
      ],
      answer: "A",
      explanation: "The plan also defines probability and impact scales.",
      reference: REF,
    },
    {
      id: "pmirmp-02",
      domain: "d1",
      objective: "Risk Strategy and Planning",
      difficulty: "intermediate",
      question:
        "Stakeholders disagree on how much schedule risk is acceptable. What should the risk manager establish?",
      options: [
        {
          id: "A",
          text: "A list of all project tasks",
          rationale: "Tasks do not define acceptable risk.",
        },
        {
          id: "B",
          text: "Agreed risk thresholds based on stakeholder risk appetite",
          rationale:
            "Correct. Thresholds define acceptable levels of risk exposure.",
        },
        {
          id: "C",
          text: "A new project manager",
          rationale: "This does not resolve the question.",
        },
        {
          id: "D",
          text: "A fixed answer from the risk manager alone",
          rationale: "Thresholds should reflect stakeholder appetite.",
        },
      ],
      answer: "B",
      explanation: "Thresholds guide prioritization and escalation.",
      reference: REF,
    },
    {
      id: "pmirmp-03",
      domain: "d1",
      objective: "Risk Strategy and Planning",
      difficulty: "intermediate",
      question:
        "A project uses an agile approach. How is risk management best integrated?",
      options: [
        {
          id: "A",
          text: "Only once at project start",
          rationale: "Risk should be revisited continuously.",
        },
        {
          id: "B",
          text: "Only by the sponsor",
          rationale: "The team should be involved.",
        },
        {
          id: "C",
          text: "Regularly in iteration planning, reviews and retrospectives, with risks visible in the backlog",
          rationale: "Correct. Agile integrates risk into regular events.",
        },
        {
          id: "D",
          text: "It is not needed in agile",
          rationale: "Agile still manages risk.",
        },
      ],
      answer: "C",
      explanation:
        "Prioritizing risky items early is a common agile risk response.",
      reference: REF,
    },
    {
      id: "pmirmp-04",
      domain: "d2",
      objective: "Risk Identification",
      difficulty: "foundation",
      question: "Which statement is a well-written risk description?",
      options: [
        {
          id: "A",
          text: "The project might fail",
          rationale: "This is too vague.",
        },
        {
          id: "B",
          text: "The vendor is bad",
          rationale: "This is an opinion, not a risk.",
        },
        {
          id: "C",
          text: "We had a server outage yesterday",
          rationale: "This is an issue that already happened.",
        },
        {
          id: "D",
          text: "Because the vendor has limited staff, delivery of the component may be delayed, which would delay system testing",
          rationale: "Correct. Cause, risk and effect are clearly stated.",
        },
      ],
      answer: "D",
      explanation:
        "Cause-risk-effect statements support analysis and response.",
      reference: REF,
    },
    {
      id: "pmirmp-05",
      domain: "d2",
      objective: "Risk Identification",
      difficulty: "intermediate",
      question:
        "Which technique gathers anonymous expert opinions in several rounds until they converge?",
      options: [
        {
          id: "A",
          text: "Delphi technique",
          rationale:
            "Correct. Delphi uses anonymous rounds to reach consensus.",
        },
        {
          id: "B",
          text: "Monte Carlo simulation",
          rationale: "This is a quantitative analysis technique.",
        },
        {
          id: "C",
          text: "Earned value analysis",
          rationale: "This measures performance.",
        },
        {
          id: "D",
          text: "Pareto chart",
          rationale: "This shows frequency of causes.",
        },
      ],
      answer: "A",
      explanation: "Anonymity reduces bias from dominant participants.",
      reference: REF,
    },
    {
      id: "pmirmp-06",
      domain: "d3",
      objective: "Risk Analysis",
      difficulty: "intermediate",
      question:
        "A risk has a 20% probability and an impact of 50,000 euros. What is its expected monetary value?",
      options: [
        {
          id: "A",
          text: "50,000 euros",
          rationale: "This is the full impact.",
        },
        {
          id: "B",
          text: "10,000 euros",
          rationale: "Correct. 0.20 × 50,000 = 10,000.",
        },
        {
          id: "C",
          text: "250,000 euros",
          rationale: "This multiplies incorrectly.",
        },
        { id: "D", text: "2,500 euros", rationale: "This is too low." },
      ],
      answer: "B",
      explanation: "Opportunities have positive EMV and threats negative EMV.",
      reference: REF,
    },
    {
      id: "pmirmp-07",
      domain: "d3",
      objective: "Risk Analysis",
      difficulty: "intermediate",
      question: "What is the main purpose of qualitative risk analysis?",
      options: [
        {
          id: "A",
          text: "To calculate the exact project cost",
          rationale: "That is estimating.",
        },
        {
          id: "B",
          text: "To close the project",
          rationale: "This is unrelated.",
        },
        {
          id: "C",
          text: "To prioritize risks by assessing probability, impact and other characteristics",
          rationale:
            "Correct. Qualitative analysis prioritizes risks for further action.",
        },
        {
          id: "D",
          text: "To assign blame for risks",
          rationale: "Analysis is not about blame.",
        },
      ],
      answer: "C",
      explanation: "High-priority risks may go on to quantitative analysis.",
      reference: REF,
    },
    {
      id: "pmirmp-08",
      domain: "d3",
      objective: "Risk Analysis",
      difficulty: "advanced",
      question:
        "The sponsor wants to know the probability of finishing the project by a target date, considering uncertainty in many activities. Which technique fits best?",
      options: [
        {
          id: "A",
          text: "A probability and impact matrix",
          rationale: "This prioritizes individual risks.",
        },
        {
          id: "B",
          text: "A stakeholder register",
          rationale: "This lists stakeholders.",
        },
        {
          id: "C",
          text: "A RACI chart",
          rationale: "This assigns responsibilities.",
        },
        {
          id: "D",
          text: "Monte Carlo simulation",
          rationale:
            "Correct. It models overall schedule uncertainty and gives probabilities for dates.",
        },
      ],
      answer: "D",
      explanation: "Results are often shown as S-curves.",
      reference: REF,
    },
    {
      id: "pmirmp-09",
      domain: "d4",
      objective: "Risk Response",
      difficulty: "intermediate",
      question:
        "A project has an opportunity to finish early if a highly skilled expert becomes available. The team assigns the expert to make sure the opportunity happens. Which response is this?",
      options: [
        {
          id: "A",
          text: "Exploit",
          rationale: "Correct. Exploit seeks to ensure an opportunity occurs.",
        },
        {
          id: "B",
          text: "Mitigate",
          rationale: "Mitigate is a threat response.",
        },
        {
          id: "C",
          text: "Transfer",
          rationale: "Transfer is a threat response.",
        },
        { id: "D", text: "Avoid", rationale: "Avoid is a threat response." },
      ],
      answer: "A",
      explanation:
        "Enhance increases probability or impact without ensuring it.",
      reference: REF,
    },
    {
      id: "pmirmp-10",
      domain: "d4",
      objective: "Risk Response",
      difficulty: "intermediate",
      question:
        "Who should be responsible for implementing an agreed risk response?",
      options: [
        {
          id: "A",
          text: "Whoever is available that day",
          rationale: "Responsibility must be clear.",
        },
        {
          id: "B",
          text: "The risk owner assigned to the risk",
          rationale: "Correct. Risk owners ensure responses are implemented.",
        },
        {
          id: "C",
          text: "Nobody until the risk occurs",
          rationale: "Responses should be ready in advance.",
        },
        {
          id: "D",
          text: "The external auditor",
          rationale: "Auditors do not own project risks.",
        },
      ],
      answer: "B",
      explanation: "Risk action owners can carry out specific actions.",
      reference: REF,
    },
    {
      id: "pmirmp-11",
      domain: "d5",
      objective: "Monitor and Close Risk",
      difficulty: "intermediate",
      question:
        "A planned risk has occurred. What is it called now, and what should the team do?",
      options: [
        {
          id: "A",
          text: "It is still a risk, so nothing changes",
          rationale: "Once it occurs, it is an issue.",
        },
        {
          id: "B",
          text: "It becomes an opportunity",
          rationale: "A threat that occurs is not an opportunity.",
        },
        {
          id: "C",
          text: "It becomes an issue, and the team implements the planned response or workaround",
          rationale: "Correct. Occurred risks are handled as issues.",
        },
        {
          id: "D",
          text: "It should be deleted from all records",
          rationale: "Records support lessons learned.",
        },
      ],
      answer: "C",
      explanation: "Update the risk register and issue log.",
      reference: REF,
    },
    {
      id: "pmirmp-12",
      domain: "d5",
      objective: "Monitor and Close Risk",
      difficulty: "foundation",
      question:
        "What should happen to risk information at the end of a project or phase?",
      options: [
        {
          id: "A",
          text: "Delete it",
          rationale: "Valuable knowledge would be lost.",
        },
        {
          id: "B",
          text: "Keep it secret",
          rationale: "Knowledge should be shared.",
        },
        { id: "C", text: "Ignore it", rationale: "This repeats mistakes." },
        {
          id: "D",
          text: "Close remaining risks and capture lessons learned for future projects",
          rationale:
            "Correct. Closing and lessons learned improve future risk management.",
        },
      ],
      answer: "D",
      explanation: "Updated risk checklists help future identification.",
      reference: REF,
    },
  ],
};
