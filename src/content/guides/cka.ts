import type { ExamGuide } from "@/config/types";

/**
 * CKA exam guide. Exam facts come from the verified `exam` record in src/config/certifications.ts
 * (Linux Foundation / CNCF curriculum v1.37, verified 2026-11-03).
 */
export const ckaGuide: ExamGuide = {
  slug: "cka",
  summary:
    "The Certified Kubernetes Administrator (CKA) exam tests whether you can run Kubernetes clusters from the command line: troubleshoot them, install and configure them, and manage networking, workloads and storage. It is a 2-hour, online-proctored, performance-based exam: you solve tasks in live clusters, not multiple-choice questions. You pass with 66%. Troubleshooting is the largest domain at 30%.",
  whoFor: [
    "Platform and DevOps engineers who operate Kubernetes clusters",
    "System administrators moving into cloud-native infrastructure",
    "Developers who want to understand and run the clusters their apps live on",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The curriculum (v1.37) has five domains: Troubleshooting (30%); Cluster Architecture, Installation & Configuration (25%); Services & Networking (20%); Workloads & Scheduling (15%); and Storage (10%).",
        "Every task is hands-on. You get a terminal, a set of clusters and a task such as fixing a broken node, exposing a deployment, restricting traffic with a network policy or creating a persistent volume claim. What counts is the end state of the cluster, so speed with kubectl and knowing where to look matter more than memorised facts.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 2 hours, is online-proctored and is solved from a command line running Kubernetes. The passing score is 66%. There are no prerequisites.",
        "Tasks differ a lot in length. A common strategy is to do the quick tasks first, flag the long ones and come back, rather than lose 20 minutes on one problem.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Get fast with kubectl", body: "Imperative commands, --dry-run=client -o yaml to generate manifests, and kubectl explain instead of searching." },
        { title: "Build a cluster", body: "Install a cluster with kubeadm, join a node, and practise an upgrade and an etcd backup and restore." },
        { title: "Break and fix things", body: "Troubleshooting is 30%: practise broken kubelets, failing pods, wrong services and DNS problems." },
        { title: "Cover networking and storage", body: "Services, Ingress or Gateway API, network policies, persistent volumes, claims and storage classes." },
        { title: "Practise under time pressure", body: "Timed task sets in a real cluster, switching contexts between clusters as the exam requires." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying with multiple-choice material only: the exam is entirely hands-on.",
        "Forgetting to switch to the right cluster context before a task.",
        "Writing YAML from scratch instead of generating it and editing.",
        "Underestimating troubleshooting, the largest domain.",
        "Spending too long on one task instead of moving on and coming back.",
      ],
    },
  ],
  faq: [
    { question: "Is the CKA exam multiple choice?", answer: "No. It is performance-based: you solve tasks in live Kubernetes clusters from a command line." },
    { question: "What score do I need to pass the CKA?", answer: "66%." },
    { question: "How long is the CKA exam?", answer: "2 hours." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against the published CNCF curriculum. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CKA Exam Guide 2026: Domains, Format, Study Plan",
    description: "Certified Kubernetes Administrator guide: five domains with weights, 2-hour hands-on exam, 66% to pass, and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
