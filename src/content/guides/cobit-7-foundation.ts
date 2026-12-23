import type { ExamGuide } from "@/config/types";

/**
 * ISACA COBIT 7 Foundation exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const cobit7FoundationGuide: ExamGuide = {
  slug: "cobit-7-foundation",
  summary:
    "The ISACA COBIT 7 Foundation Certificate tests your understanding of the COBIT 7 framework for governance of enterprise information and technology. The exam has 75 multiple-choice questions in 2 hours, taken online with remote proctoring, and the pass mark is 65%. The largest areas are the governance system and its components (31%) and the governance and management objectives (25%). There are no prerequisites.",
  whoFor: [
    "IT governance, risk and audit professionals",
    "IT managers and consultants who design or improve governance systems",
    "COBIT 2019 Foundation holders moving to COBIT 7",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the COBIT 7 Foundation exam tests",
      paragraphs: [
        "ISACA lists eight areas with weights: Framework Introduction (10%), Principles (8%), Governance System and Components (31%), Governance and Management Objectives (25%), Performance Management (10%), Designing a Tailored Governance System (5%), Business Case (1%) and Implementation (8%). More than half of the exam comes from the governance system and the objectives.",
        "Expect questions about concepts and terminology: the difference between governance and management, how components work together to form a governance system, what the governance and management objectives are for, how performance is measured, how a governance system is tailored to an enterprise and how implementation is approached.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 75 multiple-choice questions and lasts 2 hours. It is taken online with remote proctoring. You pass with 65%, which means about 49 correct answers.",
        "There are no prerequisites. COBIT 7 Foundation became available on 19 November 2026, so check that your study material covers COBIT 7 and not only COBIT 2019.",
      ],
    },
    {
      id: "what-changed-from-cobit-2019",
      heading: "What changed from COBIT 2019 to COBIT 7",
      paragraphs: [
        "The core model stays: ISACA still describes COBIT as five domains and forty governance and management objectives. What you learned for COBIT 2019 therefore remains a useful base. These are the changes ISACA announced with the launch on 19 November 2026:",
      ],
      bullets: [
        "A new performance management and assessment module with assessment tools at three levels.",
        "Two new design factors: Organizational Health Context, and Information/Data Management Strategies.",
        "New AI risk scenarios in the I&T Risk Profile design factor, and IT implementation methods that consider AI and cloud.",
        "A shorter design guide: three steps instead of four, with revised scoring.",
        "Objectives with expanded process activities, and organizational structures presented by role instead of task.",
        "A digital platform. Basic access (introduction and methodology, objectives, implementation guide) is free for members and non-members.",
      ],
    },
    {
      id: "exam-weights-compared",
      heading: "Exam weights: COBIT 7 compared with COBIT 2019 Foundation",
      paragraphs: [
        "Both Foundation exams use the same eight areas, 75 questions, 2 hours and a 65% pass mark. The weights moved. The biggest change is Performance Management, which went from 4% to 10%, so old study plans give it too little time.",
      ],
      bullets: [
        "Framework Introduction: 12% in COBIT 2019, 10% in COBIT 7",
        "Principles: 13%, now 8%",
        "Governance System and Components: 30%, now 31%",
        "Governance and Management Objectives: 23%, now 25%",
        "Performance Management: 4%, now 10%",
        "Designing a Tailored Governance System: 7%, now 5%",
        "Business Case: 3%, now 1%",
        "Implementation: 8% in both",
      ],
    },
    {
      id: "which-exam-to-take",
      heading: "COBIT 2019 or COBIT 7: which exam should you take?",
      paragraphs: [
        "If you are starting now, prepare for COBIT 7 Foundation. It is the current certificate and matches the current framework.",
        "If you are already well prepared for COBIT 2019, you can still buy that exam until 30 June 2027. ISACA says eligibility lasts six months from registration, so plan your date before you pay.",
        "On the pages we checked, ISACA does not describe a bridge exam for COBIT 2019 holders and does not say what happens to existing COBIT 2019 certificates. Ask ISACA if that matters for your employer.",
      ],
    },
    {
      id: "cost-and-booking",
      heading: "Cost and booking",
      bullets: [
        "Exam fee: US$190 for ISACA members, US$250 for non-members.",
        "Registration is open all year. You can book an appointment 48 hours after payment, up to 90 days ahead.",
        "Eligibility lasts six months from registration.",
        "Rescheduling is free up to 48 hours before the appointment.",
      ],
      paragraphs: ["Checked on isaca.org on 23 December 2026. Confirm the current fee before you book."],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Plan by the weights",
          body: "Spend most of your time on the governance system and components and the governance and management objectives, which together make up 56%.",
        },
        {
          title: "Learn the vocabulary precisely",
          body: "Write short definitions for governance, management, governance system, component, objective, stakeholder and performance management.",
        },
        {
          title: "Understand how the parts connect",
          body: "Practise explaining how stakeholder needs lead to objectives, how components support the objectives and how performance is measured.",
        },
        {
          title: "Cover the small areas too",
          body: "Principles, performance management, tailoring, business case and implementation add up to about a third of the exam. Performance management alone is 10%, more than twice its COBIT 2019 weight.",
        },
        {
          title: "Practise with timed tests",
          body: "With about 1.6 minutes per question there is time to read carefully. Book when you score well above 65%.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using only COBIT 2019 material without checking what changed in COBIT 7.",
        "Mixing up governance (evaluate, direct, monitor) and management (plan, build, run, monitor).",
        "Thinking of COBIT as a list of processes only. Processes are one component among several.",
        "Ignoring tailoring. A governance system should fit the enterprise, not be copied one to one.",
        "Skipping the small areas, which together still decide whether you reach 65%.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the COBIT 7 Foundation exam have?",
      answer: "75 multiple-choice questions in 2 hours.",
    },
    { question: "What is the pass mark?", answer: "65%." },
    {
      question: "What does the COBIT 7 Foundation exam cost?",
      answer: "US$190 for ISACA members and US$250 for non-members (checked on 23 December 2026).",
    },
    {
      question: "Can I still take the COBIT 2019 Foundation exam?",
      answer: "Yes. ISACA sells it until 30 June 2027. New starters should prepare for COBIT 7.",
    },
    {
      question: "How is the exam taken?",
      answer: "Online with remote proctoring.",
    },
    {
      question: "Are CertRamp's COBIT 7 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against ISACA's published exam areas. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "COBIT 7 Foundation Exam: Changes from COBIT 2019, Cost & Study Plan",
    description:
      "What changed from COBIT 2019 to COBIT 7, all eight exam areas with old and new weights, exam cost, booking rules and a study plan for the Foundation exam.",
  },
  published: "2026-11-30",
  updated: "2026-12-23",
};
