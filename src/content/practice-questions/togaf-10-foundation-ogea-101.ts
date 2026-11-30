import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free OGEA-101 sample questions: ORIGINAL questions written by CertRamp against The Open
 * Group's published exam plan for the TOGAF Enterprise Architecture Part 1 exam. Not taken
 * from the paid practice exams, not recalled exam content and not presented as real exam
 * questions. TOGAF is a registered trademark of The Open Group.
 */
const PLAN = {
  label: "The Open Group: OGEA-101 exam plan",
  url: "https://help.opengroup.org/hc/en-us/articles/32158230604050-What-Is-the-Exam-Plan-for-the-OGEA-101-TOGAF-Enterprise-Architecture-Part-1-Exam",
};

export const togafOgea101Questions: PracticeQuestionSet = {
  slug: "togaf-10-foundation-ogea-101",
  intro:
    "16 original OGEA-101 practice questions across the six topics of The Open Group's exam plan, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "TOGAF OGEA-101 Practice Questions with Answers (2026)",
    description:
      "16 free, original TOGAF Part 1 practice questions on core concepts, the ADM phases, techniques, governance and architecture content, each with a full explanation.",
  },
  questions: [
    /* ── Concepts (8 questions in the exam) ───────────────────────────────── */
    {
      id: "ogea101-d1-deliverable",
      domain: "d1",
      objective: "Concepts",
      difficulty: "foundation",
      question: "Which term describes a work product that is contractually specified and formally reviewed, agreed and signed off by stakeholders?",
      options: [
        { id: "A", text: "Artifact", rationale: "An artifact is an architectural work product describing an aspect of the architecture, such as a catalog, matrix or diagram." },
        { id: "B", text: "Building block", rationale: "A building block is a potentially reusable component of business, IT or architectural capability." },
        { id: "C", text: "Deliverable", rationale: "Correct. Deliverables are contractually specified and formally reviewed and signed off." },
        { id: "D", text: "Viewpoint", rationale: "A viewpoint is a specification of the conventions for constructing and using a view." },
      ],
      answer: "C",
      explanation:
        "Deliverables usually contain artifacts, and artifacts describe building blocks. Keeping the three apart is a frequent exam topic.",
      reference: PLAN,
    },
    {
      id: "ogea101-d1-view",
      domain: "d1",
      objective: "Concepts",
      difficulty: "intermediate",
      question: "How does a view relate to a viewpoint?",
      options: [
        { id: "A", text: "A view addresses stakeholder concerns, and the viewpoint defines the perspective and conventions from which the view is constructed", rationale: "Correct. A viewpoint is like a template; the view is what you see from it for a specific system." },
        { id: "B", text: "They are two names for the same thing", rationale: "The standard distinguishes the specification (viewpoint) from its application (view)." },
        { id: "C", text: "A viewpoint is a diagram and a view is a catalog", rationale: "Catalogs and diagrams are artifact types, not the distinction between view and viewpoint." },
        { id: "D", text: "A view is only used in the Technology Architecture", rationale: "Views can be produced in every architecture domain." },
      ],
      answer: "A",
      explanation:
        "Stakeholders have concerns; viewpoints are chosen to address those concerns; views apply the viewpoints to the architecture being described.",
      reference: PLAN,
    },
    {
      id: "ogea101-d1-continuum",
      domain: "d1",
      objective: "Concepts",
      difficulty: "intermediate",
      question: "What is the purpose of the Enterprise Continuum?",
      options: [
        { id: "A", text: "To schedule the projects in the Implementation and Migration Plan", rationale: "Project scheduling happens in Phases E and F, not in the Enterprise Continuum." },
        { id: "B", text: "To list all software licenses of the enterprise", rationale: "License inventories are not what the Enterprise Continuum is for." },
        { id: "C", text: "To replace the Architecture Repository", rationale: "The Continuum is a way of classifying the assets that the repository stores; it does not replace it." },
        { id: "D", text: "To classify architecture and solution assets from generic to organization-specific", rationale: "Correct. It provides a view and classification of assets, from foundation to organization-specific." },
      ],
      answer: "D",
      explanation:
        "The Enterprise Continuum helps architects find and reuse assets. The Architecture Repository is where those assets are actually stored.",
      reference: PLAN,
    },

    /* ── Introduction to the ADM (14 questions in the exam) ───────────────── */
    {
      id: "ogea101-d2-preliminary",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "foundation",
      question: "In which phase does the organization prepare for architecture work, for example by defining architecture principles and tailoring the framework?",
      options: [
        { id: "A", text: "Phase A: Architecture Vision", rationale: "Phase A defines the scope and vision of a specific architecture engagement." },
        { id: "B", text: "Preliminary Phase", rationale: "Correct. The Preliminary Phase prepares the organization, establishes the architecture capability and defines principles." },
        { id: "C", text: "Phase G: Implementation Governance", rationale: "Phase G provides architecture oversight of implementation projects." },
        { id: "D", text: "Phase H: Architecture Change Management", rationale: "Phase H manages changes to the architecture after it is in place." },
      ],
      answer: "B",
      explanation:
        "The Preliminary Phase answers how the enterprise will do architecture: who is involved, which principles apply and how the framework is adapted.",
      reference: PLAN,
    },
    {
      id: "ogea101-d2-phase-a",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "intermediate",
      question: "Which document, approved in Phase A, defines the scope and approach of an architecture project and acts as the agreement with the sponsor?",
      options: [
        { id: "A", text: "Architecture Contract", rationale: "Architecture contracts are typically agreed later, for example with implementation projects in Phase G." },
        { id: "B", text: "Implementation and Migration Plan", rationale: "This plan is finalized in Phase F." },
        { id: "C", text: "Statement of Architecture Work", rationale: "Correct. It is produced and approved in Phase A and defines scope, approach and schedule." },
        { id: "D", text: "Change Request", rationale: "Change requests are mainly handled in Phase H." },
      ],
      answer: "C",
      explanation:
        "A Request for Architecture Work usually triggers Phase A. The approved Statement of Architecture Work then governs the rest of the cycle.",
      reference: PLAN,
    },
    {
      id: "ogea101-d2-bcd",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "foundation",
      question: "Which ADM phases develop the Business, Information Systems and Technology Architectures?",
      options: [
        { id: "A", text: "Phases E, F and G", rationale: "These phases focus on solutions, migration planning and implementation governance." },
        { id: "B", text: "Phases B, C and D", rationale: "Correct. Phase B covers Business, Phase C Information Systems (data and application) and Phase D Technology Architecture." },
        { id: "C", text: "Phases G and H only", rationale: "These phases come after the architecture has been defined." },
        { id: "D", text: "Phases A, H and Preliminary", rationale: "These phases deal with vision, change management and preparation." },
      ],
      answer: "B",
      explanation:
        "Each of the three phases develops baseline and target architectures for its domain and performs a gap analysis between them.",
      reference: PLAN,
    },
    {
      id: "ogea101-d2-phase-e",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "intermediate",
      question: "Which phase is the first to be directly concerned with implementation, identifying delivery vehicles such as projects and programmes?",
      options: [
        { id: "A", text: "Phase E: Opportunities and Solutions", rationale: "Correct. Phase E consolidates gaps and identifies the projects, programmes and portfolios that will deliver the target architecture." },
        { id: "B", text: "Phase D: Technology Architecture", rationale: "Phase D defines the target technology architecture, not delivery vehicles." },
        { id: "C", text: "Phase B: Business Architecture", rationale: "Phase B defines the business architecture." },
        { id: "D", text: "Requirements Management", rationale: "Requirements Management is a continuous process at the center of the ADM." },
      ],
      answer: "A",
      explanation:
        "Phase F then prioritizes the work packages and finalizes the Implementation and Migration Plan, and Phase G governs the implementation itself.",
      reference: PLAN,
    },
    {
      id: "ogea101-d2-requirements",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "foundation",
      question: "What is special about Requirements Management in the ADM?",
      options: [
        { id: "A", text: "It is performed only once, at the end of the cycle", rationale: "Requirements are managed continuously, not only at the end." },
        { id: "B", text: "It is a continuous process that operates across all ADM phases", rationale: "Correct. It sits at the center of the ADM and identifies, stores and feeds requirements into every phase." },
        { id: "C", text: "It replaces Phase A", rationale: "Phase A still defines the vision; Requirements Management supports all phases." },
        { id: "D", text: "It is only relevant for the Technology Architecture", rationale: "Requirements affect every domain and phase." },
      ],
      answer: "B",
      explanation:
        "Requirements change throughout the cycle. Requirements Management makes sure those changes are captured and assessed in the relevant phases.",
      reference: PLAN,
    },
    {
      id: "ogea101-d2-phase-h",
      domain: "d2",
      objective: "Introduction to the ADM",
      difficulty: "intermediate",
      question: "After the target architecture is implemented, a new regulation affects several processes. Which phase assesses the change and decides whether a new ADM cycle is needed?",
      options: [
        { id: "A", text: "Phase F: Migration Planning", rationale: "Phase F plans the migration of an architecture being developed, not changes after implementation." },
        { id: "B", text: "Phase C: Information Systems Architectures", rationale: "Phase C develops data and application architectures within a cycle." },
        { id: "C", text: "Phase A: Architecture Vision", rationale: "Phase A starts a new cycle once one has been decided on; it does not assess incoming changes." },
        { id: "D", text: "Phase H: Architecture Change Management", rationale: "Correct. Phase H monitors changes and decides whether they can be handled within the current architecture or need a new cycle." },
      ],
      answer: "D",
      explanation:
        "Phase H keeps the architecture relevant after implementation. Larger changes may lead to a new Request for Architecture Work.",
      reference: PLAN,
    },

    /* ── Introduction to the ADM Techniques (6 questions in the exam) ─────── */
    {
      id: "ogea101-d3-gap",
      domain: "d3",
      objective: "Introduction to the ADM Techniques",
      difficulty: "foundation",
      question: "Which technique compares the baseline and target architectures to identify what must be added, removed or changed?",
      options: [
        { id: "A", text: "Stakeholder management", rationale: "Stakeholder management identifies stakeholders and their concerns." },
        { id: "B", text: "Business scenarios", rationale: "Business scenarios help discover and document business requirements." },
        { id: "C", text: "Gap analysis", rationale: "Correct. Gap analysis highlights shortfalls between the baseline and target architectures." },
        { id: "D", text: "Architecture principles", rationale: "Principles guide decisions but do not compare baseline and target." },
      ],
      answer: "C",
      explanation:
        "Gap analysis is used in Phases B, C and D and again in Phase E, where gaps are consolidated into work packages.",
      reference: PLAN,
    },
    {
      id: "ogea101-d3-stakeholder",
      domain: "d3",
      objective: "Introduction to the ADM Techniques",
      difficulty: "intermediate",
      question: "A senior manager has high power over the project but little interest in its details. According to stakeholder management, how should the architect treat this stakeholder?",
      options: [
        { id: "A", text: "Keep satisfied", rationale: "Correct. High-power, lower-interest stakeholders should be kept satisfied so they support the work." },
        { id: "B", text: "Ignore them, because their interest is low", rationale: "Their power means they can block or redirect the work." },
        { id: "C", text: "Manage closely as a key player", rationale: "This approach is for stakeholders with both high power and high interest." },
        { id: "D", text: "Keep informed with minimal effort", rationale: "This fits stakeholders with low power." },
      ],
      answer: "A",
      explanation:
        "The power/interest grid classifies stakeholders into key players, keep satisfied, keep informed and minimal effort. It guides the communication plan.",
      reference: PLAN,
    },

    /* ── Introduction to Applying the ADM (4 questions in the exam) ───────── */
    {
      id: "ogea101-d4-iteration",
      domain: "d4",
      objective: "Introduction to Applying the ADM",
      difficulty: "intermediate",
      question: "How does the TOGAF Standard describe the use of the ADM?",
      options: [
        { id: "A", text: "As a strict waterfall that must always be followed in the same order", rationale: "The standard explicitly supports iteration and adaptation." },
        { id: "B", text: "As a method that is only suitable for very large enterprises", rationale: "The ADM can be adapted to organizations and engagements of different sizes." },
        { id: "C", text: "As a method that replaces project management", rationale: "The ADM works alongside project and programme management; it does not replace them." },
        { id: "D", text: "As an iterative method that can be adapted, with iterations within and across phases", rationale: "Correct. The ADM is iterative and is tailored to the organization and engagement." },
      ],
      answer: "D",
      explanation:
        "Iteration happens across the whole cycle, between cycles and within phases. Scope, detail and time horizon are set for each engagement.",
      reference: PLAN,
    },
    {
      id: "ogea101-d4-scope",
      domain: "d4",
      objective: "Introduction to Applying the ADM",
      difficulty: "intermediate",
      question: "Which aspects are considered when defining the scope of an architecture engagement?",
      options: [
        { id: "A", text: "Only the IT budget", rationale: "Budget matters, but scope has several dimensions." },
        { id: "B", text: "Breadth of the enterprise, level of detail, architecture domains and time period", rationale: "Correct. These dimensions define how much of the enterprise and how much detail the work covers." },
        { id: "C", text: "The number of diagrams to be produced", rationale: "The number of diagrams is a result of scope, not a dimension of it." },
        { id: "D", text: "The software vendors already in use", rationale: "Existing vendors may be a constraint, not a scope dimension." },
      ],
      answer: "B",
      explanation:
        "Setting scope realistically keeps architecture work focused and deliverable within the available time and resources.",
      reference: PLAN,
    },

    /* ── Introduction to Architecture Governance (3 questions in the exam) ── */
    {
      id: "ogea101-d5-board",
      domain: "d5",
      objective: "Introduction to Architecture Governance",
      difficulty: "foundation",
      question: "Which body is typically responsible for ensuring that implementation projects comply with the architecture?",
      options: [
        { id: "A", text: "The Architecture Board", rationale: "Correct. The Architecture Board oversees the architecture, enforces compliance and resolves disputes." },
        { id: "B", text: "The help desk team", rationale: "The help desk supports users, not architecture compliance." },
        { id: "C", text: "Each software vendor", rationale: "Vendors are not responsible for the enterprise's architecture governance." },
        { id: "D", text: "The finance department alone", rationale: "Finance may be involved in investment decisions but does not govern architecture compliance." },
      ],
      answer: "A",
      explanation:
        "Compliance reviews and architecture contracts are key governance tools. The Architecture Board typically has executive sponsorship.",
      reference: PLAN,
    },

    /* ── Architecture Content (5 questions in the exam) ───────────────────── */
    {
      id: "ogea101-d6-artifacts",
      domain: "d6",
      objective: "Architecture Content",
      difficulty: "foundation",
      question: "Into which three categories are architecture artifacts classified?",
      options: [
        { id: "A", text: "Contracts, budgets and schedules", rationale: "These are management documents, not artifact categories." },
        { id: "B", text: "Principles, standards and guidelines", rationale: "These guide architecture decisions but are not the three artifact types." },
        { id: "C", text: "Catalogs, matrices and diagrams", rationale: "Correct. Catalogs list building blocks, matrices show relationships and diagrams present views." },
        { id: "D", text: "Projects, programmes and portfolios", rationale: "These are delivery vehicles identified in Phase E." },
      ],
      answer: "C",
      explanation:
        "Artifacts are generally classified as catalogs, matrices or diagrams. They are combined into deliverables that stakeholders review.",
      reference: PLAN,
    },
    {
      id: "ogea101-d6-building-blocks",
      domain: "d6",
      objective: "Architecture Content",
      difficulty: "intermediate",
      question: "What is the difference between an Architecture Building Block (ABB) and a Solution Building Block (SBB)?",
      options: [
        { id: "A", text: "There is no difference; the terms are interchangeable", rationale: "The standard distinguishes the two clearly." },
        { id: "B", text: "ABBs are always software, SBBs are always hardware", rationale: "Both can describe many kinds of capability, not only software or hardware." },
        { id: "C", text: "SBBs describe required capabilities, ABBs describe specific products", rationale: "This reverses the definitions." },
        { id: "D", text: "ABBs describe required capability and shape the specification; SBBs are components that will implement it, possibly product- or vendor-specific", rationale: "Correct. ABBs capture requirements and SBBs realize them." },
      ],
      answer: "D",
      explanation:
        "ABBs are defined during architecture development; SBBs are identified mainly in Phase E, when the architecture is mapped to real solutions.",
      reference: PLAN,
    },
  ],
};
