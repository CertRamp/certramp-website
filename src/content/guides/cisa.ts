import type { ExamGuide } from "@/config/types";

/**
 * ISACA CISA exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 * CISA is a registered mark of ISACA, used here only to name the certification.
 */
export const cisaGuide: ExamGuide = {
  slug: "cisa",
  summary:
    "The ISACA CISA exam tests whether you can audit, control and give assurance on information systems. It has 150 questions on the exam content outline in use since 1 August 2024, with five domains: the IS auditing process (18%), governance and management of IT (18%), acquisition, development and implementation (12%), operations and business resilience (26%) and protection of information assets (26%). Anyone can take the exam; certification needs five years of relevant work experience.",
  whoFor: [
    "IT auditors and internal auditors who review IT controls",
    "Risk, compliance and security professionals who give assurance on information systems",
    "External auditors and consultants who assess IT general controls",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CISA exam actually tests",
      paragraphs: [
        "The outline has five domains. Information Systems Operations and Business Resilience and Protection of Information Assets carry 26% each, so together they make up more than half of the exam. The IS Auditing Process and Governance and Management of IT carry 18% each, and Information Systems Acquisition, Development and Implementation 12%.",
        "CISA questions look at systems through an auditor's eyes. The typical question is not how to configure a firewall but what an IS auditor should check, recommend or be most concerned about. Expect scenarios on audit planning and sampling, governance structures, segregation of duties, change management, backup and recovery, and access controls, where you must choose the response that best fits the auditor's role and independence.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is delivered",
      paragraphs: [
        "The exam has 150 questions and is computer-based. You can take it at an authorized PSI testing center or with remote proctoring. The current content outline applies to exams from 1 August 2024.",
        "There are no prerequisites to sit the exam. To become certified you need at least five years of professional experience in information systems auditing, control or security within the CISA job practice areas, gained in the ten years before your application, and you must apply within five years of passing.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Plan by the domain weights",
          body: "Spend more than half of your time on Domains 4 and 5, which carry 26% each. Do not skip Domain 3: at 12% it is small but often new for auditors without development experience.",
        },
        {
          title: "Learn the auditor's role",
          body: "For every topic, ask what the auditor would review, which evidence is strongest and what the auditor would report. Auditors recommend; they do not implement controls themselves.",
        },
        {
          title: "Master the audit process",
          body: "Know risk-based audit planning, types of controls, sampling methods, evidence quality, and how findings are reported and followed up.",
        },
        {
          title: "Connect controls to risks",
          body: "Practise linking controls to the risks they address: segregation of duties to fraud, change management to unauthorised changes, backups to data loss, access reviews to excessive privileges.",
        },
        {
          title: "Practise the best answer",
          body: "Many CISA options are plausible. Train yourself to choose the most effective, most preventive or most important answer and to explain why the others are weaker.",
        },
        {
          title: "Book when you are consistently ahead",
          body: "Book once you pass several timed practice exams with a clear margin across all five domains.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering as an administrator rather than as an auditor. The auditor evaluates and recommends; management decides and implements.",
        "Underestimating Domains 4 and 5. Together they make up 52% of the exam.",
        "Forgetting auditor independence. An auditor should not audit a system they designed or implemented.",
        "Choosing detective controls when a preventive control is available and fits the scenario.",
        "Ignoring the business. Audit priorities follow risk to the organization, not technical curiosity.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CISA exam have?",
      answer: "150 questions.",
    },
    {
      question: "Which CISA exam outline is current?",
      answer: "The exam content outline that applies to exams from 1 August 2024, with five domains.",
    },
    {
      question: "Can I take the exam online?",
      answer: "Yes. The exam is computer-based and can be taken at an authorized PSI testing center or with remote proctoring.",
    },
    {
      question: "Do I need experience before the exam?",
      answer:
        "No. Anyone can take the exam. For certification you need five years of relevant experience within the ten years before applying, and you must apply within five years of passing.",
    },
    {
      question: "Are CertRamp's CISA questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against ISACA's published exam content outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CISA Exam Guide 2026: Domains, Weights & Study Plan",
    description:
      "CISA guide for the current ISACA outline: 150 questions, five domains with weights, delivery options, experience requirements and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
