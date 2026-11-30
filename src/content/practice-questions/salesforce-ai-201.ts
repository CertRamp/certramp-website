import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Salesforce Agentforce Specialist (AI-201) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Trailhead Academy: Agentforce Specialist (AI-201) exam",
  url: "https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201",
};

export const salesforceAi201Questions: PracticeQuestionSet = {
  slug: "salesforce-ai-201",
  intro:
    "12 original AI-201 practice questions across the six exam areas, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "Agentforce Specialist AI-201 Practice Questions (2026)",
    description:
      "12 free, original Salesforce Agentforce Specialist practice questions on agents, topics, actions, prompts, grounding, testing and governance.",
  },
  questions: [
    {
      id: "ai201-01",
      domain: "d1",
      objective: "AI Agents",
      difficulty: "foundation",
      question:
        "An agent must handle order status requests and return requests differently, each with its own instructions and actions. How should this be organized?",
      options: [
        {
          id: "A",
          text: "Put everything into one long instruction without structure",
          rationale:
            "Unstructured instructions make it harder for the agent to choose the right behavior.",
        },
        {
          id: "B",
          text: "Create separate topics for order status and returns, each with its own instructions and actions",
          rationale:
            "Correct. Topics group related instructions and actions so the agent can route requests correctly.",
        },
        {
          id: "C",
          text: "Create a separate org for each request type",
          rationale: "Separate orgs are not needed to separate agent behavior.",
        },
        {
          id: "D",
          text: "Use a report for each request type",
          rationale: "Reports display data; they do not define agent behavior.",
        },
      ],
      answer: "B",
      explanation:
        "Clear topic descriptions help the agent decide which topic fits a user request.",
      reference: REF,
    },
    {
      id: "ai201-02",
      domain: "d1",
      objective: "AI Agents",
      difficulty: "intermediate",
      question:
        "An agent should be able to update a case's status in Salesforce when a customer confirms that the issue is solved. What does the agent need?",
      options: [
        {
          id: "A",
          text: "A dashboard",
          rationale: "Dashboards display data and cannot perform updates.",
        },
        {
          id: "B",
          text: "A longer greeting message",
          rationale: "The greeting has nothing to do with updating records.",
        },
        {
          id: "C",
          text: "An action, for example based on a flow, that updates the case and is assigned to the relevant topic",
          rationale:
            "Correct. Actions let agents perform tasks such as updating records.",
        },
        {
          id: "D",
          text: "A new user license for the customer",
          rationale: "Licensing does not give the agent the ability to act.",
        },
      ],
      answer: "C",
      explanation:
        "Actions can be based on flows, Apex or prompt templates. Their inputs and descriptions should be clear so the agent uses them correctly.",
      reference: REF,
    },
    {
      id: "ai201-03",
      domain: "d1",
      objective: "AI Agents",
      difficulty: "intermediate",
      question:
        "An agent often chooses the wrong action for a request. What should the specialist check first?",
      options: [
        {
          id: "A",
          text: "The descriptions and instructions of the topics and actions",
          rationale:
            "Correct. The agent relies on these descriptions to decide what to do.",
        },
        {
          id: "B",
          text: "The org's theme colors",
          rationale: "Colors have no effect on agent reasoning.",
        },
        {
          id: "C",
          text: "The number of users in the org",
          rationale: "User numbers do not affect action selection.",
        },
        {
          id: "D",
          text: "The email signature of the admin",
          rationale: "This is unrelated to agent behavior.",
        },
      ],
      answer: "A",
      explanation:
        "Precise, non-overlapping descriptions reduce wrong routing. Testing helps confirm the fix.",
      reference: REF,
    },
    {
      id: "ai201-04",
      domain: "d1",
      objective: "AI Agents",
      difficulty: "intermediate",
      question:
        "Before an agent goes live, the business wants it to hand over to a human when a customer is upset or the request is out of scope. How should this be handled?",
      options: [
        {
          id: "A",
          text: "Let the agent answer every request no matter what",
          rationale:
            "This ignores the business requirement and can harm customer experience.",
        },
        {
          id: "B",
          text: "Turn off the agent for upset customers manually",
          rationale: "Manual monitoring of every conversation does not scale.",
        },
        {
          id: "C",
          text: "Delete the out-of-scope topics after go-live",
          rationale: "Removing topics does not create a handover.",
        },
        {
          id: "D",
          text: "Configure instructions and an escalation path that transfers the conversation to a human agent",
          rationale:
            "Correct. Escalation keeps humans in the loop for sensitive or unsupported cases.",
        },
      ],
      answer: "D",
      explanation:
        "Clear guardrails on scope and escalation are part of a responsible agent design.",
      reference: REF,
    },
    {
      id: "ai201-05",
      domain: "d2",
      objective: "Prompt Engineering",
      difficulty: "foundation",
      question:
        "A sales team wants AI-generated follow-up emails that include details from the related opportunity record. What should the specialist create?",
      options: [
        {
          id: "A",
          text: "A prompt template grounded with merge fields from the opportunity record",
          rationale:
            "Correct. Grounding with record data makes the output specific and accurate.",
        },
        {
          id: "B",
          text: "A generic prompt without any record data",
          rationale:
            "Without grounding, the email cannot include opportunity details.",
        },
        {
          id: "C",
          text: "A validation rule",
          rationale:
            "Validation rules check data entry; they do not generate text.",
        },
        {
          id: "D",
          text: "A static email template without AI",
          rationale: "A static template cannot adapt content dynamically.",
        },
      ],
      answer: "A",
      explanation:
        "Prompt templates combine instructions with record data, related lists or retrieved knowledge.",
      reference: REF,
    },
    {
      id: "ai201-06",
      domain: "d2",
      objective: "Prompt Engineering",
      difficulty: "intermediate",
      question:
        "Generated summaries are too long and inconsistent in structure. What is the best improvement to the prompt template?",
      options: [
        {
          id: "A",
          text: "Remove all instructions",
          rationale: "Fewer instructions usually make output less predictable.",
        },
        {
          id: "B",
          text: "Add clear instructions on length, structure and tone, with an example of the desired output",
          rationale:
            "Correct. Specific instructions and examples improve consistency.",
        },
        {
          id: "C",
          text: "Add more unrelated record fields",
          rationale: "Irrelevant data adds noise.",
        },
        {
          id: "D",
          text: "Change the user's language setting",
          rationale: "Language settings do not fix structure or length.",
        },
      ],
      answer: "B",
      explanation:
        "Iterate on prompts using test records and compare responses before activating the template.",
      reference: REF,
    },
    {
      id: "ai201-07",
      domain: "d2",
      objective: "Prompt Engineering",
      difficulty: "intermediate",
      question:
        "Users should be able to refine a generated draft before it is sent to a customer. Why is this important?",
      options: [
        {
          id: "A",
          text: "It removes the need for any testing",
          rationale:
            "Human review complements testing, it does not replace it.",
        },
        {
          id: "B",
          text: "It makes the AI model faster",
          rationale: "Review does not change model speed.",
        },
        {
          id: "C",
          text: "It keeps a human in the loop to catch errors before content reaches customers",
          rationale:
            "Correct. Human review is a key trust practice for generated content.",
        },
        {
          id: "D",
          text: "It is required by every database",
          rationale: "Databases have no such requirement.",
        },
      ],
      answer: "C",
      explanation:
        "Human oversight is especially important for customer-facing communication.",
      reference: REF,
    },
    {
      id: "ai201-08",
      domain: "d3",
      objective: "Data 360 Fundamentals",
      difficulty: "intermediate",
      question:
        "An agent should answer product questions using the company's knowledge articles and manuals. What enables this?",
      options: [
        {
          id: "A",
          text: "Hard-coding all answers in the agent instructions",
          rationale:
            "Hard-coded answers are hard to maintain and quickly outdated.",
        },
        {
          id: "B",
          text: "Giving the agent access to every record in the org",
          rationale: "Broad access is unnecessary and risky.",
        },
        {
          id: "C",
          text: "Asking customers to upload the manuals themselves",
          rationale: "This is not a realistic grounding approach.",
        },
        {
          id: "D",
          text: "Grounding the agent with retrieved content from the indexed knowledge sources",
          rationale:
            "Correct. Retrieval-based grounding lets the agent answer from current company content.",
        },
      ],
      answer: "D",
      explanation:
        "Grounding quality depends on well-maintained, relevant source content.",
      reference: REF,
    },
    {
      id: "ai201-09",
      domain: "d3",
      objective: "Data 360 Fundamentals",
      difficulty: "intermediate",
      question:
        "Customer data is spread across several systems, and the agent should use a unified view of each customer. What is the purpose of unifying the data first?",
      options: [
        {
          id: "A",
          text: "To combine records from different sources into a single, consistent customer profile that can be used for grounding",
          rationale:
            "Correct. Unified profiles give the agent consistent, complete context.",
        },
        {
          id: "B",
          text: "To delete data from the source systems",
          rationale: "Unification does not require deleting source data.",
        },
        {
          id: "C",
          text: "To make reports load slower",
          rationale: "This is not a goal.",
        },
        {
          id: "D",
          text: "To avoid the need for permissions",
          rationale: "Permissions still apply to unified data.",
        },
      ],
      answer: "A",
      explanation:
        "Identity resolution and harmonized data models are the basis for reliable AI grounding.",
      reference: REF,
    },
    {
      id: "ai201-10",
      domain: "d4",
      objective: "Testing, Deployment, and Maintenance",
      difficulty: "intermediate",
      question:
        "Before deploying a new version of an agent, the team wants to check it against many realistic user requests. What should it do?",
      options: [
        {
          id: "A",
          text: "Deploy and ask customers for feedback",
          rationale: "Testing in production risks poor customer experiences.",
        },
        {
          id: "B",
          text: "Run batch tests with a set of test utterances and expected outcomes",
          rationale:
            "Correct. Batch testing shows how the agent handles many scenarios before deployment.",
        },
        {
          id: "C",
          text: "Test only one question manually",
          rationale: "A single test is not representative.",
        },
        {
          id: "D",
          text: "Skip testing for small changes",
          rationale: "Small changes can still change agent behavior.",
        },
      ],
      answer: "B",
      explanation:
        "Keep the test set and rerun it after each change to detect regressions.",
      reference: REF,
    },
    {
      id: "ai201-11",
      domain: "d5",
      objective: "Governance and Observability",
      difficulty: "intermediate",
      question:
        "Compliance requires that sensitive customer data is protected when prompts are sent to a large language model and that AI interactions can be reviewed later. Which capabilities address this?",
      options: [
        {
          id: "A",
          text: "A larger sandbox",
          rationale: "Sandbox size does not protect prompts.",
        },
        {
          id: "B",
          text: "Removing all permission sets",
          rationale: "This would break access control.",
        },
        {
          id: "C",
          text: "Trust layer controls such as data masking and audit or monitoring of AI interactions",
          rationale:
            "Correct. Masking protects sensitive data and audit data supports review.",
        },
        {
          id: "D",
          text: "Changing the org's default currency",
          rationale: "Currency settings are unrelated.",
        },
      ],
      answer: "C",
      explanation:
        "Governance for agents combines access control, data protection, monitoring and review processes.",
      reference: REF,
    },
    {
      id: "ai201-12",
      domain: "d6",
      objective: "Multi-Agent Orchestration",
      difficulty: "advanced",
      question:
        "A company has separate specialized agents for billing and technical support. Customers often ask questions that involve both. What is the benefit of orchestrating the agents?",
      options: [
        {
          id: "A",
          text: "Each agent must answer every question alone",
          rationale: "This removes the benefit of specialization.",
        },
        {
          id: "B",
          text: "Orchestration removes the need for testing",
          rationale: "Multi-agent setups need more testing, not less.",
        },
        {
          id: "C",
          text: "Orchestration lets customers talk to all agents at once without coordination",
          rationale: "Uncoordinated agents would confuse customers.",
        },
        {
          id: "D",
          text: "A coordinating layer can route each part of the request to the right specialized agent and combine the results",
          rationale:
            "Correct. Orchestration uses specialization while giving the customer one coherent experience.",
        },
      ],
      answer: "D",
      explanation:
        "Clear responsibilities for each agent and well-defined handoffs make orchestration reliable.",
      reference: REF,
    },
  ],
};
