import type { ExamGuide } from "@/config/types";

/**
 * Palo Alto Networks Certified Network Security Analyst guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts (datasheet dated August 2025, verified 2026-11-04).
 * Question count, duration and passing score are not in the record, so none are given.
 */
export const paloAltoNetsecAnalystGuide: ExamGuide = {
  slug: "palo-alto-netsec-analyst",
  summary:
    "The Palo Alto Networks Certified Network Security Analyst exam tests day-to-day work on Palo Alto Networks firewalls and SASE: creating and applying objects and profiles, writing security, NAT, decryption and SD-WAN policies, operating with Strata Cloud Manager, and troubleshooting. Objects and policies are 30% each, management and operations 26%, and troubleshooting 14%.",
  whoFor: [
    "Security analysts and administrators who manage Palo Alto Networks policies",
    "SOC and network operations staff using Strata Cloud Manager",
    "Candidates building towards the Network Security Professional or NGFW Engineer certifications",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The datasheet (August 2025) has four domains: Object Configuration Creation and Application (30%); Policy Creation and Application (30%); Management and Operations (26%); and Troubleshooting (14%).",
        "Objects include security profile groups, decryption profiles, external dynamic lists, custom URL categories and data patterns, log forwarding, data security, IoT, DoS and SD-WAN profiles. Policies cover security rules with App-ID, User-ID and Content-ID, NAT, decryption, application override, policy-based forwarding and SD-WAN. Operations covers centralised management, Command Center, Activity Insights, Policy Optimizer and the Log Viewer.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "Registration is through Pearson VUE and the exam is in English. Palo Alto Networks states no prerequisites and recommends reviewing the datasheet topics and completing the digital learning path.",
        "Check the official datasheet and certification handbook for the current number of questions, time limit and scoring.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Build objects", body: "Security profile groups, EDLs, custom URL categories and log forwarding profiles." },
        { title: "Write policies", body: "App-ID based security rules, NAT, decryption, application override and PBF." },
        { title: "Add SD-WAN", body: "SD-WAN profiles, path quality and SLA-based routing policies." },
        { title: "Operate centrally", body: "Strata Cloud Manager, Command Center, Activity Insights and Policy Optimizer." },
        { title: "Troubleshoot", body: "Commit and push errors, misconfigurations, logs, and device health." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Writing port-based rules instead of App-ID based rules.",
        "Forgetting that NAT and security rules evaluate pre-NAT and post-NAT addresses differently.",
        "Creating profiles but not attaching them to rules.",
        "Skipping Strata Cloud Manager workflows, which make up much of operations.",
        "Ignoring SD-WAN objects and policies, which appear in two domains.",
      ],
    },
  ],
  faq: [
    { question: "What are the exam domains?", answer: "Object Configuration 30%, Policy Creation 30%, Management and Operations 26%, Troubleshooting 14%." },
    { question: "Are there prerequisites?", answer: "None stated. Palo Alto Networks recommends the digital learning path." },
    { question: "Where do I register?", answer: "Through Pearson VUE." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Palo Alto Networks' published datasheet. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Palo Alto Network Security Analyst Exam Guide 2026",
    description: "Palo Alto Networks Network Security Analyst guide: four domains with weights, objects, policies, Strata Cloud Manager and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
