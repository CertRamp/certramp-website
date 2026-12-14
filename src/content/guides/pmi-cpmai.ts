import type { ExamGuide } from "@/config/types";

/**
 * PMI-CPMAI exam guide. Exam facts come from the verified `exam` record in src/config/certifications.ts and
 * PMI's PMI-CPMAI Examination Content Outline and Specifications (September 2025), checked 2026-12-14.
 */
export const pmiCpmaiGuide: ExamGuide = {
  slug: "pmi-cpmai",
  summary:
    "PMI Certified Professional in Managing AI (PMI-CPMAI) certifies that you can lead AI projects from the business problem to a running solution, responsibly. The exam has 120 questions (100 scored, 20 unscored) in 160 minutes. Two domains make up more than half of it: identify business needs and solutions (26%) and identify data needs (26%). You must complete the PMI-CPMAI Exam Prep Course before you can schedule the exam.",
  whoFor: [
    "Project and programme managers who run AI or data projects",
    "Product owners and business analysts who scope AI solutions",
    "Data and IT leads who manage AI delivery and governance",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The Examination Content Outline (September 2025) has five domains: support responsible and trustworthy AI efforts (15%); identify business needs and solutions (26%); identify data needs (26%); manage AI model development and evaluation (16%); and operationalize AI solution (17%).",
        "This is a management exam, not a data science exam. Tasks include evaluating AI feasibility, defining success criteria and ROI, scoping the project, finding data sources and data SMEs, checking privacy and compliance, making go/no-go decisions on data and model readiness, and planning deployment, governance, metrics and handover. Responsible AI runs through all of it: transparency, bias checks, regulatory compliance and an audit trail.",
      ],
    },
    {
      id: "data-first",
      heading: "Why data carries so much weight",
      paragraphs: [
        "A quarter of the exam is about data needs alone, and data preparation and quality also appear in the model development domain. The outline expects you to define what data the solution needs, find where it lives and who knows it, gather it, check privacy and access, evaluate it, and decide whether it is good enough, before anyone builds a model.",
        "Many exam scenarios turn on that decision. If the data is not adequate, the right answer is often to stop, change scope or get better data, not to start modelling and hope.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 120 questions in 160 minutes: 100 scored and 20 unscored pretest questions. Tutorial and survey time is not counted.",
        "Completing the PMI-CPMAI Exam Prep Course is required to schedule and take the exam. No prior project management, technical or AI experience is required, and PMI membership is not required.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Complete the prep course",
          body: "It is required for eligibility and follows the methodology the exam is built on.",
        },
        {
          title: "Master business understanding",
          body: "Problem definition, AI feasibility, risk assessment, scope, ROI and success criteria.",
        },
        {
          title: "Go deep on data",
          body: "Data requirements, sources, SMEs, privacy and access, evaluation, and the go/no-go decision.",
        },
        {
          title: "Learn the model and operations steps",
          body: "Technique selection, QA, training, readiness for operation, deployment, governance and handover.",
        },
        {
          title: "Weave in responsible AI",
          body: "Transparency, bias checks, compliance and accountability documentation in every phase.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying algorithms in depth instead of the decisions a manager has to make.",
        "Underestimating the two largest domains, business needs and data needs, which together are 52%.",
        "Skipping the go/no-go points and treating AI projects like a straight line.",
        "Treating responsible AI as a final checklist instead of a thread through the whole project.",
        "Forgetting that deployment is not the end: governance, metrics and transition plans are tested too.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the PMI-CPMAI exam have?",
      answer: "120 questions in 160 minutes: 100 scored and 20 unscored pretest questions.",
    },
    {
      question: "Do I need to take a course first?",
      answer: "Yes. Completing the PMI-CPMAI Exam Prep Course is required to schedule and take the exam.",
    },
    {
      question: "Do I need project management or AI experience?",
      answer:
        "No prior experience or certification is required, and PMI membership is not required, although project management or AI fundamentals help.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against PMI's published Examination Content Outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PMI-CPMAI Exam Guide 2026: Domains, Format, Study Plan",
    description:
      "PMI-CPMAI guide: five domains with weights, 120 questions in 160 minutes, required prep course, and a five-step study plan for managing AI projects.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
