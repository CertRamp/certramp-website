import type { ExamGuide } from "@/config/types";

/**
 * Palo Alto Networks Certified Network Security Professional guide. Exam facts come from the verified
 * `exam` record in src/config/certifications.ts (datasheet dated June 2026, verified 2026-11-04).
 * Question count, duration and passing score are not in the record, so none are given.
 */
export const paloAltoNetsecProGuide: ExamGuide = {
  slug: "palo-alto-netsec-pro",
  summary:
    "The Palo Alto Networks Certified Network Security Professional exam tests broad knowledge of the Strata and Prisma SASE portfolio: network security fundamentals, NGFW and SASE functionality, platform services such as Cloud-Delivered Security Services, maintenance and configuration, infrastructure management, and connectivity for on-premises, cloud, hybrid and remote users. Platform solutions, services and tools is the largest domain at 30%.",
  whoFor: [
    "Network security engineers working across firewalls and SASE",
    "Pre-sales and solution engineers for Palo Alto Networks products",
    "Analysts moving from day-to-day operations to platform-wide knowledge",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The datasheet (June 2026) has six domains: Platform Solutions, Services, and Tools (30%); Network Security Fundamentals (17%); Infrastructure Management and CDSS (17%); NGFW and SASE Solution Functionality (13%); Connectivity and Security (13%); and NGFW and SASE Solution Maintenance and Configuration (10%).",
        "Most objectives start with 'explain', so the exam tests understanding across products: App-ID inspection and the fast and slow path, decryption, PA-, VM-, CN-Series and Cloud NGFW, Prisma Access and Prisma SD-WAN, Panorama and Strata Cloud Manager, CDSS, IoT security, DLP and SaaS security, AIOps, and quantum and AI-related security risks.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "Registration is through Pearson VUE and the exam is in English. No prerequisites are stated.",
        "Recommended knowledge is basic network security, configuring Strata and Prisma SASE products, and using Panorama and Strata Cloud Manager. Check the official datasheet and certification handbook for the current number of questions, time limit and scoring.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Fundamentals", body: "App-ID, Content-ID, the single-pass architecture, fast and slow path, and decryption." },
        { title: "Know the form factors", body: "PA-Series, VM-Series, CN-Series and Cloud NGFW, and when each fits." },
        { title: "SASE", body: "Prisma Access for remote users and branches, and Prisma SD-WAN." },
        { title: "Security services", body: "CDSS components, IoT security, Enterprise DLP and SaaS security, plus AIOps." },
        { title: "Manage and connect", body: "Panorama and Strata Cloud Manager, and connectivity for hybrid networks and remote users." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Focusing only on on-premises firewalls; SASE and cloud products are a large part of the exam.",
        "Learning product names without knowing which problem each solves.",
        "Underestimating the 30% platform domain with CDSS, AIOps and new risk topics.",
        "Confusing Panorama with Strata Cloud Manager use cases.",
        "Skipping newer topics such as quantum and AI-related security risks.",
      ],
    },
  ],
  faq: [
    { question: "Which domain is the largest?", answer: "Platform Solutions, Services, and Tools, at 30%." },
    { question: "Are there prerequisites?", answer: "None stated. Basic network security knowledge and experience with Strata, Prisma SASE, Panorama and Strata Cloud Manager are recommended." },
    { question: "Where do I register?", answer: "Through Pearson VUE." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Palo Alto Networks' published datasheet. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Palo Alto Network Security Professional Exam Guide 2026",
    description: "Palo Alto Networks Network Security Professional guide: six domains with weights, NGFW, SASE, CDSS and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
