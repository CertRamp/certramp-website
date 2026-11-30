import type { ExamGuide } from "@/config/types";

/**
 * ISC2 CC exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const isc2CcGuide: ExamGuide = {
  slug: "isc2-cc",
  summary:
    "The ISC2 Certified in Cybersecurity (CC) exam is an entry-level cybersecurity certification. Since 1 September 2026 it uses computerized adaptive testing with 100 to 125 items in 2 hours, and you need 700 out of 1,000. The five domains are Security Principles (24%), Security Governance (17.3%), Identity and Access Management Concepts (20%), Networking and Cloud Security Concepts (21.3%) and Security Operations and Incident Response (17.3%). No work experience is required.",
  whoFor: [
    "Students and career changers starting in cybersecurity",
    "IT professionals who want a recognized security foundation",
    "Non-technical staff who work closely with security teams",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CC exam actually tests",
      paragraphs: [
        "The exam outline effective 1 September 2026 has five domains: Security Principles (24%), Security Governance (17.3%), Identity and Access Management (IAM) Concepts (20%), Networking and Cloud Security Concepts (21.3%) and Security Operations and Incident Response (17.3%).",
        "The questions check foundational understanding: the CIA triad, risk concepts, security controls, governance documents, authentication and authorization, network basics and cloud responsibility, and the basics of incident response and business continuity.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam uses computerized adaptive testing with 100 to 125 items in 2 hours. Items include multiple choice and advanced item types. You need 700 out of 1,000.",
        "The exam is taken in person at ISC2-authorized Pearson test centers and is offered in English, Simplified Chinese, German, Japanese and Spanish. No work experience is required.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the 2026 exam outline",
          body: "Use the outline effective 1 September 2026 as your checklist.",
        },
        {
          title: "Learn the core vocabulary",
          body: "Make sure you can explain confidentiality, integrity, availability, risk, threat, vulnerability and control types in your own words.",
        },
        {
          title: "Understand access control",
          body: "Study authentication factors, least privilege, separation of duties and access control models.",
        },
        {
          title: "Cover networking and cloud basics",
          body: "Learn the OSI and TCP/IP models, common ports, network threats and the cloud shared responsibility model.",
        },
        {
          title: "Practise incident response and continuity",
          body: "Know the incident response steps and the difference between BCP and DRP.",
        },
        {
          title: "Practise adaptively",
          body: "Do not go back to change answers; book once you pass practice exams with a margin.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying the old outline without the September 2026 changes.",
        "Mixing up policies, standards, procedures and guidelines.",
        "Confusing authentication (who you are) with authorization (what you may do).",
        "Forgetting that human safety comes first in emergency scenarios.",
        "Ignoring cloud concepts, which are part of the networking domain.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CC exam have?",
      answer:
        "100 to 125 items in 2 hours, using computerized adaptive testing.",
    },
    { question: "What score do I need?", answer: "700 out of 1,000." },
    {
      question: "Can I take CC online?",
      answer:
        "No. The exam is taken in person at ISC2-authorized Pearson test centers.",
    },
    {
      question: "Are CertRamp's CC questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published ISC2 exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISC2 CC Exam Guide 2026: New Outline, Format & Study Plan",
    description:
      "ISC2 Certified in Cybersecurity guide for the September 2026 outline: 100 to 125 adaptive items in 2 hours, five domains with weights and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
