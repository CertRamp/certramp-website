import type { ExamGuide } from "@/config/types";

/**
 * CKS exam guide. Exam facts come from the verified `exam` record in src/config/certifications.ts
 * (Linux Foundation / CNCF curriculum v1.37, verified 2026-11-04).
 */
export const cksGuide: ExamGuide = {
  slug: "cks",
  summary:
    "The Certified Kubernetes Security Specialist (CKS) exam tests whether you can secure Kubernetes clusters and workloads hands-on: cluster setup and hardening, system hardening, microservice vulnerabilities, supply chain security and runtime security. It is a 2-hour, online-proctored, performance-based exam, you pass with 67%, and you must have passed the CKA first.",
  whoFor: [
    "Kubernetes administrators who already hold the CKA",
    "Platform and security engineers responsible for cluster security",
    "DevSecOps engineers securing container supply chains",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The curriculum (v1.37) has six domains: Cluster Setup (15%); Cluster Hardening (15%); System Hardening (10%); Minimize Microservice Vulnerabilities (20%); Supply Chain Security (20%); and Monitoring, Logging and Runtime Security (20%).",
        "Three domains make up 60%: microservice vulnerabilities, supply chain and runtime security. Expect tasks such as restricting pods with security contexts and Pod Security Standards, locking down the API server, scanning images, enforcing admission policies, and detecting suspicious behaviour at runtime.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 2 hours, is online-proctored and is solved from a command line running Kubernetes. You pass with 67%. The Linux Foundation states that the exam environment currently runs Kubernetes v1.35.",
        "You must have passed the CKA before you can attempt the CKS. Many tasks build on CKA skills, so fast kubectl work matters just as much here.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Refresh your CKA speed", body: "kubectl, manifests and contexts must be second nature before you add security work." },
        { title: "Harden the cluster", body: "API server flags, RBAC least privilege, service account tokens, network policies and audit logging." },
        { title: "Secure workloads", body: "Security contexts, Pod Security Standards, secrets handling and runtime sandboxes." },
        { title: "Secure the supply chain", body: "Image scanning, minimal base images, signed images and admission control." },
        { title: "Watch the runtime", body: "Detect and investigate suspicious behaviour with runtime security tools and audit logs." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Booking the CKS without a solid CKA base: the exam assumes fast cluster administration.",
        "Reading about tools without using them in a cluster.",
        "Changing API server flags without checking that the control plane comes back up.",
        "Underestimating supply chain and runtime security, which are 40% together.",
        "Spending too long on one task instead of moving on.",
      ],
    },
  ],
  faq: [
    { question: "Do I need the CKA before the CKS?", answer: "Yes. You must have passed the CKA before you can attempt the CKS." },
    { question: "What score do I need to pass the CKS?", answer: "67%." },
    { question: "Is the CKS exam hands-on?", answer: "Yes. It is a 2-hour, performance-based exam solved from a command line in live clusters." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against the published CNCF curriculum. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CKS Exam Guide 2026: Domains, Format, Study Plan",
    description: "Certified Kubernetes Security Specialist guide: six domains with weights, 2-hour hands-on exam, 67% to pass, CKA required, and a study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
