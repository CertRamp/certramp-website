import type { ExamGuide } from "@/config/types";

/**
 * Microsoft SC-100 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const sc100Guide: ExamGuide = {
  slug: "sc-100",
  summary:
    "Microsoft SC-100 (Microsoft Cybersecurity Architect) is the exam for the Cybersecurity Architect Expert certification. It tests security architecture decisions in four areas: aligning with security best practices (20–25%), security operations, identity and compliance (25–30%), infrastructure security (25–30%) and application and data security (20–25%). You need a scaled score of 700, and the certification also requires one of three listed associate certifications.",
  whoFor: [
    "Security engineers moving into architecture roles",
    "Cloud security architects working with Microsoft security products",
    "Holders of SC-200, SC-300 or the Cloud and AI Security Engineer certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What SC-100 actually tests",
      paragraphs: [
        "The skills outline (as of 21 October 2026) has four areas: Design solutions that align with security best practices and priorities (20–25%); Design security operations, identity, and compliance capabilities (25–30%); Design security solutions for infrastructure (25–30%); and Design security solutions for applications and data (20–25%).",
        "SC-100 is a design exam built around Zero Trust and Microsoft's reference material: the Microsoft Cybersecurity Reference Architectures (MCRA), the Microsoft Cloud Security Benchmark (MCSB), the Cloud Adoption Framework and the Well-Architected Framework. Expect case studies that ask which strategy, framework or product combination best meets security and business requirements.",
      ],
    },
    {
      id: "exam-structure",
      heading: "Exam and certification requirements",
      paragraphs: [
        "You need a scaled score of 700 or greater. The exam is scheduled through Pearson VUE and offered in ten languages.",
        "To earn Cybersecurity Architect Expert you must also hold one of: Identity and Access Administrator Associate, Security Operations Analyst Associate, or Cloud and AI Security Engineer Associate.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the current skills outline",
          body: "Use the skills measured as of 21 October 2026 as your checklist.",
        },
        {
          title: "Learn Zero Trust deeply",
          body: "Know the principles verify explicitly, use least privilege and assume breach, and how they map to identity, endpoints, data, apps, infrastructure and networks.",
        },
        {
          title: "Study the reference frameworks",
          body: "Read MCRA, MCSB, CAF and the Well-Architected security pillar; many answers point to them.",
        },
        {
          title: "Design for ransomware resilience",
          body: "Know Microsoft's ransomware guidance, privileged access strategy and backup protection.",
        },
        {
          title: "Practise case studies",
          body: "Work through long scenarios and track every business and security requirement.",
        },
        {
          title: "Book with a margin",
          body: "Book once you consistently pass full practice exams.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering with configuration details instead of architecture decisions.",
        "Ignoring the frameworks (MCRA, MCSB, CAF, WAF) that many questions refer to.",
        "Treating identity, security operations and compliance as separate silos.",
        "Studying with old SC-100 material without checking the October 2026 outline.",
        "Forgetting the associate certification needed for the expert credential.",
      ],
    },
  ],
  faq: [
    {
      question: "What score do I need for SC-100?",
      answer: "700 or greater on a scaled score.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 21 October 2026.",
    },
    {
      question: "Which other certification do I need?",
      answer:
        "One of Identity and Access Administrator Associate, Security Operations Analyst Associate, or Cloud and AI Security Engineer Associate.",
    },
    {
      question: "Are CertRamp's SC-100 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "SC-100 Exam Guide 2026: Microsoft Cybersecurity Architect",
    description:
      "Microsoft SC-100 guide: 700 to pass, four design areas with weights, Zero Trust and reference frameworks, prerequisites and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
