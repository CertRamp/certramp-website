import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PECB ISO 22301 Lead Implementer sample questions: ORIGINAL questions written by CertRamp against the
 * published domains. Not real exam content. Three options per question, like the PECB format.
 */
const REF = {
  label: "PECB: ISO 22301 Lead Implementer",
  url: "https://pecb.com/en/education-and-certification-for-individuals/iso-22301/iso-22301-lead-implementer",
};

export const iso22301LeadImplementerQuestions: PracticeQuestionSet = {
  slug: "iso-22301-lead-implementer",
  intro:
    "12 original ISO 22301 Lead Implementer practice questions across the seven PECB domains, with three options each like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "ISO 22301 Lead Implementer Practice Questions (2026)",
    description: "12 free, original ISO 22301 Lead Implementer practice questions on BIA, RTO and RPO, strategies, plans, exercises, audit and improvement.",
  },
  questions: [
    {
      id: "bcli-01", domain: "d1", objective: "BCMS concepts", difficulty: "foundation",
      question: "What is the maximum time after a disruption within which an activity must be resumed called?",
      options: [
        { id: "A", text: "Recovery time objective (RTO)", rationale: "Correct. The target time to resume." },
        { id: "B", text: "Recovery point objective (RPO)", rationale: "The point to which data must be restored." },
        { id: "C", text: "Mean time between failures", rationale: "A reliability metric." },
      ],
      answer: "A", explanation: "RTO must be shorter than the maximum tolerable period of disruption.", reference: REF,
    },
    {
      id: "bcli-02", domain: "d2", objective: "Initiation", difficulty: "intermediate",
      question: "What is the most important condition before starting a BCMS implementation project?",
      options: [
        { id: "A", text: "Top management commitment, including resources and a clear mandate", rationale: "Correct. Without it the project stalls." },
        { id: "B", text: "Buying business continuity software", rationale: "A tool, not a precondition." },
        { id: "C", text: "Running a full-scale exercise", rationale: "Comes much later." },
      ],
      answer: "A", explanation: "A business case helps secure commitment.", reference: REF,
    },
    {
      id: "bcli-03", domain: "d3", objective: "Context and scope", difficulty: "intermediate",
      question: "When defining the BCMS scope, what must the organisation consider?",
      options: [
        { id: "A", text: "Its products and services, interested parties' requirements and its internal and external context", rationale: "Correct. Scope follows context and requirements." },
        { id: "B", text: "Only the IT department", rationale: "Too narrow by default." },
        { id: "C", text: "Only what the auditor prefers", rationale: "Scope is the organisation's decision." },
      ],
      answer: "A", explanation: "Exclusions must be documented and explained.", reference: REF,
    },
    {
      id: "bcli-04", domain: "d3", objective: "Business impact analysis", difficulty: "intermediate",
      question: "What is the main output of a business impact analysis?",
      options: [
        { id: "A", text: "Prioritised activities with their timeframes for resumption and the resources they need", rationale: "Correct. The BIA drives priorities and requirements." },
        { id: "B", text: "A list of all IT assets", rationale: "An inventory, not a BIA." },
        { id: "C", text: "The audit programme", rationale: "Not a BIA output." },
      ],
      answer: "A", explanation: "Impacts are assessed over time to set priorities.", reference: REF,
    },
    {
      id: "bcli-05", domain: "d3", objective: "Risk assessment", difficulty: "advanced",
      question: "In which order should the BIA, risk assessment and strategy selection normally happen?",
      options: [
        { id: "A", text: "BIA and risk assessment first, then strategies and solutions based on their results", rationale: "Correct. Strategies must meet the identified requirements." },
        { id: "B", text: "Strategies first, then the BIA to justify them", rationale: "Reverses the logic." },
        { id: "C", text: "Only a risk assessment; the BIA is optional", rationale: "The BIA is required." },
      ],
      answer: "A", explanation: "Both analyses inform the choice of strategies.", reference: REF,
    },
    {
      id: "bcli-06", domain: "d4", objective: "Business continuity strategies", difficulty: "intermediate",
      question: "The BIA sets an RTO of 4 hours for order processing, but the current recovery solution takes 2 days. What should happen?",
      options: [
        { id: "A", text: "Select a strategy and solution that can achieve the 4-hour RTO, or have management formally revisit the requirement", rationale: "Correct. Capability must match requirements." },
        { id: "B", text: "Keep the current solution and change nothing", rationale: "Leaves a known gap." },
        { id: "C", text: "Change the RTO to 2 days without approval", rationale: "Not a valid decision path." },
      ],
      answer: "A", explanation: "Cost and risk appetite influence the choice.", reference: REF,
    },
    {
      id: "bcli-07", domain: "d4", objective: "Plans and procedures", difficulty: "foundation",
      question: "What must a business continuity plan clearly define?",
      options: [
        { id: "A", text: "Roles and responsibilities, actions to take, and how to communicate during a disruption", rationale: "Correct. Plans must be usable under pressure." },
        { id: "B", text: "The company's marketing strategy", rationale: "Not related." },
        { id: "C", text: "Annual budget figures only", rationale: "Not a plan." },
      ],
      answer: "A", explanation: "Plans should be concise and accessible when systems are down.", reference: REF,
    },
    {
      id: "bcli-08", domain: "d4", objective: "Exercise programme", difficulty: "intermediate",
      question: "Why should business continuity exercises be planned as a programme?",
      options: [
        { id: "A", text: "To test procedures regularly over time and improve them from the results", rationale: "Correct. Exercising is ongoing and consistent with the BCMS scope." },
        { id: "B", text: "Because one exercise per decade is enough", rationale: "Too infrequent." },
        { id: "C", text: "To avoid documenting results", rationale: "Results must be reported." },
      ],
      answer: "A", explanation: "Start with tabletop exercises and increase realism.", reference: REF,
    },
    {
      id: "bcli-09", domain: "d5", objective: "Internal audit", difficulty: "intermediate",
      question: "Who should perform internal audits of the BCMS?",
      options: [
        { id: "A", text: "Competent auditors who are objective and impartial towards the area audited", rationale: "Correct. Auditors must not audit their own work." },
        { id: "B", text: "The person who wrote the plans", rationale: "Not impartial." },
        { id: "C", text: "Only the certification body", rationale: "That is an external audit." },
      ],
      answer: "A", explanation: "Internal audits feed the management review.", reference: REF,
    },
    {
      id: "bcli-10", domain: "d5", objective: "Management review", difficulty: "foundation",
      question: "What is the purpose of the management review?",
      options: [
        { id: "A", text: "To ensure the BCMS remains suitable, adequate and effective, and decide on changes", rationale: "Correct. Top management steers the system." },
        { id: "B", text: "To replace internal audits", rationale: "It uses audit results as input." },
        { id: "C", text: "To write the BIA", rationale: "Done by the BCMS team." },
      ],
      answer: "A", explanation: "Keep documented evidence of the review results.", reference: REF,
    },
    {
      id: "bcli-11", domain: "d6", objective: "Nonconformity and corrective action", difficulty: "advanced",
      question: "An exercise shows the call tree is out of date. What is the right response?",
      options: [
        { id: "A", text: "Correct the call tree, find the root cause of why it was outdated and act to prevent recurrence", rationale: "Correct. Corrective action addresses the cause." },
        { id: "B", text: "Fix the phone numbers only", rationale: "Correction without cause analysis." },
        { id: "C", text: "Stop doing exercises", rationale: "Hides problems." },
      ],
      answer: "A", explanation: "Check the effectiveness of the corrective action later.", reference: REF,
    },
    {
      id: "bcli-12", domain: "d7", objective: "Certification audit preparation", difficulty: "intermediate",
      question: "What should be in place before a stage 1 certification audit?",
      options: [
        { id: "A", text: "Documented BCMS information, completed internal audit and management review", rationale: "Correct. The auditor checks readiness and documentation." },
        { id: "B", text: "Nothing; the auditor builds the BCMS", rationale: "Auditors do not implement." },
        { id: "C", text: "Only a signed contract with a software vendor", rationale: "Not evidence of a BCMS." },
      ],
      answer: "A", explanation: "Stage 2 then evaluates implementation and effectiveness.", reference: REF,
    },
  ],
};
