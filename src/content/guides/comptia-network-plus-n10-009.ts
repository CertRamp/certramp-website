import type { ExamGuide } from "@/config/types";

/**
 * CompTIA Network+ exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const comptiaNetworkPlusGuide: ExamGuide = {
  slug: "comptia-network-plus-n10-009",
  summary:
    "CompTIA Network+ (N10-009, V9) has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and you need 720 on a scale of 100 to 900. The domains are Networking concepts (23%), Network implementation (20%), Network operations (19%), Network security (14%) and Network troubleshooting (24%).",
  whoFor: [
    "Network support technicians and junior administrators",
    "A+ holders moving into networking",
    "IT staff who manage small and medium networks",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What N10-009 actually tests",
      paragraphs: [
        "The V9 objectives have these domains: Networking concepts (23%), Network implementation (20%), Network operations (19%), Network security (14%) and Network troubleshooting (24%).",
        "Expect scenarios on the OSI model, IP addressing and subnetting, routing and switching, wireless, network services, monitoring, security controls and troubleshooting connectivity problems.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has a maximum of 90 questions in 90 minutes, including performance-based questions that simulate real tasks. The passing score is 720 on a scale of 100 to 900.",
        "There is no required prerequisite. CompTIA recommends A+ and 9 to 12 months of hands-on experience as a junior network administrator or network support technician.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Download the N10-009 objectives",
          body: "Plan by the weights; troubleshooting and concepts make up almost half the exam.",
        },
        {
          title: "Master subnetting",
          body: "Practise CIDR notation and subnet calculations until they are quick.",
        },
        {
          title: "Learn switching and routing",
          body: "Know VLANs, trunking, spanning tree, static and dynamic routing.",
        },
        {
          title: "Cover security and operations",
          body: "Study segmentation, ACLs, monitoring, documentation and disaster recovery basics.",
        },
        {
          title: "Practise troubleshooting labs",
          body: "Use simulators and take timed practice exams with performance-based questions.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Skipping subnetting practice.",
        "Confusing layer 2 and layer 3 devices and functions.",
        "Ignoring IPv6.",
        "Not following a structured troubleshooting method.",
        "Underestimating performance-based questions.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does N10-009 have?",
      answer: "A maximum of 90 questions in 90 minutes.",
    },
    {
      question: "What score do I need?",
      answer: "720 on a scale of 100 to 900.",
    },
    {
      question: "Do I need A+ first?",
      answer:
        "No. CompTIA recommends A+ and some hands-on experience, but neither is required.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CompTIA Network+ N10-009 Exam Guide 2026",
    description:
      "CompTIA Network+ N10-009 guide: up to 90 questions in 90 minutes, 720 to pass, five domains with weights, subnetting, troubleshooting and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
