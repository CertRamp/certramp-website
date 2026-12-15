import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free MO-200 sample questions: ORIGINAL questions written by CertRamp against the published skill
 * areas. Not real exam content. The real exam is hands-on; these questions check the underlying knowledge.
 */
const REF = { label: "Microsoft Learn: Exam MO-200", url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/mo-200/" };

export const mo200Questions: PracticeQuestionSet = {
  slug: "mo-200",
  intro:
    "12 original MO-200 (Excel 2019) practice questions across the five skill areas. The real exam is hands-on in Excel; these questions check the knowledge behind the tasks. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "MO-200 Practice Questions (2026): Excel Associate",
    description: "12 free, original MO-200 practice questions on worksheets, cell formatting, tables, formulas like IF and COUNTIF, absolute references and charts.",
  },
  questions: [
    {
      id: "mo200-01", domain: "d1", objective: "Manage worksheets and workbooks", difficulty: "foundation",
      question: "The header row should stay visible while you scroll down a long list. What do you use?",
      options: [
        { id: "A", text: "Freeze Panes (Freeze Top Row)", rationale: "Correct. The top row stays in view." },
        { id: "B", text: "Hide Rows", rationale: "Hides data instead." },
        { id: "C", text: "Merge & Center", rationale: "Formatting only." },
        { id: "D", text: "Wrap Text", rationale: "Formatting only." },
      ],
      answer: "A", explanation: "Print Titles repeat rows on printed pages.", reference: REF,
    },
    {
      id: "mo200-02", domain: "d1", objective: "Manage worksheets and workbooks", difficulty: "intermediate",
      question: "Rows 1 to 3 should print at the top of every page. Where do you set this?",
      options: [
        { id: "A", text: "Page Layout > Print Titles > Rows to repeat at top", rationale: "Correct." },
        { id: "B", text: "View > Freeze Panes", rationale: "Affects the screen, not printing." },
        { id: "C", text: "Home > Format Painter", rationale: "Copies formatting." },
        { id: "D", text: "Data > Sort", rationale: "Not related." },
      ],
      answer: "A", explanation: "Check the result in Print Preview.", reference: REF,
    },
    {
      id: "mo200-03", domain: "d2", objective: "Manage data cells and ranges", difficulty: "intermediate",
      question: "You copy formulas but want to paste only their results. Which option do you use?",
      options: [
        { id: "A", text: "Paste Special > Values", rationale: "Correct. Pastes results without formulas." },
        { id: "B", text: "Paste Special > Formats", rationale: "Pastes formatting only." },
        { id: "C", text: "Normal paste", rationale: "Pastes formulas." },
        { id: "D", text: "Paste Link", rationale: "Creates references." },
      ],
      answer: "A", explanation: "Transpose is another useful Paste Special option.", reference: REF,
    },
    {
      id: "mo200-04", domain: "d2", objective: "Manage data cells and ranges", difficulty: "intermediate",
      question: "Cells with sales below 1,000 should turn red automatically. What do you use?",
      options: [
        { id: "A", text: "Conditional Formatting with a 'Less Than' rule", rationale: "Correct. Formatting changes with the value." },
        { id: "B", text: "Manual fill colour", rationale: "Does not update automatically." },
        { id: "C", text: "Data Validation", rationale: "Restricts input, does not format." },
        { id: "D", text: "Cell Styles only", rationale: "Static formatting." },
      ],
      answer: "A", explanation: "Manage rules via Conditional Formatting > Manage Rules.", reference: REF,
    },
    {
      id: "mo200-05", domain: "d2", objective: "Define and reference named ranges", difficulty: "foundation",
      question: "What is a benefit of naming the range B2:B50 'Sales'?",
      options: [
        { id: "A", text: "Formulas like =SUM(Sales) are easier to read and the range is easy to find", rationale: "Correct." },
        { id: "B", text: "It encrypts the data", rationale: "No." },
        { id: "C", text: "It makes the range read-only", rationale: "No." },
        { id: "D", text: "It sorts the data", rationale: "No." },
      ],
      answer: "A", explanation: "Use the Name Box or Name Manager.", reference: REF,
    },
    {
      id: "mo200-06", domain: "d3", objective: "Create and format tables", difficulty: "foundation",
      question: "What happens when you convert a data range into an Excel table?",
      options: [
        { id: "A", text: "It gets filter buttons, banded formatting and expands automatically with new rows", rationale: "Correct." },
        { id: "B", text: "It becomes a chart", rationale: "No." },
        { id: "C", text: "All formulas are deleted", rationale: "No." },
        { id: "D", text: "It is moved to a new workbook", rationale: "No." },
      ],
      answer: "A", explanation: "Convert to Range reverses it while keeping formatting.", reference: REF,
    },
    {
      id: "mo200-07", domain: "d3", objective: "Modify tables", difficulty: "intermediate",
      question: "You want a row at the bottom of a table that shows the sum of a column. What do you enable?",
      options: [
        { id: "A", text: "Total Row in Table Design", rationale: "Correct. You can pick the function per column." },
        { id: "B", text: "Header Row", rationale: "Already shows column names." },
        { id: "C", text: "Banded Columns", rationale: "Formatting only." },
        { id: "D", text: "Freeze Panes", rationale: "Not related." },
      ],
      answer: "A", explanation: "Total rows use SUBTOTAL so they respect filters.", reference: REF,
    },
    {
      id: "mo200-08", domain: "d3", objective: "Filter and sort table data", difficulty: "intermediate",
      question: "A table must be sorted by Region, then by Sales from highest to lowest. What do you use?",
      options: [
        { id: "A", text: "Custom Sort with two levels", rationale: "Correct. Multi-level sorting." },
        { id: "B", text: "Sorting Sales only", rationale: "Loses region grouping." },
        { id: "C", text: "Filter by Region only", rationale: "Filters, not sorts." },
        { id: "D", text: "Remove Duplicates", rationale: "Not sorting." },
      ],
      answer: "A", explanation: "Order of levels matters.", reference: REF,
    },
    {
      id: "mo200-09", domain: "d4", objective: "Insert references", difficulty: "intermediate",
      question: "A formula multiplies each price by a tax rate in cell F1. When copied down, it should always use F1. How do you write the reference?",
      options: [
        { id: "A", text: "$F$1", rationale: "Correct. An absolute reference does not change when copied." },
        { id: "B", text: "F1", rationale: "Relative; it shifts when copied." },
        { id: "C", text: "F$", rationale: "Not valid." },
        { id: "D", text: "#F1", rationale: "Not valid." },
      ],
      answer: "A", explanation: "Press F4 to toggle reference types.", reference: REF,
    },
    {
      id: "mo200-10", domain: "d4", objective: "Perform conditional operations", difficulty: "intermediate",
      question: "Which formula counts the cells in A2:A100 that contain the text \"Open\"?",
      options: [
        { id: "A", text: "=COUNTIF(A2:A100,\"Open\")", rationale: "Correct." },
        { id: "B", text: "=COUNT(A2:A100)", rationale: "Counts numbers only." },
        { id: "C", text: "=SUM(A2:A100)", rationale: "Adds numbers." },
        { id: "D", text: "=IF(A2:A100,\"Open\")", rationale: "Not a count." },
      ],
      answer: "A", explanation: "SUMIF and AVERAGEIF follow the same pattern.", reference: REF,
    },
    {
      id: "mo200-11", domain: "d4", objective: "Format and modify text by using functions", difficulty: "intermediate",
      question: "First name is in A2 and last name in B2. Which formula returns \"First Last\" with a space?",
      options: [
        { id: "A", text: "=CONCAT(A2,\" \",B2)", rationale: "Correct. Joins the texts with a space." },
        { id: "B", text: "=A2+B2", rationale: "Arithmetic, returns an error for text." },
        { id: "C", text: "=LEFT(A2,B2)", rationale: "Extracts characters." },
        { id: "D", text: "=UPPER(A2)", rationale: "Changes case only." },
      ],
      answer: "A", explanation: "The & operator also joins text.", reference: REF,
    },
    {
      id: "mo200-12", domain: "d5", objective: "Create and modify charts", difficulty: "foundation",
      question: "Which chart type is best to show how monthly sales change over a year?",
      options: [
        { id: "A", text: "Line chart", rationale: "Correct. Shows trends over time." },
        { id: "B", text: "Pie chart", rationale: "Shows parts of a whole." },
        { id: "C", text: "Scatter chart without time order", rationale: "For relationships between two variables." },
        { id: "D", text: "No chart", rationale: "Misses the trend." },
      ],
      answer: "A", explanation: "Add alt text to charts for accessibility.", reference: REF,
    },
  ],
};
