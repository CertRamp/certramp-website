import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free iSAQB CPSA-F sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "iSAQB: CPSA-F curriculum 2025.1",
  url: "https://public.isaqb.org/curriculum-foundation/curriculum-foundation-en.html",
};

export const isaqbCpsaFQuestions: PracticeQuestionSet = {
  slug: "isaqb-cpsa-f",
  intro:
    "12 original CPSA-F practice questions across the five exam-relevant chapters of the 2025.1 curriculum. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "iSAQB CPSA-F Practice Questions with Answers (2026)",
    description:
      "12 free, original CPSA-F practice questions on coupling and cohesion, patterns, cross-cutting concerns, architecture views, ADRs and quality scenarios.",
  },
  questions: [
    {
      id: "cpsaf-01",
      domain: "d1",
      objective: "Basic Concepts of Software Architecture",
      difficulty: "foundation",
      question:
        "Which statement best captures what most definitions of software architecture have in common?",
      options: [
        {
          id: "A",
          text: "It is the choice of programming language",
          rationale:
            "A language can be an architecture decision, but it is not the architecture.",
        },
        {
          id: "B",
          text: "It is the complete source code",
          rationale: "Architecture abstracts from code.",
        },
        {
          id: "C",
          text: "It covers a system's building blocks, their relationships and interfaces, and the principles for its design and evolution",
          rationale:
            "Correct. Structure, relationships and guiding principles are the common core.",
        },
        {
          id: "D",
          text: "It is the project management of a software project",
          rationale:
            "Project management plans time and resources, not system structure.",
        },
      ],
      answer: "C",
      explanation:
        "Definitions emphasize building blocks, relationships, interfaces and fundamental decisions that are hard to change.",
      reference: REF,
    },
    {
      id: "cpsaf-02",
      domain: "d1",
      objective: "Basic Concepts of Software Architecture",
      difficulty: "foundation",
      question:
        "Which activity is NOT a typical core task of a software architect?",
      options: [
        {
          id: "A",
          text: "Clarifying and questioning requirements and constraints",
          rationale: "This is a core task.",
        },
        {
          id: "B",
          text: "Accompanying implementation and evaluating the architecture",
          rationale: "This is also a core task.",
        },
        {
          id: "C",
          text: "Communicating and documenting the architecture",
          rationale: "Communication is central.",
        },
        {
          id: "D",
          text: "Preparing the team's payroll",
          rationale: "Correct. This is an HR task, not architecture work.",
        },
      ],
      answer: "D",
      explanation:
        "The curriculum lists clarifying requirements, designing structures, defining cross-cutting concepts, communicating and evaluating.",
      reference: REF,
    },
    {
      id: "cpsaf-03",
      domain: "d2",
      objective: "Requirements and Constraints",
      difficulty: "foundation",
      question:
        "The company requires all new systems to run on its existing Java platform in its own data center. What is this from an architecture perspective?",
      options: [
        {
          id: "A",
          text: "A functional requirement",
          rationale: "Functional requirements describe what the system does.",
        },
        {
          id: "B",
          text: "A constraint",
          rationale:
            "Correct. Constraints limit the solution space and are usually not negotiable.",
        },
        {
          id: "C",
          text: "A quality attribute",
          rationale:
            "Quality attributes describe how well the system does something.",
        },
        {
          id: "D",
          text: "An architecture pattern",
          rationale:
            "A pattern is a proven solution, not a company requirement.",
        },
      ],
      answer: "B",
      explanation: "Constraints can be technical, organizational or legal.",
      reference: REF,
    },
    {
      id: "cpsaf-04",
      domain: "d2",
      objective: "Requirements and Constraints",
      difficulty: "intermediate",
      question: "Which statement is best suited as a quality requirement?",
      options: [
        {
          id: "A",
          text: "The system should be fast",
          rationale: "This is not measurable.",
        },
        {
          id: "B",
          text: "With 500 concurrent users in normal operation, search returns 95% of results in under one second",
          rationale:
            "Correct. The scenario names the stimulus, environment and a measurable response.",
        },
        {
          id: "C",
          text: "Search should use modern technologies",
          rationale: "This describes a solution, not a quality.",
        },
        {
          id: "D",
          text: "The system should be user-friendly and secure",
          rationale: "Too vague to verify.",
        },
      ],
      answer: "B",
      explanation:
        "Quality scenarios make quality requirements concrete and testable.",
      reference: REF,
    },
    {
      id: "cpsaf-05",
      domain: "d3",
      objective: "Design and Development of Software Architectures",
      difficulty: "foundation",
      question:
        "Which combination is usually the goal when designing building blocks?",
      options: [
        {
          id: "A",
          text: "Tight coupling and low cohesion",
          rationale: "This makes change harder.",
        },
        {
          id: "B",
          text: "Tight coupling and high cohesion",
          rationale: "Tight coupling spreads changes across building blocks.",
        },
        {
          id: "C",
          text: "Loose coupling and low cohesion",
          rationale: "Low cohesion mixes unrelated responsibilities.",
        },
        {
          id: "D",
          text: "Loose coupling and high cohesion",
          rationale:
            "Correct. Building blocks are internally consistent and depend little on each other.",
        },
      ],
      answer: "D",
      explanation:
        "Coupling describes dependencies between building blocks; cohesion describes unity within one.",
      reference: REF,
    },
    {
      id: "cpsaf-06",
      domain: "d3",
      objective: "Design and Development of Software Architectures",
      difficulty: "intermediate",
      question:
        "The domain logic must not depend directly on a specific database library. Which approach helps?",
      options: [
        {
          id: "A",
          text: "The domain logic defines an interface that a database adapter implements (dependency inversion)",
          rationale:
            "Correct. The dependency then points from technology to domain, not the other way round.",
        },
        {
          id: "B",
          text: "The domain logic calls the library everywhere",
          rationale: "This creates the unwanted dependency.",
        },
        {
          id: "C",
          text: "The library is copied into every building block",
          rationale: "This multiplies the dependency.",
        },
        {
          id: "D",
          text: "The domain logic moves into the database",
          rationale: "This strengthens the coupling to the database.",
        },
      ],
      answer: "A",
      explanation:
        "Dependency inversion underpins patterns such as ports and adapters.",
      reference: REF,
    },
    {
      id: "cpsaf-07",
      domain: "d3",
      objective: "Design and Development of Software Architectures",
      difficulty: "intermediate",
      question:
        "Measurement data is processed in independent steps: read, filter, convert, store. The steps should be easy to exchange. Which pattern fits?",
      options: [
        {
          id: "A",
          text: "Model-View-Controller",
          rationale:
            "MVC separates presentation, control and data in interactive applications.",
        },
        {
          id: "B",
          text: "Pipes and filters",
          rationale:
            "Correct. Each filter processes data and passes it through a pipe to the next one.",
        },
        {
          id: "C",
          text: "Singleton",
          rationale: "Singleton is a design pattern for a single instance.",
        },
        {
          id: "D",
          text: "Blackboard",
          rationale: "Blackboard suits problems without a fixed solution path.",
        },
      ],
      answer: "B",
      explanation:
        "Pipes and filters support reuse and exchangeability; error handling across the chain can be harder.",
      reference: REF,
    },
    {
      id: "cpsaf-08",
      domain: "d3",
      objective: "Design and Development of Software Architectures",
      difficulty: "foundation",
      question: "Which of these is a typical cross-cutting concern?",
      options: [
        {
          id: "A",
          text: "The discount calculation in one domain building block",
          rationale: "That is domain logic of one building block.",
        },
        {
          id: "B",
          text: "The name of a single database column",
          rationale: "That is a detail.",
        },
        {
          id: "C",
          text: "Logging, error handling or security that affect many building blocks",
          rationale:
            "Correct. Cross-cutting concerns span many building blocks and need a uniform concept.",
        },
        {
          id: "D",
          text: "The color of a button",
          rationale: "That is a design question.",
        },
      ],
      answer: "C",
      explanation:
        "Other cross-cutting concerns include persistence, transactions, internationalization and configuration.",
      reference: REF,
    },
    {
      id: "cpsaf-09",
      domain: "d4",
      objective: "Specification and Communication of Software Architectures",
      difficulty: "foundation",
      question:
        "Which view shows the system as a black box with its users and neighboring systems?",
      options: [
        {
          id: "A",
          text: "The context view",
          rationale:
            "Correct. It shows what the system communicates with, without its internals.",
        },
        {
          id: "B",
          text: "The runtime view",
          rationale: "This shows how building blocks interact at run time.",
        },
        {
          id: "C",
          text: "The deployment view",
          rationale: "This maps the system to technical infrastructure.",
        },
        {
          id: "D",
          text: "The building block view at its lowest level",
          rationale: "This shows the inside of the system.",
        },
      ],
      answer: "A",
      explanation: "Business and technical context are often distinguished.",
      reference: REF,
    },
    {
      id: "cpsaf-10",
      domain: "d4",
      objective: "Specification and Communication of Software Architectures",
      difficulty: "intermediate",
      question:
        "What should the documentation of an architecture decision, for example an ADR, contain at minimum?",
      options: [
        {
          id: "A",
          text: "Only the result in one sentence",
          rationale:
            "Without reasons, the decision cannot be understood later.",
        },
        {
          id: "B",
          text: "The complete source code of the solution",
          rationale: "Code is not decision documentation.",
        },
        {
          id: "C",
          text: "The names of all team members",
          rationale: "This does not explain the decision.",
        },
        {
          id: "D",
          text: "Context and problem, considered alternatives, the decision with its rationale, and the consequences",
          rationale:
            "Correct. Rationale and alternatives make decisions traceable.",
        },
      ],
      answer: "D",
      explanation:
        "Documented decisions prevent repeating the same discussions and help new team members.",
      reference: REF,
    },
    {
      id: "cpsaf-11",
      domain: "d4",
      objective: "Specification and Communication of Software Architectures",
      difficulty: "foundation",
      question:
        "Operations wants to know on which servers and containers the building blocks run. Which view answers this?",
      options: [
        {
          id: "A",
          text: "The building block view",
          rationale: "This shows the static structure of the code.",
        },
        {
          id: "B",
          text: "The runtime view",
          rationale: "This shows interactions, not infrastructure.",
        },
        {
          id: "C",
          text: "The deployment view",
          rationale:
            "Correct. It maps building blocks to infrastructure such as servers, containers and networks.",
        },
        {
          id: "D",
          text: "The context view",
          rationale: "This shows neighboring systems.",
        },
      ],
      answer: "C",
      explanation:
        "The deployment view matters for operations, security and assessing availability.",
      reference: REF,
    },
    {
      id: "cpsaf-12",
      domain: "d5",
      objective: "Analysis and Assessment of Software Architectures",
      difficulty: "intermediate",
      question:
        "Architects and stakeholders walk through concrete quality scenarios and check how the architecture responds. What kind of assessment is this?",
      options: [
        {
          id: "A",
          text: "A qualitative, scenario-based architecture assessment, for example following ATAM",
          rationale:
            "Correct. Scenarios make quality requirements assessable and reveal risks and trade-offs.",
        },
        {
          id: "B",
          text: "A pure code metrics analysis",
          rationale: "Metrics measure code properties without scenarios.",
        },
        {
          id: "C",
          text: "A load test in production",
          rationale: "This measures a running system.",
        },
        {
          id: "D",
          text: "A code review of individual methods",
          rationale: "This looks at details, not the architecture.",
        },
      ],
      answer: "A",
      explanation:
        "Typical results are risks, non-risks, sensitivity points and trade-offs.",
      reference: REF,
    },
  ],
};
