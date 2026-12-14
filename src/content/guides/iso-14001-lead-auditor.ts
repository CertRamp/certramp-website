import type { ExamGuide } from "@/config/types";

/**
 * PECB ISO 14001 Lead Auditor exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (3 hours, open book, seven PECB competency domains; PECB publishes no
 * domain weights, question count or pass mark on its public pages, so none are stated here).
 * ISO 14001:2026 facts: published 15 April 2026, replaces ISO 14001:2015 incl. the 2024 climate
 * amendment, new clause 6.3 "Planning of changes", life cycle note in 6.1.2, three-year transition
 * (DNV and TÜV SÜD, checked 2026-12-14).
 */
export const iso14001LeadAuditorGuide: ExamGuide = {
  slug: "iso-14001-lead-auditor",
  summary:
    "The PECB Certified ISO 14001 Lead Auditor exam tests whether you can audit an environmental management system (EMS): the requirements of ISO 14001, the principles of auditing, and the full audit cycle from preparation to closing and managing an audit programme. The PECB exam takes 3 hours and is open book. ISO 14001:2026, published on 15 April 2026, replaced the 2015 edition, so check which edition your training and exam are based on.",
  whoFor: [
    "Auditors who plan to lead ISO 14001 certification or second-party audits",
    "Environmental, health and safety managers who run or prepare for EMS audits",
    "Consultants and internal auditors who want a recognised lead auditor credential",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "PECB lists seven competency domains for the ISO 14001 Lead Auditor exam: fundamental principles and concepts of an environmental management system; environmental management system requirements; fundamental audit concepts and principles; preparing an ISO 14001 audit; conducting an ISO 14001 audit; closing an ISO 14001 audit; and managing an ISO 14001 audit programme. PECB does not publish weights for these domains on its public pages.",
        "Two of the seven domains are about the standard itself, five are about auditing. That split matters: knowing ISO 14001 well is not enough. Most questions ask what an auditor should do, accept as evidence or write down in a given situation.",
      ],
    },
    {
      id: "iso-14001-2026",
      heading: "ISO 14001:2026: what changed for auditors",
      paragraphs: [
        "ISO 14001:2026 was published on 15 April 2026 and replaces ISO 14001:2015, including the 2024 climate change amendment. Certification bodies give certified organisations a three-year transition period.",
        "The changes are moderate. The ones auditors should know: a new clause 6.3, Planning of changes, which asks for changes to the EMS to be planned and controlled; a stronger life cycle perspective in the environmental aspects process (6.1.2); climate change considerations in the context of the organisation; and text aligned with ISO's Harmonized Structure, which makes integrated audits with ISO 9001 or ISO 45001 easier.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "PECB Lead exams take 3 hours. The multiple-choice Lead exams are open book, so you can bring the standard and your course materials. Question count and pass mark are in the PECB candidate handbook for your exam version; check them there before exam day.",
        "Passing the exam is only one part of the credential. PECB's Lead Auditor certification also needs five years of work experience, two of them in environmental management, and 300 hours of audit activity. Without the experience you can apply for the Provisional Auditor credential instead.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Learn the EMS concepts",
          body: "Environmental aspects and impacts, compliance obligations, life cycle perspective, risks and opportunities, and the Plan-Do-Check-Act cycle.",
        },
        {
          title: "Read ISO 14001 clause by clause",
          body: "Clauses 4 to 10, with the 2026 changes: planning of changes (6.3) and life cycle in environmental aspects (6.1.2).",
        },
        {
          title: "Know the audit principles",
          body: "Work through ISO 19011: audit principles, evidence-based and risk-based approach, auditor competence and conduct.",
        },
        {
          title: "Walk through one full audit",
          body: "Plan it, run the opening meeting, sample evidence, write findings, hold the closing meeting, follow up on corrective actions.",
        },
        {
          title: "Practise timed scenarios",
          body: "Open book only helps if you know where to look. Practise finding clauses quickly and keep moving.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering as the environmental manager instead of as the auditor: the exam asks what you verify and record, not what you would fix.",
        "Writing nonconformities without the three parts: the requirement, the evidence and what was not met.",
        "Treating an observation or opinion as audit evidence. Findings rest on verifiable records, statements and observations.",
        "Confusing environmental aspects (what the organisation does) with environmental impacts (the change to the environment).",
        "Studying only ISO 14001:2015 material and missing the 2026 changes, or the other way round if your exam still uses 2015.",
        "Relying on the open book and running out of time.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is the PECB ISO 14001 Lead Auditor exam?",
      answer: "3 hours. The multiple-choice PECB Lead exams are open book.",
    },
    {
      question: "Is the exam based on ISO 14001:2015 or ISO 14001:2026?",
      answer:
        "ISO 14001:2026 replaced the 2015 edition on 15 April 2026, and certified organisations have three years to transition. Training providers and exam bodies update their material at different times, so check with your training provider which edition your exam covers.",
    },
    {
      question: "Can I get the Lead Auditor credential right after passing?",
      answer:
        "Only with enough experience: PECB asks for five years of work experience, two of them in environmental management, and 300 hours of audit activity. Without it, PECB offers the Provisional Auditor credential.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PECB's published competency domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISO 14001 Lead Auditor Exam Guide 2026 (PECB)",
    description:
      "PECB ISO 14001 Lead Auditor guide: seven competency domains, 3-hour open-book exam, what changed in ISO 14001:2026 and a five-step study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
