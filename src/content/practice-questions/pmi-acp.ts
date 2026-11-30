import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PMI-ACP sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "PMI: PMI-ACP certification",
  url: "https://www.pmi.org/certifications/agile-acp",
};

export const pmiAcpQuestions: PracticeQuestionSet = {
  slug: "pmi-acp",
  intro:
    "12 original PMI-ACP practice questions, three from each domain. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "PMI-ACP Practice Questions with Answers (2026)",
    description:
      "12 free, original PMI-ACP practice questions on agile mindset, leadership, product and delivery, each fully explained.",
  },
  questions: [
    {
      id: "pmiacp-01",
      domain: "d1",
      objective: "Experiment early",
      difficulty: "intermediate",
      question:
        "A team is unsure whether customers will use a new feature. What is the most agile approach?",
      options: [
        {
          id: "A",
          text: "Build the complete feature before showing it to anyone",
          rationale: "This delays learning.",
        },
        {
          id: "B",
          text: "Build a small experiment or prototype and test it with users early",
          rationale: "Correct. Early experiments reduce uncertainty quickly.",
        },
        {
          id: "C",
          text: "Write a 100-page specification first",
          rationale: "Heavy upfront documentation delays feedback.",
        },
        {
          id: "D",
          text: "Cancel the feature without data",
          rationale: "Decisions should be informed by learning.",
        },
      ],
      answer: "B",
      explanation: "Validated learning guides further investment.",
      reference: REF,
    },
    {
      id: "pmiacp-02",
      domain: "d1",
      objective: "Foster psychological safety",
      difficulty: "intermediate",
      question:
        "In retrospectives, team members are afraid to mention problems. What should the agile practitioner do?",
      options: [
        {
          id: "A",
          text: "Name and blame the people responsible for past problems",
          rationale: "This reduces safety further.",
        },
        {
          id: "B",
          text: "Skip retrospectives",
          rationale: "This removes improvement opportunities.",
        },
        {
          id: "C",
          text: "Create a safe environment, for example by setting working agreements and focusing on the system, not individuals",
          rationale: "Correct. Psychological safety enables open discussion.",
        },
        {
          id: "D",
          text: "Ask management to attend and evaluate everyone",
          rationale: "This may increase fear.",
        },
      ],
      answer: "C",
      explanation: "Anonymous input techniques can also help at first.",
      reference: REF,
    },
    {
      id: "pmiacp-03",
      domain: "d1",
      objective: "Build transparency",
      difficulty: "foundation",
      question:
        "How can a team make its work and progress visible to stakeholders?",
      options: [
        {
          id: "A",
          text: "Use an information radiator such as a visible task board",
          rationale: "Correct. Information radiators make status transparent.",
        },
        {
          id: "B",
          text: "Share updates only when asked",
          rationale: "This reduces transparency.",
        },
        {
          id: "C",
          text: "Keep all work in private notes",
          rationale: "This hides progress.",
        },
        {
          id: "D",
          text: "Report only finished projects",
          rationale: "Stakeholders need ongoing visibility.",
        },
      ],
      answer: "A",
      explanation:
        "Boards, burn charts and cumulative flow diagrams are common radiators.",
      reference: REF,
    },
    {
      id: "pmiacp-04",
      domain: "d2",
      objective: "Empower teams",
      difficulty: "intermediate",
      question:
        "A team asks the agile practitioner how to split a large story. What is the best response?",
      options: [
        {
          id: "A",
          text: "Split the story alone and hand out tasks",
          rationale: "This removes team ownership.",
        },
        {
          id: "B",
          text: "Tell them it is not your job",
          rationale: "This is unhelpful.",
        },
        {
          id: "C",
          text: "Escalate to senior management",
          rationale: "This is unnecessary.",
        },
        {
          id: "D",
          text: "Facilitate a session where the team explores splitting options together",
          rationale:
            "Correct. Servant leaders facilitate and empower the team.",
        },
      ],
      answer: "D",
      explanation:
        "Splitting by workflow steps or business rules are common techniques.",
      reference: REF,
    },
    {
      id: "pmiacp-05",
      domain: "d2",
      objective: "Facilitate conflict management",
      difficulty: "intermediate",
      question:
        "Two developers strongly disagree about a technical approach, and the discussion is becoming personal. What should the agile practitioner do first?",
      options: [
        {
          id: "A",
          text: "Facilitate a conversation focused on facts, shared goals and options",
          rationale: "Correct. Address the conflict early and constructively.",
        },
        {
          id: "B",
          text: "Ignore it and hope it resolves",
          rationale: "Conflicts can escalate.",
        },
        {
          id: "C",
          text: "Choose a winner immediately",
          rationale: "This may damage trust.",
        },
        {
          id: "D",
          text: "Remove both from the team",
          rationale: "This is disproportionate.",
        },
      ],
      answer: "A",
      explanation:
        "Low-level conflict can be healthy; personal conflict needs attention.",
      reference: REF,
    },
    {
      id: "pmiacp-06",
      domain: "d2",
      objective: "Promote shared vision and purpose",
      difficulty: "foundation",
      question:
        "What helps a new agile team align on why it exists and what it is trying to achieve?",
      options: [
        {
          id: "A",
          text: "A detailed task list for the next year",
          rationale: "Tasks do not create purpose.",
        },
        {
          id: "B",
          text: "A shared product vision and team charter created together",
          rationale: "Correct. A shared vision and charter align the team.",
        },
        {
          id: "C",
          text: "Individual performance targets only",
          rationale: "These can conflict with team goals.",
        },
        {
          id: "D",
          text: "A strict hierarchy",
          rationale: "Hierarchy does not create shared purpose.",
        },
      ],
      answer: "B",
      explanation: "Revisit the vision as the product evolves.",
      reference: REF,
    },
    {
      id: "pmiacp-07",
      domain: "d3",
      objective: "Refine product backlog",
      difficulty: "intermediate",
      question: "What is the main purpose of backlog refinement?",
      options: [
        {
          id: "A",
          text: "To assign blame for late items",
          rationale: "Refinement is not about blame.",
        },
        {
          id: "B",
          text: "To freeze scope for the whole project",
          rationale: "Agile embraces change.",
        },
        {
          id: "C",
          text: "To keep backlog items understood, estimated and ordered by value so upcoming work is ready",
          rationale:
            "Correct. Refinement prepares items for future iterations.",
        },
        {
          id: "D",
          text: "To write test reports",
          rationale: "This is not its purpose.",
        },
      ],
      answer: "C",
      explanation:
        "The product owner orders the backlog with input from the team and stakeholders.",
      reference: REF,
    },
    {
      id: "pmiacp-08",
      domain: "d3",
      objective: "Manage value delivery",
      difficulty: "intermediate",
      question:
        "How should a product owner decide which backlog items come first?",
      options: [
        {
          id: "A",
          text: "By the order they were requested",
          rationale: "Request order does not reflect value.",
        },
        {
          id: "B",
          text: "By which stakeholder shouts loudest",
          rationale: "Loudness does not equal value.",
        },
        { id: "C", text: "Randomly", rationale: "This ignores value." },
        {
          id: "D",
          text: "By business value, risk, dependencies and cost of delay",
          rationale: "Correct. Ordering by value and risk maximizes outcomes.",
        },
      ],
      answer: "D",
      explanation: "Techniques include MoSCoW and weighted shortest job first.",
      reference: REF,
    },
    {
      id: "pmiacp-09",
      domain: "d3",
      objective: "Visualize work",
      difficulty: "foundation",
      question:
        "A Kanban team wants to reduce multitasking and finish work faster. What should it do?",
      options: [
        {
          id: "A",
          text: "Set work-in-progress (WIP) limits on the board",
          rationale:
            "Correct. WIP limits reduce multitasking and improve flow.",
        },
        {
          id: "B",
          text: "Start as many items as possible",
          rationale: "This increases multitasking.",
        },
        {
          id: "C",
          text: "Remove the board",
          rationale: "Visibility is needed to manage flow.",
        },
        {
          id: "D",
          text: "Add more columns without limits",
          rationale: "Columns alone do not limit work.",
        },
      ],
      answer: "A",
      explanation: "Little's Law links WIP, throughput and cycle time.",
      reference: REF,
    },
    {
      id: "pmiacp-10",
      domain: "d4",
      objective: "Manage agile metrics",
      difficulty: "intermediate",
      question:
        "Management wants to compare teams by their velocity. What should the agile practitioner explain?",
      options: [
        {
          id: "A",
          text: "Velocity is a good way to rank teams",
          rationale: "Velocity is team-specific.",
        },
        {
          id: "B",
          text: "Velocity is relative to each team's estimates and should be used for its own planning, not comparison",
          rationale: "Correct. Comparing velocity encourages gaming estimates.",
        },
        {
          id: "C",
          text: "Velocity should be maximized every sprint at all costs",
          rationale: "This harms quality and sustainability.",
        },
        {
          id: "D",
          text: "Velocity measures individual performance",
          rationale: "It is a team metric.",
        },
      ],
      answer: "B",
      explanation: "Outcome-focused metrics are better for comparing value.",
      reference: REF,
    },
    {
      id: "pmiacp-11",
      domain: "d4",
      objective: "Recognize and eliminate waste",
      difficulty: "intermediate",
      question:
        "Work often waits several days for approval before testing can start. Which Lean concept describes this?",
      options: [
        {
          id: "A",
          text: "Gold plating",
          rationale: "Gold plating is adding unrequested features.",
        },
        {
          id: "B",
          text: "Velocity",
          rationale: "Velocity is a capacity measure.",
        },
        {
          id: "C",
          text: "Waste in the form of waiting, visible through value stream mapping",
          rationale: "Correct. Waiting time is a classic form of waste.",
        },
        {
          id: "D",
          text: "Timeboxing",
          rationale: "Timeboxing limits duration.",
        },
      ],
      answer: "C",
      explanation: "Value stream mapping helps find and remove delays.",
      reference: REF,
    },
    {
      id: "pmiacp-12",
      domain: "d4",
      objective: "Seek early feedback",
      difficulty: "foundation",
      question:
        "When should a team get feedback from stakeholders on its work?",
      options: [
        {
          id: "A",
          text: "Only at the end of the project",
          rationale: "Late feedback makes changes expensive.",
        },
        {
          id: "B",
          text: "Never; the team knows best",
          rationale: "Stakeholder feedback is essential.",
        },
        {
          id: "C",
          text: "Only when something fails",
          rationale: "Feedback should be proactive.",
        },
        {
          id: "D",
          text: "Frequently, for example at the end of each iteration through demos or reviews",
          rationale:
            "Correct. Frequent feedback keeps the product aligned with needs.",
        },
      ],
      answer: "D",
      explanation:
        "Short feedback loops reduce the risk of building the wrong thing.",
      reference: REF,
    },
  ],
};
