import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISTQB CTAL-TM v3.0 sample questions: ORIGINAL questions written by CertRamp against the syllabus.
 * Not real exam content.
 */
const REF = {
  label: "ISTQB: CTAL-TM v3.0",
  url: "https://istqb.org/certifications/certified-tester-advanced-level-test-management-ctal-tm-v3-0/",
};

export const istqbCtalTmQuestions: PracticeQuestionSet = {
  slug: "istqb-ctal-tm",
  intro:
    "12 original ISTQB Advanced Level Test Management (CTAL-TM v3.0) practice questions across the three syllabus chapters. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "ISTQB CTAL-TM v3.0 Practice Questions (2026)",
    description: "12 free, original CTAL-TM practice questions on risk-based testing, test strategy, metrics, estimation, defect management and the test team.",
  },
  questions: [
    {
      id: "ctaltm-01", domain: "d1", objective: "1.3 Risk-Based Testing", difficulty: "intermediate",
      question: "A payment feature has high likelihood and high impact of failure. How should this influence testing?",
      options: [
        { id: "A", text: "Test it earlier and more thoroughly, with more rigorous techniques", rationale: "Correct. Risk level drives priority and depth." },
        { id: "B", text: "Test it last", rationale: "Delays finding critical defects." },
        { id: "C", text: "Test all features equally", rationale: "Ignores risk." },
        { id: "D", text: "Skip it because developers tested it", rationale: "Does not address risk." },
      ],
      answer: "A", explanation: "Re-assess risks as the project progresses.", reference: REF,
    },
    {
      id: "ctaltm-02", domain: "d1", objective: "1.3 Risk-Based Testing", difficulty: "foundation",
      question: "Who should normally take part in identifying product risks?",
      options: [
        { id: "A", text: "A broad group of stakeholders, such as business, development, operations and testing", rationale: "Correct. Different views find more risks." },
        { id: "B", text: "Only the test manager", rationale: "Too narrow." },
        { id: "C", text: "Only the customer", rationale: "Misses technical risks." },
        { id: "D", text: "Nobody; risks appear during testing", rationale: "Too late." },
      ],
      answer: "A", explanation: "Workshops and interviews are common techniques.", reference: REF,
    },
    {
      id: "ctaltm-03", domain: "d1", objective: "1.4 The Project Test Strategy", difficulty: "intermediate",
      question: "A safety-related product must comply with an industry standard. Which strategy element fits best?",
      options: [
        { id: "A", text: "A standard-compliant (methodical) approach that follows the required standard", rationale: "Correct. The strategy reflects regulatory needs." },
        { id: "B", text: "Purely exploratory testing without records", rationale: "Lacks required evidence." },
        { id: "C", text: "No testing until release", rationale: "Unacceptable." },
        { id: "D", text: "Only user acceptance testing", rationale: "Insufficient coverage." },
      ],
      answer: "A", explanation: "Strategies often combine several approaches.", reference: REF,
    },
    {
      id: "ctaltm-04", domain: "d1", objective: "1.2 The Context of Testing", difficulty: "intermediate",
      question: "A team moves from a sequential model to short agile iterations. What changes most for test management?",
      options: [
        { id: "A", text: "Testing becomes continuous within each iteration, with testers working closely in the team", rationale: "Correct. Test activities follow the lifecycle." },
        { id: "B", text: "Testing happens only at the end of the project", rationale: "Sequential thinking." },
        { id: "C", text: "Test management is no longer needed", rationale: "It changes, but remains." },
        { id: "D", text: "Defects are no longer tracked", rationale: "Still needed." },
      ],
      answer: "A", explanation: "Adapt the test process to the lifecycle and context.", reference: REF,
    },
    {
      id: "ctaltm-05", domain: "d1", objective: "1.5 Improving the Test Process", difficulty: "advanced",
      question: "Many defects escape to production. What is a sensible first step to improve the test process?",
      options: [
        { id: "A", text: "Analyse escaped defects to find root causes and target improvements", rationale: "Correct. Improvement starts with understanding causes." },
        { id: "B", text: "Double the number of test cases at random", rationale: "Not targeted." },
        { id: "C", text: "Replace all testers", rationale: "Not evidence-based." },
        { id: "D", text: "Stop reporting defects", rationale: "Hides the problem." },
      ],
      answer: "A", explanation: "Model-based or analytical approaches can guide improvement.", reference: REF,
    },
    {
      id: "ctaltm-06", domain: "d1", objective: "1.6 Test Tools", difficulty: "intermediate",
      question: "Before buying a test automation tool for the whole organisation, what should a test manager do?",
      options: [
        { id: "A", text: "Run a pilot project to check fit, benefits and costs", rationale: "Correct. A pilot reduces the risk of a poor choice." },
        { id: "B", text: "Buy the most popular tool", rationale: "May not fit the context." },
        { id: "C", text: "Let each tester choose a different tool", rationale: "Inconsistent." },
        { id: "D", text: "Automate everything immediately", rationale: "Unrealistic." },
      ],
      answer: "A", explanation: "Consider total cost of ownership, not just licences.", reference: REF,
    },
    {
      id: "ctaltm-07", domain: "d2", objective: "2.1 Test Metrics", difficulty: "intermediate",
      question: "Management wants to know whether the product is ready for release. Which metric set is most useful?",
      options: [
        { id: "A", text: "Residual risk, open defects by severity and coverage of requirements", rationale: "Correct. It shows product quality and remaining risk." },
        { id: "B", text: "Number of tester working hours only", rationale: "Effort, not quality." },
        { id: "C", text: "Number of meetings held", rationale: "Not relevant." },
        { id: "D", text: "Lines of test code written", rationale: "Activity, not quality." },
      ],
      answer: "A", explanation: "Choose metrics that answer stakeholders' questions.", reference: REF,
    },
    {
      id: "ctaltm-08", domain: "d2", objective: "2.2 Test Estimation", difficulty: "intermediate",
      question: "There is good historical data from similar projects. Which estimation approach fits best?",
      options: [
        { id: "A", text: "A metrics-based approach using the historical data", rationale: "Correct. Past data gives grounded estimates." },
        { id: "B", text: "Guessing without data", rationale: "Unreliable." },
        { id: "C", text: "Using the deadline as the estimate", rationale: "Not an estimate." },
        { id: "D", text: "Copying another team's number", rationale: "Ignores context." },
      ],
      answer: "A", explanation: "Expert-based techniques like Wideband Delphi complement it.", reference: REF,
    },
    {
      id: "ctaltm-09", domain: "d2", objective: "2.3 Defect Management", difficulty: "foundation",
      question: "What should a good defect report allow a developer to do?",
      options: [
        { id: "A", text: "Reproduce the problem and understand its impact", rationale: "Correct. Clear steps, expected and actual results, and severity." },
        { id: "B", text: "Identify who to blame", rationale: "Not the purpose." },
        { id: "C", text: "Skip fixing it", rationale: "Not the purpose." },
        { id: "D", text: "Replace the test plan", rationale: "Not related." },
      ],
      answer: "A", explanation: "Defect data also supports process improvement.", reference: REF,
    },
    {
      id: "ctaltm-10", domain: "d2", objective: "2.3 Defect Management", difficulty: "advanced",
      question: "Developers and testers keep arguing whether reports are defects or intended behaviour. What helps most?",
      options: [
        { id: "A", text: "An agreed defect workflow with triage involving business, development and test", rationale: "Correct. Triage resolves disputes with the right people." },
        { id: "B", text: "Letting testers decide alone", rationale: "One-sided." },
        { id: "C", text: "Letting developers close disputed reports", rationale: "One-sided." },
        { id: "D", text: "Stopping defect reporting", rationale: "Hides issues." },
      ],
      answer: "A", explanation: "Clear requirements reduce such disputes.", reference: REF,
    },
    {
      id: "ctaltm-11", domain: "d3", objective: "3.1 The Test Team", difficulty: "intermediate",
      question: "The team lacks security testing skills that the project needs in three months. What should the test manager do?",
      options: [
        { id: "A", text: "Assess skills gaps and plan training, hiring or external support in time", rationale: "Correct. Plan capability against needs." },
        { id: "B", text: "Ignore security testing", rationale: "Leaves risk." },
        { id: "C", text: "Wait until the project starts", rationale: "Too late." },
        { id: "D", text: "Ask developers to skip security", rationale: "Leaves risk." },
      ],
      answer: "A", explanation: "Skills assessments help plan team development.", reference: REF,
    },
    {
      id: "ctaltm-12", domain: "d3", objective: "3.2 Stakeholder Relationships", difficulty: "intermediate",
      question: "A sponsor ignores weekly detailed test reports. What should the test manager change?",
      options: [
        { id: "A", text: "Tailor reporting to the sponsor's needs, for example a short summary of risks and readiness", rationale: "Correct. Reports should fit the audience." },
        { id: "B", text: "Send longer reports", rationale: "Worsens the problem." },
        { id: "C", text: "Stop reporting", rationale: "Loses communication." },
        { id: "D", text: "Report only to testers", rationale: "Misses stakeholders." },
      ],
      answer: "A", explanation: "Agree content and frequency with each stakeholder group.", reference: REF,
    },
  ],
};
