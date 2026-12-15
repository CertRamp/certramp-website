import type { ExamGuide } from "@/config/types";

/**
 * CompTIA Cloud+ CV0-004 guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (CompTIA, exam objectives 1.2, verified 2026-11-04).
 */
export const cloudPlusCv0004Guide: ExamGuide = {
  slug: "comptia-cloud-plus-cv0-004",
  summary:
    "CompTIA Cloud+ (CV0-004) is a vendor-neutral exam for cloud administrators and engineers. It covers cloud architecture, deployment, operations, security, DevOps fundamentals and troubleshooting. You get a maximum of 90 multiple-choice and performance-based questions in 90 minutes and need 750 on a scale of 100–900. Cloud Architecture is the largest domain at 23%.",
  whoFor: [
    "Systems administrators moving into cloud roles",
    "Cloud engineers who want a vendor-neutral certification",
    "Network+ or Server+ holders building towards cloud",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam objectives (version 1.2) have six domains: Cloud Architecture (23%), Deployment (19%), Security (19%), Operations (17%), Troubleshooting (12%) and DevOps Fundamentals (10%).",
        "Because Cloud+ is vendor-neutral, questions use general terms: service and deployment models, availability, storage types, containers, migration, infrastructure as code, scaling, backup and recovery, identity and access management, and CI/CD. Many start with 'given a scenario', so you have to choose the best action, not just recall a definition.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "A maximum of 90 questions in 90 minutes, multiple choice and performance-based. The passing score is 750 on a scale of 100–900. The exam is offered in English and Japanese; CV0-004 launched on 24 September 2024.",
        "There are no prerequisites. CompTIA recommends 2–3 years of hands-on experience as a systems administrator or cloud engineer, and the objectives recommend Network+ and Server+ or equivalent knowledge.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Map the objectives", body: "Download the CV0-004 objectives and rate yourself on each of the six domains." },
        { title: "Architecture first", body: "Service and deployment models, availability, networking, storage, containers and cost: the largest domain." },
        { title: "Deploy with code", body: "Migration types, deployment strategies such as blue-green and canary, and infrastructure as code." },
        { title: "Secure and operate", body: "IAM, encryption, vulnerability management, observability, scaling, backup and recovery." },
        { title: "Troubleshoot under time", body: "Work through deployment, network and security scenarios and practise performance-based tasks." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying one cloud provider's product names instead of the vendor-neutral concepts.",
        "Leaving no time for performance-based questions, which take longer than multiple choice.",
        "Treating DevOps fundamentals as optional; it is 10% of the exam.",
        "Memorising backup terms without practising RPO and RTO scenarios.",
        "Skipping troubleshooting practice, which is 12% and scenario-heavy.",
      ],
    },
  ],
  faq: [
    { question: "How many questions are on CV0-004?", answer: "A maximum of 90, multiple choice and performance-based, in 90 minutes." },
    { question: "What is the passing score?", answer: "750 on a scale of 100–900." },
    { question: "Which domain is the largest?", answer: "Cloud Architecture, at 23%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against CompTIA's published objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CompTIA Cloud+ CV0-004 Exam Guide 2026",
    description: "CompTIA Cloud+ CV0-004 guide: six domains with weights, max 90 questions in 90 minutes, 750 to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
