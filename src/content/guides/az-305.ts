import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AZ-305 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const az305Guide: ExamGuide = {
  slug: "az-305",
  summary:
    "Microsoft AZ-305 (Designing Microsoft Azure Infrastructure Solutions) is the exam for the Azure Solutions Architect Expert certification. It tests design decisions in four areas: identity, governance and monitoring (25–30%), data storage (20–25%), business continuity (15–20%) and infrastructure (30–35%). You need a scaled score of 700, and the certification also requires the Azure Administrator Associate (AZ-104).",
  whoFor: [
    "Azure administrators moving into solution architecture",
    "Cloud architects who design Azure solutions for customers",
    "Engineers preparing for the Azure Solutions Architect Expert certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AZ-305 actually tests",
      paragraphs: [
        "The skills outline (as of 17 April 2026) has four areas: Design identity, governance, and monitoring solutions (25–30%), Design data storage solutions (20–25%), Design business continuity solutions (15–20%) and Design infrastructure solutions (30–35%).",
        "AZ-305 is about choosing, not configuring. Expect requirements such as compliance, availability targets, cost limits or minimal administration, and select the Azure service or design that meets them. Case studies with several questions about one company are common.",
      ],
    },
    {
      id: "exam-structure",
      heading: "Exam and certification requirements",
      paragraphs: [
        "You need a scaled score of 700 or greater. The exam is scheduled through Pearson VUE and offered in ten languages, including English and German.",
        "To earn Azure Solutions Architect Expert you must also hold the Azure Administrator Associate certification (AZ-104). Microsoft recommends experience with IT operations, Azure administration, Azure development and DevOps processes.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Read the skills outline",
          body: "Work through every item of the April 2026 skills measured and plan by the weights.",
        },
        {
          title: "Know the decision trees",
          body: "For compute, storage, databases, networking and identity, learn which service fits which requirement.",
        },
        {
          title: "Practise governance",
          body: "Study management groups, Azure Policy, RBAC, tagging and landing zones.",
        },
        {
          title: "Design for continuity",
          body: "Know availability zones, region pairs, Azure Site Recovery, backup and the SLA implications of each design.",
        },
        {
          title: "Work through case studies",
          body: "Practise long case studies and keep track of all stated requirements.",
        },
        {
          title: "Book with a margin",
          body: "Book once you pass full practice exams consistently.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering like an administrator with configuration steps instead of design choices.",
        "Ignoring cost and administrative effort when two designs both meet the technical need.",
        "Confusing high availability (zones) with disaster recovery (regions).",
        "Underestimating governance with Azure Policy and management groups.",
        "Forgetting that the expert certification also requires AZ-104.",
      ],
    },
  ],
  faq: [
    {
      question: "What score do I need to pass AZ-305?",
      answer: "700 or greater on a scaled score.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 17 April 2026.",
    },
    {
      question: "Do I need AZ-104?",
      answer:
        "Yes, to earn the Azure Solutions Architect Expert certification you also need the Azure Administrator Associate (AZ-104).",
    },
    {
      question: "Are CertRamp's AZ-305 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AZ-305 Exam Guide 2026: Azure Solutions Architect Expert",
    description:
      "Microsoft AZ-305 guide: 700 to pass, four design areas with weights, AZ-104 requirement, common mistakes and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
