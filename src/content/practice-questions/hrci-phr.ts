import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PHR sample questions: ORIGINAL questions written by CertRamp against HRCI's published functional
 * areas. Not real exam content. General U.S. employment-law concepts only; not legal advice.
 */
const REF = { label: "HRCI: Professional in Human Resources (PHR)", url: "https://www.hrci.org/our-programs/our-certifications/phr" };

export const phrQuestions: PracticeQuestionSet = {
  slug: "hrci-phr",
  intro:
    "12 original HRCI PHR practice questions across all seven functional areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "PHR Practice Questions (2026): Free Sample Questions",
    description: "12 free, original HRCI PHR practice questions on employee relations, FLSA, FMLA, ADA, total rewards, talent acquisition and HR data.",
  },
  questions: [
    {
      id: "phr-01", domain: "d1", objective: "Business Management", difficulty: "foundation",
      question: "HR is asked to support a new company strategy to expand into a new market. What should HR do first?",
      options: [
        { id: "A", text: "Understand the strategy's people requirements and align HR plans to them", rationale: "Correct. HR strategy follows business strategy." },
        { id: "B", text: "Rewrite the employee handbook", rationale: "Not the first step." },
        { id: "C", text: "Freeze all hiring", rationale: "Contradicts expansion." },
        { id: "D", text: "Change the payroll provider", rationale: "Not related." },
      ],
      answer: "A", explanation: "Workforce planning then turns needs into actions.", reference: REF,
    },
    {
      id: "phr-02", domain: "d2", objective: "Lawful selection", difficulty: "intermediate",
      question: "Which interview question is most likely to create legal risk?",
      options: [
        { id: "A", text: "\"Do you plan to have children soon?\"", rationale: "Correct. It invites discrimination claims and is not job-related." },
        { id: "B", text: "\"Can you work the required schedule?\"", rationale: "Job-related." },
        { id: "C", text: "\"Tell me about a project you led.\"", rationale: "Job-related." },
        { id: "D", text: "\"Are you legally authorised to work in the U.S.?\"", rationale: "Generally permitted when asked of all candidates." },
      ],
      answer: "A", explanation: "Keep questions consistent and job-related.", reference: REF,
    },
    {
      id: "phr-03", domain: "d2", objective: "Workforce planning", difficulty: "intermediate",
      question: "Several senior engineers will retire within two years. What is the best long-term response?",
      options: [
        { id: "A", text: "Succession planning with knowledge transfer and development of internal candidates", rationale: "Correct. It prepares for the gap before it opens." },
        { id: "B", text: "Wait until they leave, then hire", rationale: "Knowledge is lost." },
        { id: "C", text: "Ask them not to retire", rationale: "Not a plan." },
        { id: "D", text: "Cut the engineering team", rationale: "Ignores the need." },
      ],
      answer: "A", explanation: "Combine internal development with external hiring where needed.", reference: REF,
    },
    {
      id: "phr-04", domain: "d3", objective: "Learning and Development", difficulty: "foundation",
      question: "What should be done before designing a new training programme?",
      options: [
        { id: "A", text: "A needs assessment to find the actual performance gap", rationale: "Correct. Training must address a real need." },
        { id: "B", text: "Book the largest room", rationale: "Logistics come later." },
        { id: "C", text: "Buy a learning platform", rationale: "Premature." },
        { id: "D", text: "Make it mandatory for everyone", rationale: "May not fit the need." },
      ],
      answer: "A", explanation: "The ADDIE model starts with analysis.", reference: REF,
    },
    {
      id: "phr-05", domain: "d4", objective: "FLSA exemption", difficulty: "intermediate",
      question: "An employee is paid a salary. Does that alone make them exempt from FLSA overtime?",
      options: [
        { id: "A", text: "No. Exemption also depends on the salary level and the job duties tests", rationale: "Correct. Salary basis alone is not enough." },
        { id: "B", text: "Yes, all salaried employees are exempt", rationale: "A common misconception." },
        { id: "C", text: "Yes, if the job title includes 'manager'", rationale: "Titles do not decide exemption." },
        { id: "D", text: "No, nobody can be exempt", rationale: "Exemptions exist." },
      ],
      answer: "A", explanation: "Misclassification can lead to back-pay liability.", reference: REF,
    },
    {
      id: "phr-06", domain: "d4", objective: "Total Rewards", difficulty: "intermediate",
      question: "Pay for one job is well below market and turnover is rising. What should HR do first?",
      options: [
        { id: "A", text: "Benchmark the job against salary survey data and review the pay range", rationale: "Correct. Decisions should rest on market data." },
        { id: "B", text: "Give everyone the same raise", rationale: "Not targeted." },
        { id: "C", text: "Ignore it until exit interviews are done", rationale: "Turnover continues." },
        { id: "D", text: "Remove the job title", rationale: "Not related." },
      ],
      answer: "A", explanation: "Also check internal equity before adjusting.", reference: REF,
    },
    {
      id: "phr-07", domain: "d5", objective: "Employee Engagement", difficulty: "intermediate",
      question: "An engagement survey shows low trust in management. What makes the next survey credible?",
      options: [
        { id: "A", text: "Share results, act on key issues and communicate the actions taken", rationale: "Correct. Visible follow-through builds trust." },
        { id: "B", text: "Keep results confidential from employees", rationale: "Reduces trust." },
        { id: "C", text: "Stop doing surveys", rationale: "Loses feedback." },
        { id: "D", text: "Identify who answered negatively", rationale: "Breaks confidentiality." },
      ],
      answer: "A", explanation: "Surveys without action lower engagement.", reference: REF,
    },
    {
      id: "phr-08", domain: "d5", objective: "Performance management", difficulty: "foundation",
      question: "What makes performance feedback most effective?",
      options: [
        { id: "A", text: "Timely, specific feedback tied to clear expectations", rationale: "Correct. Employees know what to change." },
        { id: "B", text: "Feedback only once a year", rationale: "Too late to help." },
        { id: "C", text: "General comments about attitude", rationale: "Not actionable." },
        { id: "D", text: "Comparing employees publicly", rationale: "Damaging." },
      ],
      answer: "A", explanation: "Document feedback consistently.", reference: REF,
    },
    {
      id: "phr-09", domain: "d6", objective: "Workplace investigations", difficulty: "intermediate",
      question: "An employee reports harassment by a supervisor. What should HR do?",
      options: [
        { id: "A", text: "Start a prompt, impartial investigation and protect the employee from retaliation", rationale: "Correct. Prompt action and anti-retaliation are essential." },
        { id: "B", text: "Ask the employee to sort it out directly", rationale: "Shifts responsibility." },
        { id: "C", text: "Wait for a second complaint", rationale: "Delays action." },
        { id: "D", text: "Transfer the complaining employee", rationale: "May look like retaliation." },
      ],
      answer: "A", explanation: "Document findings and take appropriate corrective action.", reference: REF,
    },
    {
      id: "phr-10", domain: "d6", objective: "ADA accommodation", difficulty: "advanced",
      question: "An employee with a disability requests a modified schedule. What is the employer's next step?",
      options: [
        { id: "A", text: "Engage in the interactive process to find a reasonable accommodation", rationale: "Correct. The ADA expects a good-faith dialogue." },
        { id: "B", text: "Deny it because schedules are fixed", rationale: "Skips the required assessment." },
        { id: "C", text: "Ask for the employee's full medical history", rationale: "Overreaching." },
        { id: "D", text: "Tell coworkers about the disability", rationale: "Breaches confidentiality." },
      ],
      answer: "A", explanation: "An accommodation may be refused only for undue hardship.", reference: REF,
    },
    {
      id: "phr-11", domain: "d6", objective: "FMLA", difficulty: "intermediate",
      question: "An eligible employee needs time off for their own serious health condition. Under the FMLA, what does the employee generally receive?",
      options: [
        { id: "A", text: "Job-protected unpaid leave with continued group health coverage", rationale: "Correct. FMLA leave is unpaid but job-protected." },
        { id: "B", text: "Fully paid leave by federal law", rationale: "FMLA leave is unpaid." },
        { id: "C", text: "No protection", rationale: "Eligible employees are protected." },
        { id: "D", text: "Automatic termination", rationale: "Prohibited interference." },
      ],
      answer: "A", explanation: "Employees may use paid leave concurrently under employer policy.", reference: REF,
    },
    {
      id: "phr-12", domain: "d7", objective: "HR Information Management", difficulty: "intermediate",
      question: "Employee medical documents are stored in the general personnel file. What should change?",
      options: [
        { id: "A", text: "Store medical information separately and confidentially with restricted access", rationale: "Correct. Medical records need separate, confidential storage." },
        { id: "B", text: "Nothing; one file is simpler", rationale: "Exposes sensitive data." },
        { id: "C", text: "Email them to the manager", rationale: "Increases exposure." },
        { id: "D", text: "Delete them immediately", rationale: "May breach retention rules." },
      ],
      answer: "A", explanation: "Apply role-based access in the HRIS.", reference: REF,
    },
  ],
};
