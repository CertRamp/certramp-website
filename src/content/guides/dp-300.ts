import type { ExamGuide } from "@/config/types";

/**
 * Microsoft DP-300 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const dp300Guide: ExamGuide = {
  slug: "dp-300",
  summary:
    "Microsoft DP-300 (Administering Microsoft Azure SQL Solutions) leads to the Azure Database Administrator Associate certification. The exam lasts 100 minutes and you need 700 to pass. The skills measured (as of 27 October 2026) cover planning data platform resources (15–20%), securing the environment (20–25%), monitoring and optimizing (20–25%), automation (15–20%) and high availability and disaster recovery (20–25%).",
  whoFor: [
    "Database administrators moving SQL Server workloads to Azure",
    "Cloud engineers responsible for Azure SQL",
    "Data professionals who manage performance and availability",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What DP-300 actually tests",
      paragraphs: [
        "The skills outline has five areas: Plan and implement data platform resources (15–20%); Implement a secure environment (20–25%); Monitor, configure, and optimize database resources (20–25%); Configure and manage automation of tasks (15–20%); and Plan and configure a high availability and disaster recovery (HA/DR) environment (20–25%).",
        "Questions cover Azure SQL Database, Azure SQL Managed Instance and SQL Server on Azure VMs: deployment options, authentication with Microsoft Entra ID, encryption and auditing, Query Store and performance tuning, automation with jobs and scripts, backups, geo-replication and failover groups.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 100 minutes, and you need a score of 700 or greater.",
        "There are no formal prerequisites. Microsoft expects experience administering SQL Server and Azure SQL.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the skills outline",
          body: "Use the skills measured as of 27 October 2026 as your checklist.",
        },
        {
          title: "Compare deployment options",
          body: "Know when to use SQL Database, Managed Instance or SQL Server on VMs, and the purchasing models.",
        },
        {
          title: "Secure databases",
          body: "Practise Entra authentication, TDE, Always Encrypted, auditing and firewall rules.",
        },
        {
          title: "Tune performance",
          body: "Use Query Store, DMVs, indexes and automatic tuning.",
        },
        {
          title: "Plan HA/DR",
          body: "Practise backups, point-in-time restore, active geo-replication and failover groups.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Confusing the capabilities of SQL Database and Managed Instance.",
        "Mixing up TDE, Always Encrypted and dynamic data masking.",
        "Ignoring automation options such as elastic jobs and SQL Agent.",
        "Not knowing RPO and RTO characteristics of HA/DR options.",
        "Studying an old skills outline.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is DP-300?",
      answer: "100 minutes. You need a score of 700 or greater.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 27 October 2026.",
    },
    {
      question: "Which certification does DP-300 lead to?",
      answer: "Microsoft Certified: Azure Database Administrator Associate.",
    },
    {
      question: "Are CertRamp's DP-300 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "DP-300 Exam Guide 2026: Azure Database Administrator Associate",
    description:
      "Microsoft DP-300 guide: 100 minutes, 700 to pass, five skill areas with weights, Azure SQL security, performance, automation and HA/DR, plus a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
