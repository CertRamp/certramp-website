import type { ExamGuide } from "@/config/types";

/**
 * HRCI PHR exam guide. Exam facts come from the verified `exam` record in src/config/certifications.ts
 * (HRCI PHR page, verified 2026-12-15). The passing score is not published there, so none is given.
 */
export const phrGuide: ExamGuide = {
  slug: "hrci-phr",
  summary:
    "The HRCI Professional in Human Resources (PHR) exam tests operational HR knowledge and U.S. employment law across seven functional areas, from business management and talent acquisition to total rewards, employee and labor relations and HR information management. It has 90 scored and 25 pretest questions in 2 hours. Employee and Labor Relations is the largest area at 20%.",
  whoFor: [
    "HR generalists and specialists in the United States",
    "HR professionals moving from administrative to professional-level roles",
    "Managers who handle HR responsibilities and want a recognised credential",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "HRCI lists seven functional areas: Employee and Labor Relations (20%), Employee Engagement (17%), Total Rewards (15%), Business Management (14%), Workforce Planning and Talent Acquisition (14%), Learning and Development (10%) and HR Information Management (10%).",
        "Most questions are practical scenarios. You apply U.S. employment law such as FLSA, FMLA, ADA and Title VII to workplace cases, and choose the right HR action for investigations, discipline, pay decisions, hiring and employee data.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 90 scored questions and 25 unscored pretest questions. You have 2 hours, plus 30 minutes of administration time.",
        "To be eligible you need one of: at least 1 year of professional-level HR experience and a master's degree or higher; at least 2 years and a bachelor's degree; or at least 4 years of professional-level HR experience.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Start with the biggest areas", body: "Employee and Labor Relations and Employee Engagement together are more than a third of the exam." },
        { title: "Learn the core laws", body: "FLSA exemptions and overtime, FMLA eligibility, ADA accommodation, Title VII and anti-retaliation." },
        { title: "Master total rewards", body: "Pay structures, benefits, and what is legally required versus discretionary." },
        { title: "Cover the hiring cycle", body: "Workforce planning, recruiting, selection and onboarding, and lawful interview practices." },
        { title: "Practise scenarios under time", body: "115 questions in 2 hours leaves about a minute per question." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Memorising laws without practising how they apply to a scenario.",
        "Answering from your own company's practice instead of the legally sound approach.",
        "Underestimating HR information management and data privacy.",
        "Confusing exempt status with salaried status under the FLSA.",
        "Running out of time because the 25 pretest questions are not identified.",
      ],
    },
  ],
  faq: [
    { question: "How many questions are on the PHR exam?", answer: "90 scored questions and 25 pretest questions." },
    { question: "How long is the PHR exam?", answer: "2 hours, plus 30 minutes of administration time." },
    { question: "Which area has the highest weight?", answer: "Employee and Labor Relations, at 20%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against HRCI's published functional areas. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "PHR Exam Guide 2026: Seven Areas and Study Plan",
    description: "HRCI PHR guide: seven functional areas with weights, 90 scored + 25 pretest questions in 2 hours, eligibility and a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
