import type { ExamGuide } from "@/config/types";

/**
 * Certified Kubernetes Application Developer (CKAD) exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const ckadGuide: ExamGuide = {
  slug: "ckad",
  summary:
    "The Certified Kubernetes Application Developer (CKAD) exam from The Linux Foundation and CNCF tests designing, building and deploying applications on Kubernetes. It is an online, proctored, performance-based exam: you solve 15 to 20 tasks on the command line in 2 hours and need 66% to pass. The domains are Application Design and Build (20%), Application Deployment (20%), Application Observability and Maintenance (15%), Application Environment, Configuration and Security (25%) and Services and Networking (20%).",
  whoFor: [
    "Developers who build and deploy applications on Kubernetes",
    "DevOps engineers who work with Kubernetes workloads",
    "Candidates preparing for CKA or CKS who want a developer focus first",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What CKAD actually tests",
      paragraphs: [
        "The curriculum (v1.37) has five domains: Application Design and Build (20%); Application Deployment (20%); Application Observability and Maintenance (15%); Application Environment, Configuration and Security (25%); and Services and Networking (20%).",
        "Tasks cover container images, workload resources such as Deployments, CronJobs and DaemonSets, multi-container Pod patterns, volumes, rolling updates, Helm and Kustomize, probes and debugging, ConfigMaps, Secrets, resource limits, security contexts, ServiceAccounts, Services, Ingress and NetworkPolicies.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "CKAD is an online, remotely proctored, performance-based exam. You solve 15 to 20 tasks on the command line in 2 hours, and you pass with 66%.",
        "There are no prerequisites. Because the exam is hands-on, knowledge questions like the ones below are only a check of understanding. You also need lots of practice with kubectl in a real cluster.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the curriculum",
          body: "Use the CKAD curriculum for the current Kubernetes version as your checklist.",
        },
        {
          title: "Practise kubectl speed",
          body: "Use imperative commands and --dry-run=client -o yaml to create manifests fast.",
        },
        {
          title: "Cover every domain hands-on",
          body: "Build Deployments, Jobs, ConfigMaps, Secrets, probes, Services, Ingress and NetworkPolicies.",
        },
        {
          title: "Learn Helm and Kustomize",
          body: "Install charts and apply overlays.",
        },
        {
          title: "Do timed mock exams",
          body: "Practise in a simulated environment under time pressure.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Only reading theory without hands-on practice.",
        "Typing YAML from scratch instead of generating it.",
        "Forgetting to switch to the right context or namespace for a task.",
        "Spending too long on one task.",
        "Not knowing how to use the Kubernetes documentation quickly.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the CKAD format?",
      answer:
        "An online, proctored, performance-based exam with 15 to 20 command-line tasks in 2 hours.",
    },
    { question: "What is the passing score?", answer: "66%." },
    {
      question: "Are there multiple-choice questions?",
      answer:
        "No. The real exam is hands-on. CertRamp's questions check understanding alongside hands-on practice.",
    },
    {
      question: "Are CertRamp's CKAD questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CKAD Exam Guide 2026: Domains, Format and Study Plan",
    description:
      "CKAD guide: performance-based, 15 to 20 tasks in 2 hours, 66% to pass, five domains with weights, common mistakes and a hands-on study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
