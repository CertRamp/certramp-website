import type { ExamGuide } from "@/config/types";

/**
 * PECB ISO 13485 Lead Auditor exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (3 hours, open book, seven PECB competency domains; PECB publishes no
 * domain weights, question count or pass mark on its public pages, so none are stated here).
 * Edition: ISO 13485:2016 was reconfirmed in ISO's 2025 systematic review and remains current
 * (TÜV NORD: unchanged until April 2030). The FDA QMSR incorporates ISO 13485:2016 from 2 February 2026.
 * Checked 2026-12-14.
 */
export const iso13485LeadAuditorGuide: ExamGuide = {
  slug: "iso-13485-lead-auditor",
  summary:
    "The PECB Certified ISO 13485 Lead Auditor exam tests whether you can audit a medical devices quality management system (MDQMS): the requirements of ISO 13485, the principles of auditing, and the audit cycle from preparation to closing and managing an audit programme. The PECB exam takes 3 hours and is open book. ISO 13485:2016 is still the current edition: ISO reconfirmed it in its 2025 review.",
  whoFor: [
    "Quality and regulatory professionals at medical device manufacturers and suppliers",
    "Auditors who lead ISO 13485 certification, supplier or internal audits",
    "Consultants who prepare device companies for certification or regulatory inspections",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "PECB lists seven competency domains for the ISO 13485 Lead Auditor exam: fundamental principles and concepts of a medical devices quality management system; the medical devices quality management system itself; fundamental audit concepts and principles; preparation of an ISO 13485 audit; conducting an ISO 13485 audit; closing an ISO 13485 audit; and managing an ISO 13485 audit programme. PECB does not publish weights for these domains on its public pages.",
        "Five of the seven domains are about auditing. Expect scenario questions that ask what an auditor should verify, sample or record in a device company, not only what the standard says.",
      ],
    },
    {
      id: "what-makes-iso-13485-different",
      heading: "What makes ISO 13485 different from ISO 9001",
      paragraphs: [
        "ISO 13485:2016 does not follow ISO's Harmonized Structure. Its requirements sit in clauses 4 to 8: quality management system, management responsibility, resource management, product realization, and measurement, analysis and improvement. If you know ISO 9001, expect a different clause map.",
        "Its focus is safety, performance and regulatory compliance, not customer satisfaction and continual improvement in the ISO 9001 sense. Auditors look for applicable regulatory requirements built into the processes, a risk-based approach to product risk (typically using ISO 14971), documented design and development, supplier controls, traceability, complaint handling and reporting to regulatory authorities.",
        "The standard is also the basis for regulators: in the United States, the FDA's Quality Management System Regulation (QMSR) incorporates ISO 13485:2016 by reference from 2 February 2026.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "PECB Lead exams take 3 hours. The multiple-choice Lead exams are open book, so you can bring the standard and your course materials. Question count and pass mark are in the PECB candidate handbook for your exam version; check them there before exam day.",
        "The Lead Auditor credential also needs five years of professional experience, two of them in medical devices quality management, and 300 hours of audit activity. Without the experience, PECB offers the Provisional Auditor credential.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Map the clauses",
          body: "Learn clauses 4 to 8 of ISO 13485:2016 and where they differ from ISO 9001.",
        },
        {
          title: "Follow one device through the system",
          body: "Design and development, purchasing, production, traceability, release, complaints and feedback.",
        },
        {
          title: "Learn the audit principles",
          body: "Work through ISO 19011: principles, evidence, sampling, auditor competence and conduct.",
        },
        {
          title: "Practise findings",
          body: "Write nonconformities with requirement, evidence and gap, and review corrective action plans.",
        },
        {
          title: "Practise timed scenarios",
          body: "Open book only helps if you can find clauses quickly. Practise under time pressure.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using ISO 9001 clause numbers and expecting the Harmonized Structure.",
        "Treating risk management as business risk only, instead of product risk to patients and users.",
        "Overlooking regulatory requirements: ISO 13485 asks the organisation to build them into its quality system.",
        "Accepting a design change without checking verification, validation and its effect on risk.",
        "Mixing up a correction, which fixes the issue, with corrective action, which removes the cause.",
        "Relying on the open book and running out of time.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is the PECB ISO 13485 Lead Auditor exam?",
      answer: "3 hours. The multiple-choice PECB Lead exams are open book.",
    },
    {
      question: "Is there a new edition of ISO 13485?",
      answer:
        "No. ISO 13485:2016 remains the current edition. ISO reconfirmed it in its 2025 systematic review.",
    },
    {
      question: "Can I get the Lead Auditor credential right after passing?",
      answer:
        "Only with enough experience: PECB asks for five years of professional experience, two of them in medical devices quality management, and 300 hours of audit activity. Without it, PECB offers the Provisional Auditor credential.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PECB's published competency domains. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "ISO 13485 Lead Auditor Exam Guide 2026 (PECB)",
    description:
      "PECB ISO 13485 Lead Auditor guide: seven competency domains, 3-hour open-book exam, how ISO 13485 differs from ISO 9001 and a five-step study plan.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
