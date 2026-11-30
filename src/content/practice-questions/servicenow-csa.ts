import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ServiceNow Certified System Administrator (CSA) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ServiceNow: CSA exam blueprint",
  url: "https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554",
};

export const servicenowCsaQuestions: PracticeQuestionSet = {
  slug: "servicenow-csa",
  intro:
    "12 original ServiceNow CSA practice questions across all six blueprint domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "ServiceNow CSA Practice Questions with Answers (2026)",
    description:
      "12 free, original ServiceNow CSA practice questions on navigation, forms, catalog, flows, access control, imports and update sets.",
  },
  questions: [
    {
      id: "csa-01",
      domain: "d1",
      objective: "Next Experience Unified Navigation",
      difficulty: "foundation",
      question:
        "Where can an administrator quickly find modules and applications by typing their name in the Next Experience interface?",
      options: [
        {
          id: "A",
          text: "The CMDB",
          rationale: "The CMDB stores configuration items.",
        },
        {
          id: "B",
          text: "The update set picker",
          rationale: "This selects update sets.",
        },
        { id: "C", text: "The system log", rationale: "Logs show events." },
        {
          id: "D",
          text: "The All menu with its filter",
          rationale: "Correct. The All menu lets you filter and open modules.",
        },
      ],
      answer: "D",
      explanation: "Favorites and History menus also speed up navigation.",
      reference: REF,
    },
    {
      id: "csa-02",
      domain: "d2",
      objective: "Personalizing/customizing the instance",
      difficulty: "foundation",
      question:
        "How is a new ServiceNow application or plugin typically added to an instance?",
      options: [
        {
          id: "A",
          text: "By editing the database directly",
          rationale: "Direct database editing is not supported.",
        },
        {
          id: "B",
          text: "Through the application manager or plugin installation in the instance",
          rationale:
            "Correct. Applications and plugins are installed from the instance.",
        },
        {
          id: "C",
          text: "By emailing ServiceNow support every time",
          rationale: "Most installations are self-service.",
        },
        {
          id: "D",
          text: "By importing a spreadsheet",
          rationale: "Spreadsheets import data, not applications.",
        },
      ],
      answer: "B",
      explanation: "Some plugins require activation by ServiceNow.",
      reference: REF,
    },
    {
      id: "csa-03",
      domain: "d3",
      objective: "Form Configuration",
      difficulty: "intermediate",
      question:
        "An administrator wants to add a field to a form for all users. What should be used?",
      options: [
        {
          id: "A",
          text: "Personalize the form for themselves only",
          rationale: "Personal changes affect only that user.",
        },
        {
          id: "B",
          text: "A business rule",
          rationale: "Business rules run server-side logic.",
        },
        {
          id: "C",
          text: "Form Layout or Form Builder to configure the form",
          rationale:
            "Correct. Form configuration changes the form for everyone.",
        },
        { id: "D", text: "An import set", rationale: "Import sets load data." },
      ],
      answer: "C",
      explanation: "Form views can show different layouts to different groups.",
      reference: REF,
    },
    {
      id: "csa-04",
      domain: "d3",
      objective: "Notifications",
      difficulty: "intermediate",
      question:
        "Users should receive an email when an incident assigned to them is updated. What should be configured?",
      options: [
        {
          id: "A",
          text: "A notification with conditions and recipients",
          rationale:
            "Correct. Notifications send messages when conditions are met.",
        },
        {
          id: "B",
          text: "A UI policy",
          rationale: "UI policies control form behavior.",
        },
        {
          id: "C",
          text: "An access control rule",
          rationale: "ACLs control data access.",
        },
        {
          id: "D",
          text: "A Knowledge article",
          rationale: "Articles share information.",
        },
      ],
      answer: "A",
      explanation: "Users can manage notification preferences.",
      reference: REF,
    },
    {
      id: "csa-05",
      domain: "d4",
      objective: "Service Catalog",
      difficulty: "intermediate",
      question:
        "Employees should request a new laptop through a self-service form with options and approvals. What should the administrator create?",
      options: [
        { id: "A", text: "A dashboard", rationale: "Dashboards show data." },
        {
          id: "B",
          text: "A business rule only",
          rationale: "This does not provide a request form.",
        },
        { id: "C", text: "An import set", rationale: "This loads data." },
        {
          id: "D",
          text: "A catalog item with variables and a fulfillment flow",
          rationale: "Correct. Catalog items offer requestable services.",
        },
      ],
      answer: "D",
      explanation:
        "Record producers create task records from a catalog-style form.",
      reference: REF,
    },
    {
      id: "csa-06",
      domain: "d4",
      objective: "Workflow Studio",
      difficulty: "intermediate",
      question:
        "Which tool should be used to automate a process such as approvals and task creation with a low-code designer?",
      options: [
        {
          id: "A",
          text: "Workflow Studio (Flow Designer)",
          rationale:
            "Correct. Workflow Studio provides low-code flow automation.",
        },
        {
          id: "B",
          text: "Update sets",
          rationale: "These move configuration.",
        },
        {
          id: "C",
          text: "The CMDB",
          rationale: "The CMDB stores configuration items.",
        },
        {
          id: "D",
          text: "System dictionary",
          rationale: "This defines fields.",
        },
      ],
      answer: "A",
      explanation: "Flows can be triggered by record changes or schedules.",
      reference: REF,
    },
    {
      id: "csa-07",
      domain: "d4",
      objective: "Knowledge Management",
      difficulty: "foundation",
      question:
        "Where are articles stored that help users solve common problems themselves?",
      options: [
        {
          id: "A",
          text: "In the system log",
          rationale: "Logs record events.",
        },
        {
          id: "B",
          text: "In a knowledge base",
          rationale:
            "Correct. Knowledge bases store articles for self-service.",
        },
        {
          id: "C",
          text: "In update sets",
          rationale: "These hold configuration changes.",
        },
        {
          id: "D",
          text: "In the dictionary",
          rationale: "The dictionary defines fields.",
        },
      ],
      answer: "B",
      explanation: "Articles can follow a review and publishing workflow.",
      reference: REF,
    },
    {
      id: "csa-08",
      domain: "d5",
      objective: "Application/Access Control",
      difficulty: "intermediate",
      question:
        "Only members of the HR group should be able to read records in a custom HR table. What should be configured?",
      options: [
        {
          id: "A",
          text: "A UI policy hiding the form",
          rationale: "UI policies are not security controls.",
        },
        {
          id: "B",
          text: "A client script",
          rationale: "Client-side controls can be bypassed.",
        },
        {
          id: "C",
          text: "Access control rules requiring a role assigned to the HR group",
          rationale: "Correct. ACLs enforce data access on the server.",
        },
        {
          id: "D",
          text: "A notification",
          rationale: "Notifications send messages.",
        },
      ],
      answer: "C",
      explanation: "Assign roles to groups rather than individual users.",
      reference: REF,
    },
    {
      id: "csa-09",
      domain: "d5",
      objective: "Data Schema",
      difficulty: "intermediate",
      question: "A custom table extends the Task table. What does it inherit?",
      options: [
        {
          id: "A",
          text: "Nothing",
          rationale: "Extended tables inherit from parents.",
        },
        {
          id: "B",
          text: "Only the table name",
          rationale: "Names are not inherited.",
        },
        {
          id: "C",
          text: "Only access controls of unrelated tables",
          rationale: "This is incorrect.",
        },
        {
          id: "D",
          text: "The fields of the Task table, such as number, state and assigned to",
          rationale: "Correct. Child tables inherit parent fields.",
        },
      ],
      answer: "D",
      explanation: "Schema maps show table relationships.",
      reference: REF,
    },
    {
      id: "csa-10",
      domain: "d5",
      objective: "Importing Data",
      difficulty: "intermediate",
      question:
        "An administrator imports user data from a spreadsheet and needs to map columns to fields in the target table. What is used?",
      options: [
        {
          id: "A",
          text: "A transform map on an import set",
          rationale:
            "Correct. Transform maps define how import set data maps to target fields.",
        },
        {
          id: "B",
          text: "A UI action",
          rationale: "UI actions are buttons and links.",
        },
        {
          id: "C",
          text: "A CMDB health dashboard",
          rationale: "This shows CMDB quality.",
        },
        {
          id: "D",
          text: "A notification",
          rationale: "Notifications send messages.",
        },
      ],
      answer: "A",
      explanation: "Coalesce fields prevent duplicate records.",
      reference: REF,
    },
    {
      id: "csa-11",
      domain: "d6",
      objective: "UI Policies",
      difficulty: "intermediate",
      question:
        "A field should become mandatory on a form when Priority is set to 1. What is the simplest way without scripting?",
      options: [
        {
          id: "A",
          text: "A business rule",
          rationale:
            "Business rules run on the server and do not change form behavior directly.",
        },
        {
          id: "B",
          text: "A UI policy with a condition on Priority",
          rationale:
            "Correct. UI policies change field behavior on forms without code.",
        },
        {
          id: "C",
          text: "An ACL",
          rationale: "ACLs control access, not mandatory fields.",
        },
        { id: "D", text: "A transform map", rationale: "This is for imports." },
      ],
      answer: "B",
      explanation:
        "Data policies enforce mandatory rules also for imports and integrations.",
      reference: REF,
    },
    {
      id: "csa-12",
      domain: "d6",
      objective: "System update sets",
      difficulty: "intermediate",
      question:
        "Configuration changes made in a development instance must be moved to production. What is used?",
      options: [
        {
          id: "A",
          text: "Export each table manually as CSV",
          rationale: "This does not capture configuration properly.",
        },
        {
          id: "B",
          text: "Recreate everything by hand",
          rationale: "This is error-prone.",
        },
        {
          id: "C",
          text: "Update sets captured in development, then retrieved, previewed and committed in production",
          rationale:
            "Correct. Update sets move customizations between instances.",
        },
        { id: "D", text: "A notification", rationale: "This sends messages." },
      ],
      answer: "C",
      explanation: "Data records are generally not captured in update sets.",
      reference: REF,
    },
  ],
};
