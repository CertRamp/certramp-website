import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PRINCE2 7 Foundation sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "PeopleCert: PRINCE2 Foundation (Version 7)",
  url: "https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-foundation-3579",
};

export const prince27FoundationQuestions: PracticeQuestionSet = {
  slug: "prince2-7-foundation",
  intro:
    "12 original PRINCE2 7 Foundation practice questions across principles, people, practices, processes and tailoring. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "PRINCE2 7 Foundation Practice Questions with Answers (2026)",
    description:
      "12 free, original PRINCE2 Foundation (Version 7) practice questions on principles, roles, practices, processes, tolerances and tailoring.",
  },
  questions: [
    {
      id: "p2f-01",
      domain: "d1",
      objective: "Principles",
      difficulty: "foundation",
      question:
        "Which principle requires that a project remains desirable, viable and achievable throughout its life?",
      options: [
        {
          id: "A",
          text: "Continued business justification",
          rationale:
            "Correct. The project must stay justified from start to finish.",
        },
        {
          id: "B",
          text: "Learn from experience",
          rationale: "This principle is about using lessons.",
        },
        {
          id: "C",
          text: "Focus on products",
          rationale:
            "This principle is about defining and delivering products.",
        },
        {
          id: "D",
          text: "Manage by stages",
          rationale:
            "This principle is about planning and controlling in stages.",
        },
      ],
      answer: "A",
      explanation:
        "If the business case no longer holds, the project should be changed or closed early.",
      reference: REF,
    },
    {
      id: "p2f-02",
      domain: "d1",
      objective: "Principles",
      difficulty: "foundation",
      question:
        "What must always be applied for a project to be run according to PRINCE2?",
      options: [
        {
          id: "A",
          text: "All management products in full detail",
          rationale: "Management products may be tailored.",
        },
        {
          id: "B",
          text: "All seven principles",
          rationale:
            "Correct. The principles are mandatory; practices, processes and products are tailored.",
        },
        {
          id: "C",
          text: "A full-time project manager",
          rationale: "Roles can be combined.",
        },
        {
          id: "D",
          text: "Monthly highlight reports",
          rationale: "Report frequency is tailored.",
        },
      ],
      answer: "B",
      explanation:
        "Without all principles, a project is not a PRINCE2 project.",
      reference: REF,
    },
    {
      id: "p2f-03",
      domain: "d2",
      objective: "People: roles, people management and communication",
      difficulty: "foundation",
      question:
        "Who is ultimately accountable for the project and owns the business case?",
      options: [
        {
          id: "A",
          text: "The project manager",
          rationale: "The project manager runs the project day to day.",
        },
        {
          id: "B",
          text: "The senior user",
          rationale:
            "The senior user represents the users and their requirements.",
        },
        {
          id: "C",
          text: "The executive",
          rationale:
            "Correct. The executive is accountable for the project and owns the business case.",
        },
        {
          id: "D",
          text: "Project support",
          rationale: "Project support handles administration.",
        },
      ],
      answer: "C",
      explanation:
        "The project board consists of the executive, senior user and senior supplier.",
      reference: REF,
    },
    {
      id: "p2f-04",
      domain: "d2",
      objective: "People: roles, people management and communication",
      difficulty: "intermediate",
      question:
        "Which role provides independent checks on the project's performance on behalf of the project board?",
      options: [
        {
          id: "A",
          text: "Project support",
          rationale:
            "Project support works for the project manager and is not independent.",
        },
        {
          id: "B",
          text: "Team manager",
          rationale: "The team manager reports to the project manager.",
        },
        {
          id: "C",
          text: "Change authority",
          rationale:
            "The change authority decides on changes within a delegated budget.",
        },
        {
          id: "D",
          text: "Project assurance",
          rationale:
            "Correct. Project assurance acts independently of the project manager.",
        },
      ],
      answer: "D",
      explanation:
        "Project assurance and project support should not be performed by the same person.",
      reference: REF,
    },
    {
      id: "p2f-05",
      domain: "d2",
      objective: "People: roles, people management and communication",
      difficulty: "foundation",
      question:
        "Which role represents those who will design and build the project's products?",
      options: [
        {
          id: "A",
          text: "Senior supplier",
          rationale:
            "Correct. The senior supplier provides resources and expertise.",
        },
        {
          id: "B",
          text: "Senior user",
          rationale: "The senior user represents the users.",
        },
        {
          id: "C",
          text: "Executive",
          rationale: "The executive represents the business interest.",
        },
        {
          id: "D",
          text: "Project support",
          rationale: "Project support provides administration.",
        },
      ],
      answer: "A",
      explanation:
        "The three project interests are business, user and supplier.",
      reference: REF,
    },
    {
      id: "p2f-06",
      domain: "d3",
      objective: "Practices",
      difficulty: "foundation",
      question:
        "Which practice establishes mechanisms to identify, assess and control uncertainty?",
      options: [
        {
          id: "A",
          text: "Plans",
          rationale:
            "Plans define how, when and by whom products are delivered.",
        },
        {
          id: "B",
          text: "Risk",
          rationale: "Correct. The risk practice manages uncertain events.",
        },
        {
          id: "C",
          text: "Quality",
          rationale: "Quality defines and checks product requirements.",
        },
        {
          id: "D",
          text: "Organizing",
          rationale: "Organizing defines roles and responsibilities.",
        },
      ],
      answer: "B",
      explanation: "Risks can be threats or opportunities.",
      reference: REF,
    },
    {
      id: "p2f-07",
      domain: "d3",
      objective: "Practices",
      difficulty: "intermediate",
      question:
        "A stakeholder asks for a feature that is not in the agreed product description. How is this classified?",
      options: [
        {
          id: "A",
          text: "A problem or concern",
          rationale: "A problem is a different type of issue.",
        },
        {
          id: "B",
          text: "An off-specification",
          rationale:
            "An off-specification means a product does not meet its specification.",
        },
        {
          id: "C",
          text: "A request for change",
          rationale:
            "Correct. A request for change asks to change an agreed baseline.",
        },
        {
          id: "D",
          text: "A risk",
          rationale: "A risk is an uncertain future event.",
        },
      ],
      answer: "C",
      explanation:
        "Requests for change are assessed for impact and decided by the appropriate authority.",
      reference: REF,
    },
    {
      id: "p2f-08",
      domain: "d3",
      objective: "Practices",
      difficulty: "intermediate",
      question:
        "Where does a project manager record planned and completed quality activities?",
      options: [
        { id: "A", text: "Risk register", rationale: "This records risks." },
        { id: "B", text: "Issue register", rationale: "This records issues." },
        { id: "C", text: "Lessons log", rationale: "This records lessons." },
        {
          id: "D",
          text: "Quality register",
          rationale:
            "Correct. The quality register records planned and performed quality activities.",
        },
      ],
      answer: "D",
      explanation:
        "Product descriptions define the quality criteria that quality activities check.",
      reference: REF,
    },
    {
      id: "p2f-09",
      domain: "d4",
      objective: "Processes",
      difficulty: "foundation",
      question:
        "In which process does the project board make decisions about the project?",
      options: [
        {
          id: "A",
          text: "Directing a project",
          rationale:
            "Correct. The project board directs the project throughout its life.",
        },
        {
          id: "B",
          text: "Managing product delivery",
          rationale: "This is the team manager's process.",
        },
        {
          id: "C",
          text: "Controlling a stage",
          rationale: "This is the project manager's process.",
        },
        {
          id: "D",
          text: "Starting up a project",
          rationale: "This prepares the project before initiation.",
        },
      ],
      answer: "A",
      explanation:
        "The project board authorizes initiation, the project, each stage and closure.",
      reference: REF,
    },
    {
      id: "p2f-10",
      domain: "d4",
      objective: "Processes",
      difficulty: "intermediate",
      question:
        "The project manager forecasts that the current stage will exceed its cost tolerance. What should the project manager do?",
      options: [
        {
          id: "A",
          text: "Increase the tolerance",
          rationale: "Tolerances are set by the level above.",
        },
        {
          id: "B",
          text: "Raise an exception report to the project board",
          rationale:
            "Correct. Forecast breaches of stage tolerance are escalated to the project board.",
        },
        {
          id: "C",
          text: "Wait until the stage ends",
          rationale:
            "Escalation should happen as soon as the breach is forecast.",
        },
        {
          id: "D",
          text: "Inform corporate directly",
          rationale: "Stage tolerances are controlled by the project board.",
        },
      ],
      answer: "B",
      explanation:
        "The board may ask for an exception plan, adjust tolerances or close the project.",
      reference: REF,
    },
    {
      id: "p2f-11",
      domain: "d4",
      objective: "Processes",
      difficulty: "foundation",
      question:
        "Which process checks whether the project is worthwhile and viable before detailed planning starts?",
      options: [
        {
          id: "A",
          text: "Initiating a project",
          rationale:
            "Initiation produces the detailed project basis after approval.",
        },
        {
          id: "B",
          text: "Managing a stage boundary",
          rationale: "This prepares the transition to the next stage.",
        },
        {
          id: "C",
          text: "Starting up a project",
          rationale:
            "Correct. It checks viability and appoints the project management team.",
        },
        {
          id: "D",
          text: "Closing a project",
          rationale: "This happens at the end.",
        },
      ],
      answer: "C",
      explanation:
        "Its outputs include the project brief and the initiation stage plan.",
      reference: REF,
    },
    {
      id: "p2f-12",
      domain: "d5",
      objective: "Tailoring and project context",
      difficulty: "intermediate",
      question:
        "How should PRINCE2 be applied to a small, low-risk internal project?",
      options: [
        {
          id: "A",
          text: "Use every management product in full detail",
          rationale: "This creates unnecessary overhead.",
        },
        {
          id: "B",
          text: "Ignore the principles to save time",
          rationale: "The principles must always be applied.",
        },
        {
          id: "C",
          text: "Avoid using PRINCE2 for small projects",
          rationale: "PRINCE2 can be tailored to any project size.",
        },
        {
          id: "D",
          text: "Tailor the practices, processes, roles and products to the project while applying all principles",
          rationale: "Correct. Tailoring keeps the method proportionate.",
        },
      ],
      answer: "D",
      explanation:
        "Roles can be combined and management products merged, as long as responsibilities stay clear.",
      reference: REF,
    },
  ],
};
