import type { ExamGuide } from "@/config/types";

/**
 * PECB ISO 9001 Lead Auditor exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (80 multiple-choice questions, 3 hours, open book; seven PECB competency
 * domains from the PECB course page, checked 2026-12-14; PECB publishes no weights or pass mark there).
 * ISO 9001:2026: published 16 September 2026, replaces ISO 9001:2015 incl. the 2024 climate amendment,
 * transition until 30 September 2029 (DNV, LRQA, SGS, ISO; checked 2026-12-14).
 */
export const iso9001LeadAuditorGuide: ExamGuide = {
  slug: "iso-9001-lead-auditor",
  summary:
    "The PECB Certified ISO 9001 Lead Auditor exam tests whether you can audit a quality management system (QMS): the requirements of ISO 9001, the principles of auditing, and the audit cycle from preparation to closing and managing an audit programme. The PECB exam has 80 multiple-choice questions in 3 hours and is open book. ISO 9001:2026 was published on 16 September 2026, and ISO 9001:2015 certificates stay valid until 30 September 2029.",
  whoFor: [
    "Auditors who plan to lead ISO 9001 certification or supplier audits",
    "Quality managers who run internal audits or prepare for certification",
    "Consultants who support the transition to ISO 9001:2026",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "PECB lists seven competency domains for the ISO 9001 Lead Auditor exam: fundamental principles and concepts of a quality management system; QMS requirements; fundamental audit concepts and principles; preparing an ISO 9001 audit; conducting an ISO 9001 audit; closing an ISO 9001 audit; and managing an ISO 9001 audit programme. PECB does not publish weights for these domains on its public pages.",
        "Two domains are about the standard, five about auditing. Expect scenarios that ask what an auditor verifies, accepts as evidence or records, rather than how the auditee should fix a problem.",
      ],
    },
    {
      id: "iso-9001-2026",
      heading: "ISO 9001:2026: what changed for auditors",
      paragraphs: [
        "ISO 9001:2026 was published on 16 September 2026 and replaces ISO 9001:2015, including the 2024 climate change amendment. Certified organisations have until 30 September 2029 to transition; after that, ISO 9001:2015 certificates are no longer valid.",
        "The changes are an evolution, not a rewrite. The process approach, Plan-Do-Check-Act and risk-based thinking stay central. Points auditors should know: a stronger role for leadership; stronger requirements for planning, communicating, monitoring and reviewing changes to the QMS; awareness of quality culture and ethical behaviour; a clearer distinction between risks and opportunities; and a new informative Annex A that explains concepts and intent without adding new obligations.",
        "Check with your training provider which edition your exam is based on. Both editions are in use during the transition.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The PECB exam has 80 multiple-choice questions in 3 hours and is open book, so you can bring the standard and your course materials. The pass mark is in the PECB candidate handbook; check it before exam day.",
        "Passing the exam is one requirement. The Lead Auditor credential also needs five years of professional experience, two of them in quality management, and 300 hours of audit activity. Without that experience, PECB offers the Provisional Auditor credential.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Learn the QMS principles",
          body: "Process approach, Plan-Do-Check-Act, risk-based thinking and the quality management principles behind ISO 9001.",
        },
        {
          title: "Read ISO 9001 clause by clause",
          body: "Clauses 4 to 10, with the 2026 changes on leadership, change planning and awareness.",
        },
        {
          title: "Know the audit principles",
          body: "Work through ISO 19011: principles, evidence and sampling, auditor competence and conduct.",
        },
        {
          title: "Walk through one full audit",
          body: "Plan, open, collect evidence, write findings, close and follow up on corrective actions.",
        },
        {
          title: "Practise timed scenarios",
          body: "80 questions in 3 hours leaves about two minutes each. Know where to look in the open book.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering as the quality manager instead of as the auditor.",
        "Writing nonconformities without the requirement, the evidence and what was not met.",
        "Grading findings on opinion instead of verifiable evidence.",
        "Studying only one edition without knowing which one your exam uses.",
        "Relying on the open book and running out of time.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the PECB ISO 9001 Lead Auditor exam have?",
      answer: "80 multiple-choice questions in 3 hours. The exam is open book.",
    },
    {
      question: "Is the exam based on ISO 9001:2015 or ISO 9001:2026?",
      answer:
        "ISO 9001:2026 was published on 16 September 2026, and ISO 9001:2015 certificates remain valid until 30 September 2029. Training providers update at different times, so check which edition your exam covers.",
    },
    {
      question: "Can I get the Lead Auditor credential right after passing?",
      answer:
        "Only with enough experience: five years of professional experience, two in quality management, and 300 hours of audit activity. Otherwise PECB offers the Provisional Auditor credential.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PECB's published competency domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISO 9001 Lead Auditor Exam Guide 2026 (PECB)",
    description:
      "PECB ISO 9001 Lead Auditor guide: seven competency domains, 80 questions in 3 hours, open book, what changed in ISO 9001:2026 and a five-step study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
