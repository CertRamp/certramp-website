import type { ExamGuide } from "@/config/types";

/**
 * iSAQB CPSA-F exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const isaqbCpsaFGuide: ExamGuide = {
  slug: "isaqb-cpsa-f",
  summary:
    "The iSAQB Certified Professional for Software Architecture, Foundation Level (CPSA-F) is a widely recognized entry certificate in software architecture. The exam has about 40 randomly drawn multiple-choice questions worth 1 or 2 points each, 75 minutes (plus 15 minutes in a foreign language), and you pass with at least 60% of the achievable points. It covers the five exam-relevant chapters of the 2025.1 curriculum, and the certificate is valid for life.",
  whoFor: [
    "Developers taking on architecture responsibility",
    "Software architects who want a recognized certificate",
    "Teams looking for a shared vocabulary for architecture work",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the CPSA-F exam actually tests",
      paragraphs: [
        "The 2025.1 curriculum has five exam-relevant chapters: Basic Concepts of Software Architecture; Requirements and Constraints; Design and Development of Software Architectures; Specification and Communication of Software Architectures; and Analysis and Assessment of Software Architectures. Chapter 6 with example architectures is not exam-relevant.",
        "Each learning goal has a relevance level: R1 content is examined, R2 may be examined and R3 is not. iSAQB publishes no exam weights, but the curriculum time is highest for design and development, followed by specification and communication.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has about 40 randomly drawn multiple-choice questions worth 1 or 2 points each. You have 75 minutes, or 15 minutes more in a foreign language, and you pass with at least 60% of the achievable points.",
        "Exams are run by independent certification bodies licensed by iSAQB. Accredited training is recommended but not required, and the certificate is valid for life.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Download the 2025.1 curriculum",
          body: "Mark all R1 and R2 learning goals; that is your checklist.",
        },
        {
          title: "Clarify the core terms",
          body: "Learn the meaning of architecture, building block, interface, constraint and quality attribute.",
        },
        {
          title: "Practise design principles and patterns",
          body: "Study coupling and cohesion, information hiding, dependency inversion, layers, pipes and filters, ports and adapters and microservices.",
        },
        {
          title: "Document an example system",
          body: "Describe a system with context, building block, runtime and deployment views and record decisions as ADRs.",
        },
        {
          title: "Practise exam-style questions",
          body: "Many questions have several correct answers or ask for the unsuitable option; read carefully.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Using an outdated curriculum. Version 2025.1 has applied since 1 April 2025.",
        "Studying R3 content and Chapter 6 too intensively; they are not examined.",
        "Mixing up functional requirements, quality requirements and constraints.",
        "Confusing coupling (dependencies between building blocks) with cohesion (unity within a building block).",
        "Believing there is one right architecture instead of trade-offs between qualities.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the CPSA-F exam have?",
      answer:
        "About 40 randomly drawn multiple-choice questions worth 1 or 2 points each, in 75 minutes.",
    },
    {
      question: "What is the pass mark?",
      answer: "At least 60% of the achievable points.",
    },
    {
      question: "Do I need a training course?",
      answer: "No. Accredited training is recommended but not required.",
    },
    {
      question: "Are CertRamp's CPSA-F questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the 2025.1 curriculum. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "iSAQB CPSA-F Exam Guide 2026: Curriculum, Format & Study Plan",
    description:
      "iSAQB CPSA-F guide: about 40 questions in 75 minutes, 60% to pass, the five exam chapters of curriculum 2025.1, principles, patterns and views.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
