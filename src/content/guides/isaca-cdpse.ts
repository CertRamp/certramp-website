import type { ExamGuide } from "@/config/types";

/**
 * ISACA CDPSE exam guide. Exam facts come from the verified `exam` record in src/config/certifications.ts
 * (ISACA CDPSE pages and Exam Candidate Guide v1.26, verified 2026-12-15).
 */
export const cdpseGuide: ExamGuide = {
  slug: "isaca-cdpse",
  summary:
    "ISACA's Certified Data Privacy Solutions Engineer (CDPSE) tests whether you can build privacy into systems and processes: privacy governance, privacy risk management and compliance, data life cycle management, and privacy engineering. The exam has 120 multiple-choice questions in 3.5 hours, scored from 200 to 800, and you pass with 450. Privacy Engineering alone is 39% of the exam.",
  whoFor: [
    "Engineers and architects who build systems that process personal data",
    "Privacy and data protection professionals with a technical focus",
    "Security professionals moving into privacy engineering",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam content outline has four domains: Privacy Governance (20%), Privacy Risk Management and Compliance (18%), Data Life Cycle Management (23%) and Privacy Engineering (39%).",
        "Privacy Engineering covers technology stacks such as cloud-native services and APIs, privacy-related security controls such as identity and access management, encryption and logging, and privacy controls such as consent tagging, tracking technologies, anonymisation and pseudonymisation, privacy-enhancing technologies and AI/ML considerations. Data Life Cycle Management covers inventory and classification, data minimisation, transfer, retention and destruction.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "120 multiple-choice questions in 3.5 hours (210 minutes). Scores range from 200 to 800 and the passing score is 450. The exam is offered in English and Chinese (Simplified), and registration is continuous.",
        "You can take the exam without experience. To apply for certification, which you must do within five years of passing, you need three or more years of experience in the CDPSE domains.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Weight your time", body: "Spend about 40% of your study time on Privacy Engineering; it is the largest domain by far." },
        { title: "Know the governance basics", body: "Privacy principles, laws and documentation, data subject rights, vendors and incident handling." },
        { title: "Assess and evidence risk", body: "Privacy impact assessments, risk response, frameworks, metrics and compliance evidence." },
        { title: "Follow the data", body: "Inventory, classification, minimisation, cross-border transfer, retention and destruction." },
        { title: "Engineer the controls", body: "Pseudonymisation versus anonymisation, consent and tracking, encryption and hashing, PETs and AI/ML risks." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using older material with three domains; the current outline has four.",
        "Studying law in depth but not technical controls, which dominate the exam.",
        "Confusing anonymisation with pseudonymisation.",
        "Treating data destruction and retention as an afterthought.",
        "Picking the most technical answer instead of the one that best fits the privacy requirement.",
      ],
    },
  ],
  faq: [
    { question: "How many questions are on the CDPSE exam?", answer: "120 multiple-choice questions in 3.5 hours." },
    { question: "What is the CDPSE passing score?", answer: "450 on a scale of 200 to 800." },
    { question: "Which domain is the largest?", answer: "Privacy Engineering, at 39%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against ISACA's published exam content outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CDPSE Exam Guide 2026: Four Domains and Study Plan",
    description: "ISACA CDPSE guide: four domains with weights, 120 questions in 3.5 hours, 450 to pass, and a five-step study plan for privacy engineering.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
