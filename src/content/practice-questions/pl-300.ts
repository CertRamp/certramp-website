import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free PL-300 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: PL-300 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300" };

export const pl300Questions: PracticeQuestionSet = {
  slug: "pl-300",
  intro:
    "12 original PL-300 (Power BI Data Analyst) practice questions across the four skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "PL-300 Practice Questions (2026): Power BI Data Analyst",
    description: "12 free, original PL-300 practice questions on Power Query, star schemas, DAX, report design, row-level security and workspaces.",
  },
  questions: [
    {
      id: "pl300-01", domain: "d1", objective: "Choose a storage mode", difficulty: "intermediate",
      question: "A report must always show the latest rows from a very large SQL database, and data must not be copied into Power BI. Which storage mode fits?",
      options: [
        { id: "A", text: "DirectQuery", rationale: "Correct. Queries go to the source at report time." },
        { id: "B", text: "Import", rationale: "Copies data and needs refresh." },
        { id: "C", text: "A static Excel export", rationale: "Not live." },
        { id: "D", text: "A calculated table", rationale: "Still stored in the model." },
      ],
      answer: "A", explanation: "Import is faster for queries; DirectQuery trades speed for freshness.", reference: REF,
    },
    {
      id: "pl300-02", domain: "d1", objective: "Transform and load the data", difficulty: "intermediate",
      question: "A sales table has one column per month (Jan, Feb, Mar …). How do you turn it into a Month column and a Sales column?",
      options: [
        { id: "A", text: "Unpivot the month columns in Power Query", rationale: "Correct. Unpivot turns columns into attribute-value rows." },
        { id: "B", text: "Pivot the month columns", rationale: "Pivot does the opposite." },
        { id: "C", text: "Merge the table with itself", rationale: "Joins, not reshaping." },
        { id: "D", text: "Add a DAX measure per month", rationale: "Does not reshape the data." },
      ],
      answer: "A", explanation: "Long, narrow tables model better than wide ones.", reference: REF,
    },
    {
      id: "pl300-03", domain: "d1", objective: "Profile and clean the data", difficulty: "foundation",
      question: "Where in Power Query can you quickly see the share of empty and error values in each column?",
      options: [
        { id: "A", text: "Column quality in the data profiling options", rationale: "Correct. It shows valid, error and empty percentages." },
        { id: "B", text: "The Performance Analyzer", rationale: "Measures visual performance." },
        { id: "C", text: "The Selection pane", rationale: "Controls visual visibility." },
        { id: "D", text: "Sync slicers", rationale: "Report feature." },
      ],
      answer: "A", explanation: "Profiling by default covers the first 1,000 rows unless you change it.", reference: REF,
    },
    {
      id: "pl300-04", domain: "d2", objective: "Design a data model", difficulty: "intermediate",
      question: "A Sales fact table has OrderDate and ShipDate, both related to one Date table. How do you make a measure use ShipDate?",
      options: [
        { id: "A", text: "Keep the ShipDate relationship inactive and use USERELATIONSHIP inside CALCULATE", rationale: "Correct. It activates the relationship for that measure." },
        { id: "B", text: "Make both relationships active", rationale: "Only one active path is allowed." },
        { id: "C", text: "Delete the Date table", rationale: "Breaks time intelligence." },
        { id: "D", text: "Set cross-filter direction to both", rationale: "Does not choose the relationship." },
      ],
      answer: "A", explanation: "Alternatively, duplicate the date table as a role-playing dimension.", reference: REF,
    },
    {
      id: "pl300-05", domain: "d2", objective: "Design a data model", difficulty: "foundation",
      question: "In a star schema, which table typically holds numeric events such as sales amounts?",
      options: [
        { id: "A", text: "The fact table", rationale: "Correct. Facts hold measurable events." },
        { id: "B", text: "A dimension table", rationale: "Dimensions describe entities." },
        { id: "C", text: "The date table only", rationale: "A dimension." },
        { id: "D", text: "A bridge table", rationale: "Resolves many-to-many relationships." },
      ],
      answer: "A", explanation: "Dimensions filter facts through one-to-many relationships.", reference: REF,
    },
    {
      id: "pl300-06", domain: "d2", objective: "Create model calculations by using DAX", difficulty: "intermediate",
      question: "Which measure returns sales for the same period last year?",
      options: [
        { id: "A", text: "CALCULATE([Sales], SAMEPERIODLASTYEAR('Date'[Date]))", rationale: "Correct. Shifts the date filter back one year." },
        { id: "B", text: "SUM(Sales[Amount]) - 365", rationale: "Subtracts a number." },
        { id: "C", text: "[Sales] * 0.9", rationale: "Not time intelligence." },
        { id: "D", text: "COUNTROWS('Date')", rationale: "Counts dates." },
      ],
      answer: "A", explanation: "Time intelligence needs a marked date table with continuous dates.", reference: REF,
    },
    {
      id: "pl300-07", domain: "d2", objective: "Create model calculations by using DAX", difficulty: "advanced",
      question: "Inventory balance should show the last value in the period, not the sum of daily balances. What kind of measure is this?",
      options: [
        { id: "A", text: "A semi-additive measure, for example using LASTDATE or LASTNONBLANK", rationale: "Correct. Balances add across products but not over time." },
        { id: "B", text: "A simple SUM", rationale: "Overstates the balance over time." },
        { id: "C", text: "A calculated column", rationale: "Does not respond to the period filter correctly." },
        { id: "D", text: "A quick measure for running total", rationale: "Adds over time." },
      ],
      answer: "A", explanation: "Semi-additive logic is common for balances and headcounts.", reference: REF,
    },
    {
      id: "pl300-08", domain: "d2", objective: "Optimize model performance", difficulty: "intermediate",
      question: "A report page is slow. Which tool shows how long each visual and its DAX query take?",
      options: [
        { id: "A", text: "Performance Analyzer", rationale: "Correct. It times visuals and lets you copy their queries." },
        { id: "B", text: "Sync slicers", rationale: "Not diagnostics." },
        { id: "C", text: "Bookmarks pane", rationale: "Saves view states." },
        { id: "D", text: "Themes", rationale: "Styling." },
      ],
      answer: "A", explanation: "Then test queries in DAX query view and remove unneeded columns.", reference: REF,
    },
    {
      id: "pl300-09", domain: "d3", objective: "Enhance reports for usability", difficulty: "intermediate",
      question: "Users should right-click a customer in a chart and jump to a page with that customer's details. What do you configure?",
      options: [
        { id: "A", text: "Drillthrough on the detail page with Customer as the drillthrough field", rationale: "Correct. Filters the target page to the selected item." },
        { id: "B", text: "A sensitivity label", rationale: "Classification." },
        { id: "C", text: "Automatic page refresh", rationale: "Refreshes data." },
        { id: "D", text: "A dashboard tile", rationale: "Not page-to-page navigation." },
      ],
      answer: "A", explanation: "A back button is added automatically to drillthrough pages.", reference: REF,
    },
    {
      id: "pl300-10", domain: "d3", objective: "Identify patterns and trends", difficulty: "foundation",
      question: "Which visual helps show which factors most influence a metric, such as customer churn?",
      options: [
        { id: "A", text: "Key influencers", rationale: "Correct. An AI visual that ranks drivers of a metric." },
        { id: "B", text: "Card", rationale: "Shows one value." },
        { id: "C", text: "Slicer", rationale: "Filters data." },
        { id: "D", text: "Table", rationale: "Lists values without analysis." },
      ],
      answer: "A", explanation: "Decomposition tree is another AI visual for root-cause exploration.", reference: REF,
    },
    {
      id: "pl300-11", domain: "d4", objective: "Secure and govern Power BI items", difficulty: "intermediate",
      question: "Sales managers must see only rows for their own region in the same report. What do you implement?",
      options: [
        { id: "A", text: "Row-level security roles with a DAX filter, and assign users or groups to them", rationale: "Correct. RLS filters data per user." },
        { id: "B", text: "Separate workspaces per region with copies of the report", rationale: "Hard to maintain." },
        { id: "C", text: "Hide the region column", rationale: "Does not restrict data." },
        { id: "D", text: "Make everyone workspace Admin", rationale: "Excessive rights." },
      ],
      answer: "A", explanation: "RLS applies to Viewers; Admins, Members and Contributors are not restricted by it in the workspace.", reference: REF,
    },
    {
      id: "pl300-12", domain: "d4", objective: "Create and manage workspaces and assets", difficulty: "intermediate",
      question: "An Import model uses an on-premises SQL Server and must refresh daily in the Power BI service. What is required?",
      options: [
        { id: "A", text: "An on-premises data gateway and a scheduled refresh", rationale: "Correct. The service needs the gateway to reach on-premises data." },
        { id: "B", text: "Nothing; the service connects directly", rationale: "It cannot reach private networks." },
        { id: "C", text: "A sensitivity label", rationale: "Not about connectivity." },
        { id: "D", text: "A paginated report", rationale: "Not required." },
      ],
      answer: "A", explanation: "Cloud sources usually do not need a gateway.", reference: REF,
    },
  ],
};
