import type { ExamGuide } from "@/config/types";

/**
 * CompTIA A+ Core 1 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const comptiaAPlusCore1Guide: ExamGuide = {
  slug: "comptia-a-plus-core-1-220-1201",
  summary:
    "CompTIA A+ Core 1 (220-1201, V15) has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and you need 675 on a scale of 100 to 900. The domains are Mobile devices (13%), Networking (23%), Hardware (25%), Virtualization and cloud computing (11%) and Hardware and network troubleshooting (28%).",
  whoFor: [
    "Help desk and desktop support beginners",
    "Career changers entering IT support",
    "Students preparing for a first IT certification",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What 220-1201 actually tests",
      paragraphs: [
        "The V15 objectives have these domains: Mobile devices (13%), Networking (23%), Hardware (25%), Virtualization and cloud computing (11%) and Hardware and network troubleshooting (28%).",
        "Expect practical scenarios: choosing the right cable, connector or component, configuring a SOHO network, understanding cloud and virtualization concepts, and following the troubleshooting methodology to fix hardware and network problems.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has a maximum of 90 questions in 90 minutes, including performance-based questions that simulate real tasks. The passing score is 675 on a scale of 100 to 900.",
        "There is no required prerequisite. CompTIA recommends 12 months of hands-on experience in an IT support specialist role. A+ certification requires passing both Core 1 (220-1201) and Core 2 (220-1202).",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Download the 220-1201 objectives",
          body: "Use them as your checklist and plan by the weights; troubleshooting is the largest domain at 28%.",
        },
        {
          title: "Learn the hardware hands-on",
          body: "Identify RAM types, storage interfaces, connectors and power supply specs, ideally on real or virtual hardware.",
        },
        {
          title: "Master networking basics",
          body: "Know common ports, IP addressing, DHCP, DNS, Wi-Fi standards and SOHO router settings.",
        },
        {
          title: "Practise the troubleshooting method",
          body: "Apply CompTIA's six-step troubleshooting methodology to every practice scenario.",
        },
        {
          title: "Practise performance-based questions",
          body: "Do labs or simulations and take timed practice exams before booking.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Memorizing port numbers without understanding the protocols.",
        "Skipping the troubleshooting steps and jumping to a fix.",
        "Ignoring printers and mobile devices, which still appear.",
        "Underestimating performance-based questions.",
        "Studying with material for older A+ versions.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does 220-1201 have?",
      answer: "A maximum of 90 questions in 90 minutes.",
    },
    {
      question: "What score do I need?",
      answer: "675 on a scale of 100 to 900.",
    },
    {
      question: "Do I need both Core exams?",
      answer:
        "Yes. A+ certification requires passing Core 1 (220-1201) and Core 2 (220-1202).",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published objectives. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CompTIA A+ Core 1 (220-1201) Exam Guide 2026",
    description:
      "CompTIA A+ Core 1 220-1201 guide: up to 90 questions in 90 minutes, 675 to pass, five domains with weights, troubleshooting method and a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
