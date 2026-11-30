import type { ExamGuide } from "@/config/types";

/**
 * CompTIA A+ Core 2 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const comptiaAPlusCore2Guide: ExamGuide = {
  slug: "comptia-a-plus-core-2-220-1202",
  summary:
    "CompTIA A+ Core 2 (220-1202, V15) has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and you need 700 on a scale of 100 to 900. The domains are Operating systems (28%), Security (28%), Software troubleshooting (23%) and Operational procedures (21%).",
  whoFor: [
    "Help desk and desktop support beginners",
    "Career changers entering IT support",
    "Core 1 candidates completing the A+ certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What 220-1202 actually tests",
      paragraphs: [
        "The V15 objectives have these domains: Operating systems (28%), Security (28%), Software troubleshooting (23%) and Operational procedures (21%).",
        "Expect scenarios on installing and configuring Windows, macOS and Linux, command-line tools, security settings and malware removal, troubleshooting application and OS issues, and following operational procedures such as change management and documentation.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has a maximum of 90 questions in 90 minutes, including performance-based questions that simulate real tasks. The passing score is 700 on a scale of 100 to 900.",
        "There is no required prerequisite. CompTIA recommends 12 months of hands-on experience in an IT support specialist role. A+ certification requires passing both Core 1 and Core 2.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Download the 220-1202 objectives",
          body: "Plan by the weights; operating systems and security together make up 56%.",
        },
        {
          title: "Practise Windows administration",
          body: "Use Settings, Control Panel, Task Manager, Event Viewer and command-line tools such as ipconfig, chkdsk and sfc.",
        },
        {
          title: "Learn the security basics",
          body: "Study MFA, account policies, BitLocker, firewall settings, social engineering and malware types.",
        },
        {
          title: "Practise the malware removal steps",
          body: "Know CompTIA's best-practice procedure for malware removal in order.",
        },
        {
          title: "Take timed practice exams",
          body: "Include performance-based questions and book once you pass with a margin.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Ignoring macOS and Linux basics.",
        "Mixing up the malware removal steps.",
        "Skipping operational procedures such as change management and safety.",
        "Not practising command-line tools.",
        "Studying with material for older A+ versions.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does 220-1202 have?",
      answer: "A maximum of 90 questions in 90 minutes.",
    },
    {
      question: "What score do I need?",
      answer: "700 on a scale of 100 to 900.",
    },
    {
      question: "Which domains carry the most weight?",
      answer: "Operating systems and Security, 28% each.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CompTIA A+ Core 2 (220-1202) Exam Guide 2026",
    description:
      "CompTIA A+ Core 2 220-1202 guide: up to 90 questions in 90 minutes, 700 to pass, four domains with weights, security, OS tools and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
