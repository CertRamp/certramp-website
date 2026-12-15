import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AB-400 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: AB-400 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-400" };

export const ab400Questions: PracticeQuestionSet = {
  slug: "ab-400",
  intro:
    "12 original AB-400 (Power Platform Developer) practice questions across the four skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AB-400 Practice Questions (2026): Power Platform Developer",
    description: "12 free, original AB-400 practice questions on ALM, client scripting, PCF, plug-ins, Web API, Azure Functions, agents and custom connectors.",
  },
  questions: [
    {
      id: "ab400-01", domain: "d1", objective: "Implement ALM", difficulty: "foundation",
      question: "Which type of solution should be deployed to test and production environments?",
      options: [
        { id: "A", text: "A managed solution", rationale: "Correct. Managed solutions are locked and can be cleanly upgraded or removed." },
        { id: "B", text: "An unmanaged solution", rationale: "Meant for development." },
        { id: "C", text: "No solution; edit production directly", rationale: "Uncontrolled." },
        { id: "D", text: "A screenshot of the app", rationale: "Not deployable." },
      ],
      answer: "A", explanation: "Keep unmanaged solutions in source control from dev.", reference: REF,
    },
    {
      id: "ab400-02", domain: "d1", objective: "Design the technical architecture", difficulty: "intermediate",
      question: "A requirement can be met with a business rule, a low-code flow or custom code. What should normally be preferred?",
      options: [
        { id: "A", text: "The simplest built-in option that meets the requirement", rationale: "Correct. Custom code adds maintenance cost." },
        { id: "B", text: "Always custom code", rationale: "Over-engineering." },
        { id: "C", text: "Whatever is newest", rationale: "Not a design criterion." },
        { id: "D", text: "Two options in parallel", rationale: "Duplicated logic." },
      ],
      answer: "A", explanation: "Use code when low-code cannot meet performance or complexity needs.", reference: REF,
    },
    {
      id: "ab400-03", domain: "d2", objective: "Apply business logic with client scripting", difficulty: "intermediate",
      question: "A field on a model-driven form must become required when another field has a certain value. Where does the JavaScript run?",
      options: [
        { id: "A", text: "In an OnChange event handler for the triggering field, using the formContext", rationale: "Correct. It reacts when the user changes the value." },
        { id: "B", text: "In a Dataverse plug-in", rationale: "Server-side; does not change the form UI." },
        { id: "C", text: "In a custom connector", rationale: "Not form logic." },
        { id: "D", text: "In Azure Functions", rationale: "Not client-side." },
      ],
      answer: "A", explanation: "Also run it OnLoad so existing records behave correctly.", reference: REF,
    },
    {
      id: "ab400-04", domain: "d2", objective: "Create PCF code components", difficulty: "intermediate",
      question: "Users need a custom slider control bound to a numeric field, reusable across forms. What should you build?",
      options: [
        { id: "A", text: "A PCF code component", rationale: "Correct. Reusable custom controls bound to data." },
        { id: "B", text: "A plug-in", rationale: "Server-side logic." },
        { id: "C", text: "A business rule", rationale: "Cannot render custom UI." },
        { id: "D", text: "A cloud flow", rationale: "Automation, not UI." },
      ],
      answer: "A", explanation: "Package the component in a solution for deployment.", reference: REF,
    },
    {
      id: "ab400-05", domain: "d3", objective: "Create a Dataverse plug-in", difficulty: "advanced",
      question: "A plug-in must validate data and block the save if it is invalid. In which stage should it run?",
      options: [
        { id: "A", text: "PreValidation or PreOperation, throwing an InvalidPluginExecutionException", rationale: "Correct. It stops the operation before it is committed." },
        { id: "B", text: "PostOperation asynchronous", rationale: "Too late to block the save." },
        { id: "C", text: "In a scheduled flow the next day", rationale: "Too late." },
        { id: "D", text: "In the client only", rationale: "Can be bypassed by APIs." },
      ],
      answer: "A", explanation: "Server-side validation applies to all channels.", reference: REF,
    },
    {
      id: "ab400-06", domain: "d3", objective: "Process workloads with Azure Functions", difficulty: "intermediate",
      question: "Processing a record takes several minutes and calls external services. Where should this run?",
      options: [
        { id: "A", text: "In Azure Functions triggered asynchronously, not in a synchronous plug-in", rationale: "Correct. Plug-ins have execution time limits." },
        { id: "B", text: "In a synchronous plug-in", rationale: "Risks timeouts and blocks users." },
        { id: "C", text: "In form JavaScript", rationale: "Depends on the user's browser." },
        { id: "D", text: "In a business rule", rationale: "Not capable." },
      ],
      answer: "A", explanation: "Use Dataverse events or a queue to trigger it.", reference: REF,
    },
    {
      id: "ab400-07", domain: "d3", objective: "Perform operations by using platform APIs", difficulty: "intermediate",
      question: "An external app must create and read Dataverse records over HTTP. What should it use?",
      options: [
        { id: "A", text: "The Dataverse Web API with OAuth authentication", rationale: "Correct. A RESTful OData endpoint." },
        { id: "B", text: "Direct SQL access to the database", rationale: "Not supported for writes." },
        { id: "C", text: "Screen scraping the app", rationale: "Fragile." },
        { id: "D", text: "Email to a shared mailbox", rationale: "Not an API." },
      ],
      answer: "A", explanation: "Respect service protection API limits.", reference: REF,
    },
    {
      id: "ab400-08", domain: "d3", objective: "Configure flows and Copilot Studio workflows", difficulty: "foundation",
      question: "An approval email must be sent automatically when a record's status changes. What is the simplest fit?",
      options: [
        { id: "A", text: "A Power Automate cloud flow triggered by the Dataverse row change", rationale: "Correct. Low-code automation for this case." },
        { id: "B", text: "A PCF component", rationale: "UI control." },
        { id: "C", text: "A custom connector only", rationale: "Not a trigger by itself." },
        { id: "D", text: "Client scripting", rationale: "Runs only in the form." },
      ],
      answer: "A", explanation: "Filter the trigger to the relevant column to reduce runs.", reference: REF,
    },
    {
      id: "ab400-09", domain: "d3", objective: "Build Foundry agents that integrate with Power Platform", difficulty: "advanced",
      question: "A Foundry agent must read and update Dataverse records on behalf of users. What is essential?",
      options: [
        { id: "A", text: "Secure authentication with least-privilege access to Dataverse and defined tools for the actions", rationale: "Correct. The agent acts only through allowed operations." },
        { id: "B", text: "A system administrator account shared by all users", rationale: "Excessive privilege." },
        { id: "C", text: "Disabling auditing", rationale: "Removes accountability." },
        { id: "D", text: "Hard-coding credentials in the prompt", rationale: "Insecure." },
      ],
      answer: "A", explanation: "Log agent actions for review.", reference: REF,
    },
    {
      id: "ab400-10", domain: "d4", objective: "Publish and consume Dataverse events", difficulty: "intermediate",
      question: "An external system must be notified whenever an order is created in Dataverse. What fits best?",
      options: [
        { id: "A", text: "Register a service endpoint or webhook for the Create event", rationale: "Correct. Dataverse pushes events to the endpoint." },
        { id: "B", text: "Have the external system poll every second", rationale: "Inefficient." },
        { id: "C", text: "Email the IT team", rationale: "Manual." },
        { id: "D", text: "Create a PCF component", rationale: "UI only." },
      ],
      answer: "A", explanation: "Azure Service Bus or Event Hubs can buffer events.", reference: REF,
    },
    {
      id: "ab400-11", domain: "d4", objective: "Create custom connectors", difficulty: "intermediate",
      question: "Makers need to call a company REST API from apps and flows. What should a developer provide?",
      options: [
        { id: "A", text: "A custom connector defined from the API's OpenAPI description, with authentication configured", rationale: "Correct. Makers can then use it like any connector." },
        { id: "B", text: "A shared password in a text file", rationale: "Insecure." },
        { id: "C", text: "A business rule", rationale: "Cannot call APIs." },
        { id: "D", text: "A plug-in for each app", rationale: "Not reusable for makers." },
      ],
      answer: "A", explanation: "Include the connector in a solution for ALM.", reference: REF,
    },
    {
      id: "ab400-12", domain: "d4", objective: "Implement synchronization for Dataverse data", difficulty: "advanced",
      question: "Only records changed since the last sync should be pulled from Dataverse. What helps?",
      options: [
        { id: "A", text: "Change tracking with delta tokens", rationale: "Correct. Returns only changes since the last token." },
        { id: "B", text: "Exporting all records each time", rationale: "Inefficient." },
        { id: "C", text: "Comparing by hand", rationale: "Error-prone." },
        { id: "D", text: "Deleting and reloading the target", rationale: "Risky and slow." },
      ],
      answer: "A", explanation: "Enable change tracking on the table first.", reference: REF,
    },
  ],
};
