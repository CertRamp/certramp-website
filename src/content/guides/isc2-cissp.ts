import type { ExamGuide } from "@/config/types";

/**
 * ISC2 CISSP exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 * CISSP is a registered mark of ISC2, used here only to name the certification.
 */
export const isc2CisspGuide: ExamGuide = {
  slug: "isc2-cissp",
  summary:
    "The ISC2 CISSP exam tests whether you can make sound security decisions across eight domains, from security and risk management to software development security. All languages use computerized adaptive testing: 100 to 150 items in a maximum of 3 hours, on the exam outline effective 15 April 2024. To become certified you need five years of relevant work experience; without it you can pass and become an Associate of ISC2.",
  whoFor: [
    "Security managers, architects and consultants with several years of hands-on security experience",
    "IT professionals moving into a security leadership or governance role",
    "Security+, SSCP or CISM holders who want the broad, management-level security credential",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CISSP exam actually tests",
      paragraphs: [
        "The CISSP outline has eight domains: Security and Risk Management; Asset Security; Security Architecture and Engineering; Communication and Network Security; Identity and Access Management; Security Assessment and Testing; Security Operations; and Software Development Security. The questions mix them freely, so a single scenario can touch risk, identity and operations at once.",
        "CISSP is famous for asking what a security leader should do first or best, not how to type a command. Expect scenarios where several answers are technically correct and you pick the one that protects people and the business, follows policy and addresses the root cause. Technical depth still matters in places, for example security models, cryptography and network protocols, but the exam rewards judgement over memorised port numbers.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the adaptive exam works",
      paragraphs: [
        "Since April 2024 the CISSP uses computerized adaptive testing in every exam language. You get between 100 and 150 items and up to 3 hours. The exam picks each next item based on your answers so far and stops once it is statistically confident you are above or below the passing standard, so finishing at 100 items says nothing on its own about whether you passed.",
        "You cannot skip items or go back to change an answer. Read each question carefully, decide and move on. The exam is available in English, Chinese, Japanese, German and Spanish.",
      ],
    },
    {
      id: "study-plan",
      heading: "A six-step preparation plan",
      steps: [
        {
          title: "Map your experience to the eight domains",
          body: "Read the ISC2 exam outline and rate yourself in every domain. Most candidates are strong in two or three and need to build the rest from scratch.",
        },
        {
          title: "Build the management mindset",
          body: "For every topic, ask who owns the decision, what the policy says and what the business impact is. The best CISSP answer usually starts with understanding risk and requirements, not with buying a tool.",
        },
        {
          title: "Learn the core models and concepts",
          body: "Know the security models (Bell-LaPadula, Biba, Clark-Wilson), symmetric and asymmetric cryptography and PKI, the OSI model, identity and federation, and the incident response and business continuity life cycles.",
        },
        {
          title: "Practise with scenario questions",
          body: "Work through questions that ask for the first, best or most important action. After each one, write down why the other options are worse, not just why the right one is right.",
        },
        {
          title: "Train for no going back",
          body: "Take practice exams without changing answers after you move on. This builds the habit the adaptive exam requires.",
        },
        {
          title: "Plan the experience requirement",
          body: "Check whether your work history meets the five-year requirement before you book. If not, you can still pass and become an Associate of ISC2 while you gain the experience.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Answering like a technician. The exam wants the response of a security leader who balances risk, cost and business goals.",
        "Ignoring the weaker domains. Adaptive testing finds gaps quickly, and every domain appears in the exam.",
        "Choosing a technical fix before the policy, risk assessment or senior management decision that should come first.",
        "Forgetting that human safety always comes first in incident and disaster scenarios.",
        "Reading too fast. Words such as first, best, most and least decide which of several reasonable answers is correct.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CISSP exam have?",
      answer: "Between 100 and 150 items in a maximum of 3 hours. The exam is adaptive and stops when it can decide whether you passed.",
    },
    {
      question: "Is the CISSP exam adaptive in every language?",
      answer: "Yes. Since April 2024 ISC2 uses computerized adaptive testing for all CISSP exam languages.",
    },
    {
      question: "What experience do I need for CISSP?",
      answer:
        "ISC2 requires five years of work experience in eligible security domains. If you pass without it, you can become an Associate of ISC2 and have up to six years to earn the experience.",
    },
    {
      question: "Which exam outline is current?",
      answer: "The CISSP exam outline effective 15 April 2024, with eight domains.",
    },
    {
      question: "Are CertRamp's CISSP questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published ISC2 exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "CISSP Exam Guide 2026: Domains, Adaptive Format & Study Plan",
    description:
      "CISSP guide for the April 2024 outline: 100 to 150 adaptive items in 3 hours, all eight domains, experience requirements, common mistakes and a six-step study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
