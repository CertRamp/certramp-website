import type { ExamGuide } from "@/config/types";

/**
 * Microsoft MO-200 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn and Certiport, verified 2026-11-04).
 * Passing score and question count are not published there, so none are given.
 */
export const mo200Guide: ExamGuide = {
  slug: "mo-200",
  summary:
    "Exam MO-200: Microsoft Excel (Office 2019) leads to Microsoft Office Specialist: Excel Associate. It is a hands-on exam in Excel itself: managing worksheets and workbooks, cells and ranges, tables, formulas and functions, and charts. You have 50 minutes. Certiport lists Office 2019 as a previous version of the MOS programme, but Microsoft shows no retirement date.",
  whoFor: [
    "Students and office workers who want proof of Excel skills",
    "Job seekers adding a recognised Excel certification to their CV",
    "Organisations that use Excel 2019 and certify staff on it",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "Microsoft lists five areas: Manage data cells and ranges (20–25%); Perform operations by using formulas and functions (20–25%); Manage charts (20–25%); Manage tables and table data (15–20%); and Manage worksheets and workbooks (10–15%).",
        "Expect tasks such as formatting ranges, named ranges, converting data to tables, sorting and filtering, writing formulas with SUM, AVERAGE, IF, COUNTIF and text functions, and creating and formatting charts.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 50 minutes and uses Live-in-the-Application testing: you complete tasks in Excel rather than answering multiple-choice questions. It is scheduled through Certiport (Pearson VUE) and offered in 18 languages, including English, German, French and Spanish.",
        "There are no formal prerequisites. The certification renewal frequency is 60 months. If your organisation uses Microsoft 365 Apps, check whether the current MOS Excel exam fits you better.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Navigate fast", body: "Go To, Name Box, freeze panes, views, page setup and print settings." },
        { title: "Format cells and ranges", body: "Paste special, number formats, styles, conditional formatting and named ranges." },
        { title: "Work with tables", body: "Create and format tables, add total rows, sort and filter." },
        { title: "Write formulas", body: "Relative and absolute references, SUM, AVERAGE, MIN, MAX, COUNT, IF, and text functions." },
        { title: "Build charts", body: "Create, modify and format charts, add elements and alt text." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Practising only with multiple-choice questions; the exam is hands-on.",
        "Not knowing where commands sit in the ribbon, which costs time.",
        "Mixing up relative and absolute references.",
        "Doing more than the task asks, which can change the expected result.",
        "Practising on a different Excel version without noticing interface differences.",
      ],
    },
  ],
  faq: [
    { question: "How long is the MO-200 exam?", answer: "50 minutes." },
    { question: "Is MO-200 multiple choice?", answer: "No. It uses Live-in-the-Application testing, so you complete tasks in Excel." },
    { question: "Is MO-200 retired?", answer: "Microsoft shows no retirement date, but Certiport lists Office 2019 as a previous version of the MOS programme." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skill areas. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "MO-200 Exam Guide 2026: Excel Associate (Office 2019)",
    description: "Microsoft MO-200 guide: five skill areas with weights, 50 minutes, hands-on Live-in-the-Application testing, and a five-step Excel study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
