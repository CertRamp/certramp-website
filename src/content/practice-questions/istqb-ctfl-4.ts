import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISTQB CTFL v4.0 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISTQB: Certified Tester Foundation Level v4.0",
  url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
};

export const istqbCtfl4Questions: PracticeQuestionSet = {
  slug: "istqb-ctfl-4",
  intro:
    "12 original CTFL v4.0 practice questions across the six syllabus chapters, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "ISTQB CTFL v4.0 Practice Questions with Answers (2026)",
    description:
      "12 free, original ISTQB Foundation Level practice questions on testing principles, SDLC, reviews, test techniques, test management and tools.",
  },
  questions: [
    {
      id: "ctfl4-01",
      domain: "d1",
      objective: "Fundamentals of Testing",
      difficulty: "foundation",
      question:
        "A developer makes a mistake in the code, which leads to a defect. When the code runs, the system shows a wrong result. What is the wrong result called?",
      options: [
        {
          id: "A",
          text: "An error",
          rationale: "An error is the human mistake.",
        },
        {
          id: "B",
          text: "A defect",
          rationale: "The defect is the flaw in the code.",
        },
        {
          id: "C",
          text: "A failure",
          rationale:
            "Correct. A failure is the observable deviation when a defect is executed.",
        },
        {
          id: "D",
          text: "A test basis",
          rationale: "The test basis is the source for test design.",
        },
      ],
      answer: "C",
      explanation:
        "Errors cause defects, and defects can cause failures when executed.",
      reference: REF,
    },
    {
      id: "ctfl4-02",
      domain: "d1",
      objective: "Fundamentals of Testing",
      difficulty: "intermediate",
      question:
        "A team runs the same regression tests for months, and they no longer find new defects. Which testing principle describes this?",
      options: [
        {
          id: "A",
          text: "Exhaustive testing is impossible",
          rationale:
            "This principle is about the impossibility of testing everything.",
        },
        {
          id: "B",
          text: "Tests wear out",
          rationale:
            "Correct. Repeating the same tests becomes less effective at finding new defects.",
        },
        {
          id: "C",
          text: "Defects cluster together",
          rationale: "This principle is about defect distribution.",
        },
        {
          id: "D",
          text: "Testing shows the presence, not the absence of defects",
          rationale: "This principle is about what testing can prove.",
        },
      ],
      answer: "B",
      explanation:
        "Tests should be reviewed and new tests added to keep finding defects.",
      reference: REF,
    },
    {
      id: "ctfl4-03",
      domain: "d2",
      objective: "Testing Throughout the Software Development Lifecycle",
      difficulty: "foundation",
      question:
        "Which test level focuses on the interactions between components or systems?",
      options: [
        {
          id: "A",
          text: "Component testing",
          rationale:
            "Component testing checks individual components in isolation.",
        },
        {
          id: "B",
          text: "Static testing",
          rationale: "Static testing is not a test level.",
        },
        {
          id: "C",
          text: "Acceptance testing",
          rationale:
            "Acceptance testing checks readiness for use by the business or users.",
        },
        {
          id: "D",
          text: "Integration testing",
          rationale:
            "Correct. Integration testing focuses on interfaces and interactions.",
        },
      ],
      answer: "D",
      explanation:
        "Component integration and system integration testing are two forms of integration testing.",
      reference: REF,
    },
    {
      id: "ctfl4-04",
      domain: "d2",
      objective: "Testing Throughout the Software Development Lifecycle",
      difficulty: "intermediate",
      question:
        "After a bug fix, the team checks that the fix works and that nothing else broke. Which two test types are these?",
      options: [
        {
          id: "A",
          text: "Confirmation testing and regression testing",
          rationale:
            "Correct. Confirmation testing checks the fix; regression testing checks for side effects.",
        },
        {
          id: "B",
          text: "Performance testing and usability testing",
          rationale: "These are non-functional test types.",
        },
        {
          id: "C",
          text: "Component testing and acceptance testing",
          rationale: "These are test levels.",
        },
        {
          id: "D",
          text: "Static testing and reviews",
          rationale: "These do not execute the fixed code.",
        },
      ],
      answer: "A",
      explanation: "Regression tests are good candidates for automation.",
      reference: REF,
    },
    {
      id: "ctfl4-05",
      domain: "d3",
      objective: "Static Testing",
      difficulty: "foundation",
      question: "Which statement about static testing is correct?",
      options: [
        {
          id: "A",
          text: "It requires executing the software",
          rationale: "Static testing examines work products without execution.",
        },
        {
          id: "B",
          text: "It can find defects early, for example in requirements, before code exists",
          rationale:
            "Correct. Reviews and static analysis find defects early and cheaply.",
        },
        {
          id: "C",
          text: "It only applies to source code",
          rationale:
            "It applies to many work products, such as requirements and test cases.",
        },
        {
          id: "D",
          text: "It replaces dynamic testing completely",
          rationale: "Static and dynamic testing complement each other.",
        },
      ],
      answer: "B",
      explanation: "Defects found early are usually much cheaper to fix.",
      reference: REF,
    },
    {
      id: "ctfl4-06",
      domain: "d4",
      objective: "Test Analysis and Design",
      difficulty: "intermediate",
      question:
        "An input field accepts whole numbers from 1 to 100. Using two-value boundary value analysis, which values should be tested?",
      options: [
        {
          id: "A",
          text: "1, 50, 100",
          rationale: "50 is a middle value, not a boundary value.",
        },
        {
          id: "B",
          text: "1 and 100 only",
          rationale: "The invalid neighbors 0 and 101 are missing.",
        },
        {
          id: "C",
          text: "-1, 0, 101, 102",
          rationale: "These miss the valid boundaries 1 and 100.",
        },
        {
          id: "D",
          text: "0, 1, 100, 101",
          rationale:
            "Correct. Each boundary and its closest invalid neighbor are tested.",
        },
      ],
      answer: "D",
      explanation:
        "Three-value boundary value analysis also tests the value on the other side of each boundary, such as 2 and 99.",
      reference: REF,
    },
    {
      id: "ctfl4-07",
      domain: "d4",
      objective: "Test Analysis and Design",
      difficulty: "intermediate",
      question:
        "An age field divides users into children (0–12), teenagers (13–17) and adults (18 and older). What is the minimum number of valid test values to cover all valid equivalence partitions?",
      options: [
        {
          id: "A",
          text: "One",
          rationale: "One value covers only one partition.",
        },
        {
          id: "B",
          text: "Two",
          rationale: "Two values leave one partition untested.",
        },
        {
          id: "C",
          text: "Three",
          rationale: "Correct. One value from each valid partition is enough.",
        },
        {
          id: "D",
          text: "Eighteen",
          rationale:
            "Equivalence partitioning does not require testing every value.",
        },
      ],
      answer: "C",
      explanation:
        "Invalid partitions, such as negative ages, need additional tests.",
      reference: REF,
    },
    {
      id: "ctfl4-08",
      domain: "d4",
      objective: "Test Analysis and Design",
      difficulty: "intermediate",
      question:
        "A discount depends on two conditions: membership (yes/no) and order value above 100 (yes/no). Which technique systematically covers all combinations?",
      options: [
        {
          id: "A",
          text: "Decision table testing",
          rationale:
            "Correct. Decision tables show combinations of conditions and the resulting actions.",
        },
        {
          id: "B",
          text: "Boundary value analysis",
          rationale: "This focuses on boundaries of ranges.",
        },
        {
          id: "C",
          text: "Statement coverage",
          rationale: "This is a white-box coverage measure.",
        },
        {
          id: "D",
          text: "Error guessing",
          rationale: "Error guessing is experience-based, not systematic.",
        },
      ],
      answer: "A",
      explanation:
        "With two binary conditions, a full decision table has four combinations.",
      reference: REF,
    },
    {
      id: "ctfl4-09",
      domain: "d4",
      objective: "Test Analysis and Design",
      difficulty: "foundation",
      question:
        "Which technique uses the tester's knowledge and experience to anticipate likely defects?",
      options: [
        {
          id: "A",
          text: "Equivalence partitioning",
          rationale: "This is a black-box technique based on partitions.",
        },
        {
          id: "B",
          text: "State transition testing",
          rationale: "This is based on states and transitions.",
        },
        {
          id: "C",
          text: "Branch testing",
          rationale: "This is a white-box technique.",
        },
        {
          id: "D",
          text: "Error guessing",
          rationale:
            "Correct. Error guessing is an experience-based technique.",
        },
      ],
      answer: "D",
      explanation:
        "Exploratory testing and checklist-based testing are other experience-based techniques.",
      reference: REF,
    },
    {
      id: "ctfl4-10",
      domain: "d5",
      objective: "Managing the Test Activities",
      difficulty: "intermediate",
      question:
        "Two features have equal effort, but a failure in feature A would cause much higher financial damage. How should testing be prioritized under risk-based testing?",
      options: [
        {
          id: "A",
          text: "Test feature A more thoroughly and earlier",
          rationale: "Correct. Higher risk means higher test priority.",
        },
        {
          id: "B",
          text: "Test both equally regardless of risk",
          rationale: "This ignores risk.",
        },
        {
          id: "C",
          text: "Test feature B first because it is easier",
          rationale: "Ease is not the main criterion.",
        },
        {
          id: "D",
          text: "Do not test feature A because it is risky",
          rationale: "Risky areas need more testing, not less.",
        },
      ],
      answer: "A",
      explanation: "Risk level combines likelihood and impact.",
      reference: REF,
    },
    {
      id: "ctfl4-11",
      domain: "d5",
      objective: "Managing the Test Activities",
      difficulty: "foundation",
      question:
        "Which information is most important in a defect report so that developers can reproduce the problem?",
      options: [
        {
          id: "A",
          text: "The tester's opinion of the developer",
          rationale: "Opinions are not useful for reproduction.",
        },
        {
          id: "B",
          text: "Steps to reproduce, expected and actual results, and the test environment",
          rationale: "Correct. These details make the defect reproducible.",
        },
        {
          id: "C",
          text: "Only the date",
          rationale: "A date alone does not help reproduce the defect.",
        },
        {
          id: "D",
          text: "Only the severity",
          rationale: "Severity helps prioritization but not reproduction.",
        },
      ],
      answer: "B",
      explanation: "Good defect reports are clear, objective and complete.",
      reference: REF,
    },
    {
      id: "ctfl4-12",
      domain: "d6",
      objective: "Test Tools",
      difficulty: "foundation",
      question: "What is a typical benefit of test automation?",
      options: [
        {
          id: "A",
          text: "It removes the need for any manual testing",
          rationale:
            "Some testing, such as exploratory testing, still needs people.",
        },
        {
          id: "B",
          text: "It requires no maintenance",
          rationale: "Automated tests need maintenance as the system changes.",
        },
        {
          id: "C",
          text: "It allows repetitive tests such as regression tests to be run faster and more consistently",
          rationale: "Correct. Automation reduces repetitive manual work.",
        },
        {
          id: "D",
          text: "It guarantees that the software has no defects",
          rationale: "No testing can guarantee that.",
        },
      ],
      answer: "C",
      explanation:
        "Risks include unrealistic expectations and underestimating maintenance effort.",
      reference: REF,
    },
  ],
};
