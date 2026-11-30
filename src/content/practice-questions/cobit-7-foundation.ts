import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISACA COBIT 7 Foundation sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISACA: COBIT 7 Foundation",
  url: "https://www.isaca.org/credentialing/cobit-7-foundation",
};

export const cobit7FoundationQuestions: PracticeQuestionSet = {
  slug: "cobit-7-foundation",
  intro:
    "12 original COBIT 7 Foundation practice questions across the exam areas, weighted roughly like the real exam. They focus on core governance concepts. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "COBIT 7 Foundation Practice Questions with Answers (2026)",
    description:
      "12 free, original COBIT 7 Foundation practice questions on governance and management, components, objectives, performance, tailoring and implementation.",
  },
  questions: [
    {
      id: "cobit7-01",
      domain: "d1",
      objective: "Framework Introduction",
      difficulty: "foundation",
      question: "What is COBIT primarily intended for?",
      options: [
        {
          id: "A",
          text: "Governance and management of enterprise information and technology",
          rationale:
            "Correct. COBIT is a framework for governing and managing enterprise I&T.",
        },
        {
          id: "B",
          text: "Writing application source code",
          rationale: "COBIT does not prescribe programming practices.",
        },
        {
          id: "C",
          text: "Configuring network devices",
          rationale: "COBIT is not a technical configuration guide.",
        },
        {
          id: "D",
          text: "Replacing all other standards and frameworks",
          rationale:
            "COBIT is designed to align with other standards, not replace them.",
        },
      ],
      answer: "A",
      explanation:
        "COBIT can be used together with standards and frameworks such as ISO/IEC 27001 or ITIL for more detailed guidance.",
      reference: REF,
    },
    {
      id: "cobit7-02",
      domain: "d2",
      objective: "Principles",
      difficulty: "intermediate",
      question: "Why does COBIT distinguish between governance and management?",
      options: [
        {
          id: "A",
          text: "Because they are performed by the same person",
          rationale:
            "The point is that they are different roles and activities.",
        },
        {
          id: "B",
          text: "Because governance sets direction and monitors, while management plans, builds, runs and monitors activities in line with that direction",
          rationale:
            "Correct. The two have different responsibilities and are usually carried out by different bodies.",
        },
        {
          id: "C",
          text: "Because management is optional",
          rationale: "Both governance and management are needed.",
        },
        {
          id: "D",
          text: "Because governance only applies to small companies",
          rationale: "The distinction applies to enterprises of all sizes.",
        },
      ],
      answer: "B",
      explanation:
        "Governance is typically the responsibility of the board; management is the responsibility of executive management led by the CEO.",
      reference: REF,
    },
    {
      id: "cobit7-03",
      domain: "d3",
      objective: "Governance System and Components",
      difficulty: "foundation",
      question:
        "Which statement best describes components of a governance system?",
      options: [
        {
          id: "A",
          text: "They are only the IT processes",
          rationale: "Processes are one type of component, not the only one.",
        },
        {
          id: "B",
          text: "They are software products bought from vendors",
          rationale: "Components are not limited to software.",
        },
        {
          id: "C",
          text: "They are factors that individually and collectively contribute to the good operation of the governance system",
          rationale:
            "Correct. Components such as processes, organizational structures and information work together.",
        },
        {
          id: "D",
          text: "They are optional decorations of the framework",
          rationale:
            "Components are essential to building a governance system.",
        },
      ],
      answer: "C",
      explanation:
        "A governance system needs several kinds of components working together; focusing on processes alone leaves gaps.",
      reference: REF,
    },
    {
      id: "cobit7-04",
      domain: "d3",
      objective: "Governance System and Components",
      difficulty: "intermediate",
      question:
        "An enterprise has well-documented processes, but nobody is clearly accountable for decisions, and staff lack the skills to follow the processes. What does this show?",
      options: [
        {
          id: "A",
          text: "The governance system is complete because processes exist",
          rationale:
            "Processes alone do not make a governance system effective.",
        },
        {
          id: "B",
          text: "Only the processes need more detail",
          rationale:
            "More process detail does not fix missing accountability or skills.",
        },
        {
          id: "C",
          text: "COBIT does not apply to this enterprise",
          rationale: "COBIT applies to enterprises of any kind.",
        },
        {
          id: "D",
          text: "Other components, such as organizational structures and people, skills and competencies, are not adequately addressed",
          rationale:
            "Correct. All components must be considered for the governance system to work.",
        },
      ],
      answer: "D",
      explanation:
        "Weak components undermine strong ones. Accountability and capability are as important as documented processes.",
      reference: REF,
    },
    {
      id: "cobit7-05",
      domain: "d3",
      objective: "Governance System and Components",
      difficulty: "intermediate",
      question: "Why should a governance system consider stakeholder needs?",
      options: [
        {
          id: "A",
          text: "Because governance aims to create value for stakeholders by balancing benefits, risks and resources",
          rationale:
            "Correct. Stakeholder needs drive the objectives and priorities of the governance system.",
        },
        {
          id: "B",
          text: "Because stakeholders write the technical configuration",
          rationale:
            "Stakeholders express needs; they do not configure systems.",
        },
        {
          id: "C",
          text: "Because stakeholders replace the board",
          rationale: "The board remains responsible for governance.",
        },
        {
          id: "D",
          text: "Because only external auditors are stakeholders",
          rationale: "Stakeholders include internal and external parties.",
        },
      ],
      answer: "A",
      explanation:
        "Value creation means realizing benefits at an optimal level of risk and resource use.",
      reference: REF,
    },
    {
      id: "cobit7-06",
      domain: "d3",
      objective: "Governance System and Components",
      difficulty: "foundation",
      question:
        "Which of the following is an example of an information-related component of a governance system?",
      options: [
        {
          id: "A",
          text: "A board meeting",
          rationale:
            "A meeting is an activity of an organizational structure, not an information item.",
        },
        {
          id: "B",
          text: "A server room",
          rationale: "Physical infrastructure is not an information component.",
        },
        {
          id: "C",
          text: "A risk register used to make decisions",
          rationale:
            "Correct. Information items such as registers and reports support governance and management decisions.",
        },
        {
          id: "D",
          text: "A coffee machine",
          rationale: "This has no governance relevance.",
        },
      ],
      answer: "C",
      explanation:
        "Good information must be relevant, accurate, timely and available to the right people.",
      reference: REF,
    },
    {
      id: "cobit7-07",
      domain: "d4",
      objective: "Governance and Management Objectives",
      difficulty: "intermediate",
      question:
        "What is the purpose of governance and management objectives in COBIT?",
      options: [
        {
          id: "A",
          text: "To provide a fixed list of IT tools to buy",
          rationale:
            "Objectives describe what needs to be achieved, not which tools to buy.",
        },
        {
          id: "B",
          text: "To describe what an enterprise needs to achieve for effective governance and management of I&T, each with a defined purpose",
          rationale:
            "Correct. Each objective has a purpose and is supported by components.",
        },
        {
          id: "C",
          text: "To replace the need for performance management",
          rationale:
            "Performance management measures how well objectives are achieved.",
        },
        {
          id: "D",
          text: "To set the price of IT services",
          rationale: "Pricing is not the purpose of objectives.",
        },
      ],
      answer: "B",
      explanation:
        "Objectives are grouped into governance and management domains, and each one relates to processes and other components.",
      reference: REF,
    },
    {
      id: "cobit7-08",
      domain: "d4",
      objective: "Governance and Management Objectives",
      difficulty: "intermediate",
      question:
        "Which area should evaluate, direct and monitor the use of information and technology?",
      options: [
        {
          id: "A",
          text: "Vendor marketing materials",
          rationale: "Vendor material is not part of the governance system.",
        },
        {
          id: "B",
          text: "Help desk procedures",
          rationale:
            "Help desk procedures are operational management activities.",
        },
        {
          id: "C",
          text: "Software development standards",
          rationale: "Development standards belong to management.",
        },
        {
          id: "D",
          text: "Governance objectives",
          rationale:
            "Correct. Governance is about evaluating options, setting direction and monitoring performance.",
        },
      ],
      answer: "D",
      explanation:
        "Management objectives cover planning, building, running and monitoring activities within the direction set by governance.",
      reference: REF,
    },
    {
      id: "cobit7-09",
      domain: "d4",
      objective: "Governance and Management Objectives",
      difficulty: "intermediate",
      question:
        "An enterprise wants to make sure IT-related risk is identified, assessed and kept within its risk appetite. What does this relate to?",
      options: [
        {
          id: "A",
          text: "Only to the help desk",
          rationale:
            "Risk management concerns the whole enterprise, not only the help desk.",
        },
        {
          id: "B",
          text: "Only to hardware purchasing",
          rationale: "Purchasing is one small area of risk.",
        },
        {
          id: "C",
          text: "To managing risk as part of governance and management objectives",
          rationale:
            "Correct. Risk optimization and risk management are core parts of COBIT's objectives.",
        },
        {
          id: "D",
          text: "To nothing; COBIT ignores risk",
          rationale: "Risk is central to value creation in COBIT.",
        },
      ],
      answer: "C",
      explanation:
        "Governance sets risk appetite and tolerance; management identifies, analyzes and responds to risk within those limits.",
      reference: REF,
    },
    {
      id: "cobit7-10",
      domain: "d5",
      objective: "Performance Management",
      difficulty: "intermediate",
      question: "Why does COBIT include performance management?",
      options: [
        {
          id: "A",
          text: "To measure how well the governance system and its components work, so improvement can be planned",
          rationale:
            "Correct. Performance management shows the current state and where to improve.",
        },
        {
          id: "B",
          text: "To rank employees by salary",
          rationale:
            "Performance management in COBIT is about the governance system, not individual pay.",
        },
        {
          id: "C",
          text: "To replace audits",
          rationale:
            "It supports, but does not replace, independent assurance.",
        },
        {
          id: "D",
          text: "To select software vendors",
          rationale: "Vendor selection is not its purpose.",
        },
      ],
      answer: "A",
      explanation:
        "Measuring capability and maturity creates a basis for realistic improvement targets.",
      reference: REF,
    },
    {
      id: "cobit7-11",
      domain: "d6",
      objective: "Designing a Tailored Governance System",
      difficulty: "intermediate",
      question:
        "Two enterprises of very different size and risk profile use COBIT. How should their governance systems differ?",
      options: [
        {
          id: "A",
          text: "They must be identical, because COBIT is a fixed template",
          rationale: "COBIT is meant to be tailored.",
        },
        {
          id: "B",
          text: "Only the larger one should use COBIT",
          rationale:
            "Smaller enterprises can apply COBIT in a proportionate way.",
        },
        {
          id: "C",
          text: "They should be the same as their competitors' systems",
          rationale:
            "Copying competitors ignores the enterprise's own context.",
        },
        {
          id: "D",
          text: "Each should be tailored to its own context, strategy and risk profile using design factors",
          rationale:
            "Correct. Tailoring adjusts priorities and components to the specific enterprise.",
        },
      ],
      answer: "D",
      explanation:
        "Design factors such as strategy, risk profile, size and sourcing model influence which objectives get priority.",
      reference: REF,
    },
    {
      id: "cobit7-12",
      domain: "d8",
      objective: "Implementation",
      difficulty: "intermediate",
      question:
        "An enterprise starts a COBIT implementation by buying a governance tool and rolling it out company-wide in one step, without assessing its current state. What is the main weakness of this approach?",
      options: [
        {
          id: "A",
          text: "Tools are always unnecessary",
          rationale: "Tools can help, but they are not the starting point.",
        },
        {
          id: "B",
          text: "Implementation should start by understanding drivers and the current state, then improve in manageable steps",
          rationale:
            "Correct. A structured, iterative approach builds on a clear baseline and goals.",
        },
        {
          id: "C",
          text: "COBIT forbids the use of tools",
          rationale: "COBIT does not forbid tools.",
        },
        {
          id: "D",
          text: "Company-wide rollouts are always required",
          rationale:
            "Phased, prioritized improvement is usually more successful.",
        },
      ],
      answer: "B",
      explanation:
        "Implementation also needs change enablement so people adopt the new ways of working.",
      reference: REF,
    },
  ],
};
