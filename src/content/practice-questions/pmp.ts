import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PMI PMP sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "PMI: PMP new exam (July 2026 update)",
  url: "https://www.pmi.org/certifications/project-management-pmp/new-exam",
};

export const pmpQuestions: PracticeQuestionSet = {
  slug: "pmp",
  intro:
    "12 original PMP practice questions across the three domains of the July 2026 content outline, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "PMP Practice Questions with Answers & Explanations (2026)",
    description:
      "12 free, original situational PMP practice questions on people, process and business environment, covering predictive, agile and hybrid projects.",
  },
  questions: [
    {
      id: "pmp-01",
      domain: "d1",
      objective: "Manage conflicts",
      difficulty: "intermediate",
      question:
        "Two senior developers disagree strongly about a technical approach, and the conflict is slowing the team. What should the project manager do first?",
      options: [
        {
          id: "A",
          text: "Decide on one approach immediately to save time",
          rationale:
            "Forcing a decision may solve the short-term delay but ignores the underlying disagreement.",
        },
        {
          id: "B",
          text: "Escalate the issue to the sponsor",
          rationale:
            "The project manager should try to resolve team conflicts before escalating.",
        },
        {
          id: "C",
          text: "Meet with both developers to understand their positions and work toward a collaborative solution",
          rationale:
            "Correct. Collaborating to understand interests usually leads to a lasting resolution.",
        },
        {
          id: "D",
          text: "Ignore the conflict and hope it resolves itself",
          rationale: "Unresolved conflict usually gets worse.",
        },
      ],
      answer: "C",
      explanation:
        "Collaboration (problem solving) is generally preferred when time allows and the relationship matters.",
      reference: REF,
    },
    {
      id: "pmp-02",
      domain: "d1",
      objective: "Lead the project team",
      difficulty: "foundation",
      question:
        "An agile team keeps missing sprint goals because of frequent interruptions from other departments. What should the project manager acting as servant leader do?",
      options: [
        {
          id: "A",
          text: "Remove impediments by working with the other departments to protect the team's focus",
          rationale:
            "Correct. Servant leaders shield the team and remove obstacles.",
        },
        {
          id: "B",
          text: "Tell the team to work overtime",
          rationale:
            "Overtime does not remove the cause and harms sustainability.",
        },
        {
          id: "C",
          text: "Cancel the sprints",
          rationale: "Cancelling sprints does not address the interruptions.",
        },
        {
          id: "D",
          text: "Assign tasks to individuals more strictly",
          rationale: "Micromanaging does not solve external interruptions.",
        },
      ],
      answer: "A",
      explanation:
        "Removing impediments is one of the core responsibilities of a servant leader.",
      reference: REF,
    },
    {
      id: "pmp-03",
      domain: "d1",
      objective: "Engage stakeholders",
      difficulty: "intermediate",
      question:
        "A key stakeholder who was not involved early now resists the project's deliverables. What should the project manager have done to prevent this?",
      options: [
        {
          id: "A",
          text: "Kept the stakeholder out of all meetings",
          rationale: "Excluding stakeholders increases resistance.",
        },
        {
          id: "B",
          text: "Asked the sponsor to overrule the stakeholder",
          rationale: "Overruling may cause further conflict.",
        },
        {
          id: "C",
          text: "Sent the final deliverables without explanation",
          rationale: "This does not build support.",
        },
        {
          id: "D",
          text: "Identified and engaged the stakeholder early according to a stakeholder engagement plan",
          rationale:
            "Correct. Early identification and engagement reduce resistance later.",
        },
      ],
      answer: "D",
      explanation:
        "Stakeholder engagement is continuous and should start at the beginning of the project.",
      reference: REF,
    },
    {
      id: "pmp-04",
      domain: "d1",
      objective: "Develop a common vision",
      difficulty: "foundation",
      question:
        "A newly formed hybrid team has different ideas about what success means for the project. What should the project manager do?",
      options: [
        {
          id: "A",
          text: "Let each member define success individually",
          rationale: "This leads to conflicting priorities.",
        },
        {
          id: "B",
          text: "Postpone the topic until the end of the project",
          rationale: "Waiting creates misalignment throughout the project.",
        },
        {
          id: "C",
          text: "Assign the definition to the newest team member",
          rationale: "This does not build shared understanding.",
        },
        {
          id: "D",
          text: "Facilitate a session to agree on a shared vision and success criteria with the team and key stakeholders",
          rationale:
            "Correct. A common vision aligns the team's work and decisions.",
        },
      ],
      answer: "D",
      explanation:
        "A shared vision is often documented in a project charter or vision statement and revisited when things change.",
      reference: REF,
    },
    {
      id: "pmp-05",
      domain: "d2",
      objective: "Process",
      difficulty: "intermediate",
      question:
        "A risk identified in the risk register has just occurred. What should the project manager do?",
      options: [
        {
          id: "A",
          text: "Implement the planned risk response and update the issue log",
          rationale:
            "Correct. When a risk occurs it becomes an issue, and the planned response is executed.",
        },
        {
          id: "B",
          text: "Start identifying risks for the first time",
          rationale: "Risk identification should already have happened.",
        },
        {
          id: "C",
          text: "Close the project",
          rationale: "One occurring risk does not justify closing the project.",
        },
        {
          id: "D",
          text: "Ignore it because it was already documented",
          rationale: "Documentation alone does not address the impact.",
        },
      ],
      answer: "A",
      explanation:
        "Afterwards, review whether the response worked and update risk and lessons learned records.",
      reference: REF,
    },
    {
      id: "pmp-06",
      domain: "d2",
      objective: "Process",
      difficulty: "intermediate",
      question:
        "Halfway through a predictive project, earned value analysis shows SPI = 0.8 and CPI = 1.1. What does this indicate?",
      options: [
        {
          id: "A",
          text: "Behind schedule and over budget",
          rationale: "CPI above 1 means under budget, not over.",
        },
        {
          id: "B",
          text: "Ahead of schedule and under budget",
          rationale: "SPI below 1 means behind schedule.",
        },
        {
          id: "C",
          text: "Behind schedule but under budget",
          rationale:
            "Correct. SPI < 1 means less work done than planned; CPI > 1 means work costs less than planned.",
        },
        {
          id: "D",
          text: "Exactly on plan",
          rationale:
            "Both indices would be 1.0 if the project were exactly on plan.",
        },
      ],
      answer: "C",
      explanation:
        "SPI = EV / PV and CPI = EV / AC. Look at trends over time rather than a single value.",
      reference: REF,
    },
    {
      id: "pmp-07",
      domain: "d2",
      objective: "Process",
      difficulty: "foundation",
      question:
        "A stakeholder asks a team member directly to add a new feature to a project with a formal change control process. What should happen?",
      options: [
        {
          id: "A",
          text: "The team member adds the feature to keep the stakeholder happy",
          rationale: "Unapproved changes cause scope creep.",
        },
        {
          id: "B",
          text: "The request is submitted through the change control process and evaluated for impact",
          rationale:
            "Correct. Changes are assessed for impact on scope, schedule, cost and risk before a decision.",
        },
        {
          id: "C",
          text: "The project manager rejects all changes",
          rationale:
            "Changes can add value and should be evaluated, not rejected by default.",
        },
        {
          id: "D",
          text: "The feature is added secretly after the project ends",
          rationale: "This bypasses governance.",
        },
      ],
      answer: "B",
      explanation:
        "In agile approaches, new requests usually go to the product owner for backlog prioritization instead.",
      reference: REF,
    },
    {
      id: "pmp-08",
      domain: "d2",
      objective: "Process",
      difficulty: "intermediate",
      question:
        "Requirements on a new product are uncertain and are expected to change often. Which delivery approach fits best?",
      options: [
        {
          id: "A",
          text: "A strict predictive approach with all requirements fixed upfront",
          rationale: "Fixing uncertain requirements upfront leads to rework.",
        },
        {
          id: "B",
          text: "No planning at all",
          rationale: "Even adaptive approaches plan, just in shorter cycles.",
        },
        {
          id: "C",
          text: "An adaptive (agile) approach with short iterations and frequent feedback",
          rationale:
            "Correct. Short iterations let the team learn and adjust as requirements evolve.",
        },
        {
          id: "D",
          text: "Waiting until all requirements are clear before starting",
          rationale: "This delays value and may never happen.",
        },
      ],
      answer: "C",
      explanation:
        "Hybrid approaches can combine predictive planning for fixed parts with agile delivery for uncertain parts.",
      reference: REF,
    },
    {
      id: "pmp-09",
      domain: "d2",
      objective: "Process",
      difficulty: "foundation",
      question:
        "In Scrum, who is responsible for ordering the product backlog?",
      options: [
        {
          id: "A",
          text: "The product owner",
          rationale:
            "Correct. The product owner orders the backlog to maximize value.",
        },
        {
          id: "B",
          text: "The Scrum Master",
          rationale:
            "The Scrum Master supports the team and process but does not own the backlog.",
        },
        {
          id: "C",
          text: "The sponsor",
          rationale:
            "The sponsor provides funding and support, not backlog ordering.",
        },
        {
          id: "D",
          text: "The most senior developer",
          rationale:
            "Developers estimate and deliver work but do not own the backlog order.",
        },
      ],
      answer: "A",
      explanation:
        "The product owner remains accountable even if others help refine backlog items.",
      reference: REF,
    },
    {
      id: "pmp-10",
      domain: "d3",
      objective: "Business Environment",
      difficulty: "intermediate",
      question:
        "A new regulation will affect how the project's product must handle customer data. What should the project manager do first?",
      options: [
        {
          id: "A",
          text: "Continue as planned and deal with it after launch",
          rationale:
            "Ignoring compliance can lead to rework, fines or a failed launch.",
        },
        {
          id: "B",
          text: "Assess the impact of the regulation on the project with relevant experts and update plans as needed",
          rationale:
            "Correct. Compliance requirements must be evaluated and built into the project.",
        },
        {
          id: "C",
          text: "Cancel the project immediately",
          rationale:
            "Cancellation is premature before understanding the impact.",
        },
        {
          id: "D",
          text: "Ask the team to find a way around the regulation",
          rationale: "Avoiding compliance is not acceptable.",
        },
      ],
      answer: "B",
      explanation:
        "Compliance changes are typically handled through the change process and may affect scope, schedule and risk.",
      reference: REF,
    },
    {
      id: "pmp-11",
      domain: "d3",
      objective: "Business Environment",
      difficulty: "intermediate",
      question:
        "Midway through a project, the organization changes its strategy, and the project's expected benefits are no longer clear. What should the project manager do?",
      options: [
        {
          id: "A",
          text: "Finish the project exactly as planned regardless",
          rationale: "Delivering outputs without value wastes resources.",
        },
        {
          id: "B",
          text: "Stop work without informing anyone",
          rationale: "Stopping silently undermines governance.",
        },
        {
          id: "C",
          text: "Increase the team size to finish faster",
          rationale: "Speed does not solve the value problem.",
        },
        {
          id: "D",
          text: "Review the business case with the sponsor and stakeholders to confirm whether the project still delivers value",
          rationale:
            "Correct. Projects should stay aligned with organizational strategy and value.",
        },
      ],
      answer: "D",
      explanation:
        "The outcome may be to continue, change scope or close the project early.",
      reference: REF,
    },
    {
      id: "pmp-12",
      domain: "d3",
      objective: "Business Environment",
      difficulty: "foundation",
      question:
        "The project will change how a department works every day, and staff are worried. What helps adoption most?",
      options: [
        {
          id: "A",
          text: "Announce the change on the go-live day",
          rationale: "Late communication increases resistance.",
        },
        {
          id: "B",
          text: "Plan organizational change management, including communication, training and support",
          rationale:
            "Correct. Change management helps people adopt new ways of working.",
        },
        {
          id: "C",
          text: "Avoid talking about the change",
          rationale: "Silence increases uncertainty.",
        },
        {
          id: "D",
          text: "Make the change optional forever",
          rationale: "This undermines the project's benefits.",
        },
      ],
      answer: "B",
      explanation:
        "Benefits are only realized when people actually use the new product or process.",
      reference: REF,
    },
  ],
};
