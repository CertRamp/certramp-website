import type { ExamGuide } from "@/config/types";

/**
 * CompTIA CySA+ (CS0-004) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const comptiaCysaPlusCs0004Guide: ExamGuide = {
  slug: "comptia-cysa-plus-cs0-004",
  summary:
    "CompTIA CySA+ CS0-004 (V4) tests the skills of a security analyst: monitoring and detection, vulnerability management, incident response and reporting. You get up to 85 multiple-choice and performance-based questions in 165 minutes and need 750 on a scale of 100 to 900. Security Operations is the largest domain at 34%, followed by Vulnerability Management (26%), Incident Response and Management (24%) and Reporting and Communication (16%).",
  whoFor: [
    "SOC analysts and threat analysts who want to validate their day-to-day skills",
    "Security+ holders moving into a defensive analyst role",
    "Vulnerability analysts and incident responders",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CS0-004 actually tests",
      paragraphs: [
        "The V4 objectives have four domains: Security Operations (34%), Vulnerability Management (26%), Incident Response and Management (24%) and Reporting and Communication (16%). Together, operations and vulnerability management make up 60% of the exam.",
        "CySA+ is practical. Expect log excerpts, alerts, scan results and short incident descriptions, and questions about what they mean and what an analyst should do next. Typical topics are identifying indicators of compromise, tuning detections, prioritizing vulnerabilities by risk rather than raw score, choosing containment steps and writing for the right audience.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has a maximum of 85 questions in 165 minutes, a mix of multiple-choice and performance-based questions. The passing score is 750 on a scale of 100 to 900. CS0-004 launched on 23 June 2026 and is offered in English.",
        "There is no formal prerequisite. CompTIA recommends about four years of experience in a SOC analyst or vulnerability analyst role. Performance-based questions take longer, so plan your time: many candidates skip them at first and return after answering the multiple-choice questions.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Download the CS0-004 objectives",
          body: "Use the V4 objectives as your checklist and mark every item as known, unsure or new. Plan by the weights: Security Operations alone is a third of the exam.",
        },
        {
          title: "Practise reading logs and alerts",
          body: "Work with real or sample logs from firewalls, web servers, endpoints and SIEM tools until you can spot failed logins, beaconing, privilege escalation and data exfiltration patterns quickly.",
        },
        {
          title: "Learn risk-based vulnerability prioritization",
          body: "Understand CVSS base metrics, exploitability, asset criticality and compensating controls, and practise deciding which finding to fix first.",
        },
        {
          title: "Walk through the incident response life cycle",
          body: "Know preparation, detection and analysis, containment, eradication and recovery, and post-incident activity, including evidence handling and lessons learned.",
        },
        {
          title: "Practise performance-based questions",
          body: "Do hands-on labs or simulations. They train the analysis steps that multiple-choice practice alone does not cover.",
        },
        {
          title: "Book with a margin",
          body: "Book once you pass several timed practice exams clearly above the 750 passing mark equivalent.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with CS0-003 material only. V4 has new objectives and a different domain weighting.",
        "Prioritizing vulnerabilities by CVSS score alone, without considering exposure, exploitability and asset value.",
        "Jumping to eradication before containing an incident and preserving evidence.",
        "Underestimating Reporting and Communication. At 16% it is the smallest domain but easy points if prepared.",
        "Spending too long on one performance-based question early in the exam.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does CS0-004 have?",
      answer: "A maximum of 85 questions in 165 minutes, including multiple-choice and performance-based questions.",
    },
    {
      question: "What score do I need to pass?",
      answer: "750 on a scale of 100 to 900.",
    },
    {
      question: "When did CS0-004 launch?",
      answer: "CySA+ V4 (CS0-004) launched on 23 June 2026.",
    },
    {
      question: "Do I need Security+ first?",
      answer:
        "No. There is no required prerequisite. CompTIA recommends about four years of experience in a SOC analyst or vulnerability analyst role.",
    },
    {
      question: "Are CertRamp's CySA+ questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published CS0-004 objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CySA+ CS0-004 Exam Guide 2026: Domains, Format & Study Plan",
    description:
      "CompTIA CySA+ V4 (CS0-004) guide: up to 85 questions in 165 minutes, 750 to pass, four domains with weights, common mistakes and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
