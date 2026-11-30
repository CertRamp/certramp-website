import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft AB-730 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: AI Business Professional",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional/",
};

export const ab730Questions: PracticeQuestionSet = {
  slug: "ab-730",
  intro:
    "12 original AB-730 practice questions, three from each skill area. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AB-730 Practice Questions with Answers (2026)",
    description:
      "12 free, original AB-730 practice questions on generative AI basics, prompting, Microsoft 365 Copilot and agents, each fully explained.",
  },
  questions: [
    {
      id: "ab730-01",
      domain: "d1",
      objective: "Understand generative AI fundamentals",
      difficulty: "foundation",
      question:
        "Why should a user check facts in a Copilot-generated summary before sending it to a customer?",
      options: [
        {
          id: "A",
          text: "Because summaries are always too short",
          rationale: "Length is not the main risk.",
        },
        {
          id: "B",
          text: "Because Copilot always copies the internet",
          rationale: "Copilot does not simply copy the internet.",
        },
        {
          id: "C",
          text: "Because generative AI can produce plausible but incorrect statements",
          rationale:
            "Correct. Outputs can contain errors, so human review matters.",
        },
        {
          id: "D",
          text: "Because Copilot cannot read documents",
          rationale: "Copilot can work with content the user can access.",
        },
      ],
      answer: "C",
      explanation: "Users remain responsible for content they send.",
      reference: REF,
    },
    {
      id: "ab730-02",
      domain: "d1",
      objective: "Understand generative AI fundamentals",
      difficulty: "foundation",
      question:
        "What does it mean that Microsoft 365 Copilot is grounded in work data?",
      options: [
        {
          id: "A",
          text: "It ignores company content",
          rationale: "Grounding is the opposite.",
        },
        {
          id: "B",
          text: "It replaces all security settings",
          rationale: "Security settings stay in force.",
        },
        {
          id: "C",
          text: "It stores all company data publicly",
          rationale: "Grounding does not publish data.",
        },
        {
          id: "D",
          text: "It uses relevant content the user can access, such as emails, files and meetings, to produce answers",
          rationale:
            "Correct. Grounding makes answers specific to the user's work.",
        },
      ],
      answer: "D",
      explanation: "Grounding respects existing permissions.",
      reference: REF,
    },
    {
      id: "ab730-03",
      domain: "d1",
      objective: "Understand generative AI fundamentals",
      difficulty: "intermediate",
      question:
        "Which practice reflects responsible use of generative AI at work?",
      options: [
        {
          id: "A",
          text: "Presenting AI-generated content as fully verified without review",
          rationale: "This misrepresents unchecked content.",
        },
        {
          id: "B",
          text: "Pasting confidential customer data into unapproved public AI tools",
          rationale: "This risks data leakage.",
        },
        {
          id: "C",
          text: "Reviewing outputs, following company policy and being transparent about AI use where required",
          rationale:
            "Correct. Responsible use combines review, policy compliance and transparency.",
        },
        {
          id: "D",
          text: "Using AI to make final decisions about people without oversight",
          rationale: "Decisions about people need human oversight.",
        },
      ],
      answer: "C",
      explanation: "Company policies define which tools and data may be used.",
      reference: REF,
    },
    {
      id: "ab730-04",
      domain: "d2",
      objective: "Manage prompts and chats by using Microsoft 365 Copilot",
      difficulty: "foundation",
      question: "Which prompt is most likely to give a useful result?",
      options: [
        {
          id: "A",
          text: "Write something about the project",
          rationale: "This lacks goal, context and format.",
        },
        { id: "B", text: "Help", rationale: "This gives no information." },
        {
          id: "C",
          text: "Make it better",
          rationale: "This lacks context about what and how.",
        },
        {
          id: "D",
          text: "Summarize the attached project status report in five bullet points for the steering committee, highlighting risks and decisions needed",
          rationale: "Correct. It includes goal, source, audience and format.",
        },
      ],
      answer: "D",
      explanation:
        "Good prompts state the goal, context, sources and expectations.",
      reference: REF,
    },
    {
      id: "ab730-05",
      domain: "d2",
      objective: "Manage prompts and chats by using Microsoft 365 Copilot",
      difficulty: "intermediate",
      question:
        "Copilot's first draft is too formal for an internal team message. What is the best next step?",
      options: [
        {
          id: "A",
          text: "Start over in a new app",
          rationale: "Refining in the same chat keeps the context.",
        },
        {
          id: "B",
          text: "Ask a follow-up in the same chat to make the tone more casual and shorter",
          rationale: "Correct. Iterative prompting refines the result.",
        },
        {
          id: "C",
          text: "Accept the draft unchanged",
          rationale: "The result does not meet the need.",
        },
        {
          id: "D",
          text: "Delete the chat history",
          rationale: "This removes useful context.",
        },
      ],
      answer: "B",
      explanation:
        "Multi-turn conversations let users refine outputs step by step.",
      reference: REF,
    },
    {
      id: "ab730-06",
      domain: "d2",
      objective: "Manage prompts and chats by using Microsoft 365 Copilot",
      difficulty: "intermediate",
      question:
        "A user often needs the same type of weekly summary. How can they work more efficiently?",
      options: [
        {
          id: "A",
          text: "Save and reuse a well-written prompt",
          rationale:
            "Correct. Reusable prompts save time and give consistent results.",
        },
        {
          id: "B",
          text: "Write a completely new prompt each time",
          rationale: "This wastes time and gives inconsistent results.",
        },
        {
          id: "C",
          text: "Avoid Copilot for repeated tasks",
          rationale: "Repeated tasks are a good fit for Copilot.",
        },
        {
          id: "D",
          text: "Ask colleagues to write the summary by hand",
          rationale: "This does not use Copilot efficiently.",
        },
      ],
      answer: "A",
      explanation: "Shared prompts can also help a whole team.",
      reference: REF,
    },
    {
      id: "ab730-07",
      domain: "d3",
      objective:
        "Manage business content and collaboration by using Microsoft 365 Copilot",
      difficulty: "foundation",
      question:
        "A user missed a long Teams meeting. How can Copilot help most directly?",
      options: [
        {
          id: "A",
          text: "By deleting the recording",
          rationale: "Deleting removes the information.",
        },
        {
          id: "B",
          text: "By booking a new meeting automatically",
          rationale: "This is not what the user needs.",
        },
        {
          id: "C",
          text: "By summarizing the meeting, including key points, decisions and action items",
          rationale:
            "Correct. Copilot can summarize meetings where transcripts are available.",
        },
        {
          id: "D",
          text: "By changing the meeting organizer",
          rationale: "This does not help catch up.",
        },
      ],
      answer: "C",
      explanation: "Meeting recaps depend on settings such as transcription.",
      reference: REF,
    },
    {
      id: "ab730-08",
      domain: "d3",
      objective:
        "Manage business content and collaboration by using Microsoft 365 Copilot",
      difficulty: "intermediate",
      question:
        "A user wants to create a first presentation draft from an existing Word report. What fits best?",
      options: [
        {
          id: "A",
          text: "Retype the report manually into slides",
          rationale: "This is slow.",
        },
        {
          id: "B",
          text: "Email the report to everyone",
          rationale: "This does not create a presentation.",
        },
        {
          id: "C",
          text: "Print the report",
          rationale: "Printing does not help create slides.",
        },
        {
          id: "D",
          text: "Ask Copilot in PowerPoint to create a draft based on the Word document, then review and adjust it",
          rationale: "Correct. Copilot can create drafts from existing files.",
        },
      ],
      answer: "D",
      explanation: "Always review and adapt AI-generated drafts.",
      reference: REF,
    },
    {
      id: "ab730-09",
      domain: "d3",
      objective:
        "Manage business content and collaboration by using Microsoft 365 Copilot",
      difficulty: "intermediate",
      question:
        "A Copilot-generated document will contain confidential financial figures. What should the user make sure of?",
      options: [
        {
          id: "A",
          text: "That the document is protected with the correct sensitivity label and shared only with authorized people",
          rationale:
            "Correct. Labels and sharing settings protect confidential content.",
        },
        {
          id: "B",
          text: "That it is shared with everyone in the company",
          rationale: "This risks exposure.",
        },
        {
          id: "C",
          text: "That the figures are removed from all systems",
          rationale: "This is not necessary.",
        },
        {
          id: "D",
          text: "That Copilot is disabled permanently",
          rationale: "This is unnecessary.",
        },
      ],
      answer: "A",
      explanation:
        "Content created with Copilot can inherit labels from source files.",
      reference: REF,
    },
    {
      id: "ab730-10",
      domain: "d4",
      objective: "Drive business outcomes by using agents",
      difficulty: "intermediate",
      question:
        "When is an agent a better choice than a simple chat with Copilot?",
      options: [
        {
          id: "A",
          text: "When the user wants a one-time, simple answer",
          rationale: "A chat is usually enough for that.",
        },
        {
          id: "B",
          text: "When a repeatable task or process should be handled with specific knowledge and actions",
          rationale:
            "Correct. Agents are suited to specialized, repeatable tasks.",
        },
        {
          id: "C",
          text: "When the user wants to avoid all automation",
          rationale: "Agents are about automation.",
        },
        {
          id: "D",
          text: "Never; agents and chats are identical",
          rationale:
            "Agents can have specific knowledge, instructions and actions.",
        },
      ],
      answer: "B",
      explanation:
        "Examples include answering policy questions or supporting a recurring workflow.",
      reference: REF,
    },
    {
      id: "ab730-11",
      domain: "d4",
      objective: "Drive business outcomes by using agents",
      difficulty: "foundation",
      question:
        "A team uses an agent to answer HR policy questions. What is important for reliable answers?",
      options: [
        {
          id: "A",
          text: "The agent uses current, approved HR documents as its knowledge source",
          rationale: "Correct. Answers are only as good as the sources.",
        },
        {
          id: "B",
          text: "The agent uses random internet pages",
          rationale: "Unverified sources reduce reliability.",
        },
        {
          id: "C",
          text: "The agent never gets updated",
          rationale: "Outdated knowledge leads to wrong answers.",
        },
        {
          id: "D",
          text: "Everyone may change the agent's instructions anytime",
          rationale: "Uncontrolled changes reduce reliability.",
        },
      ],
      answer: "A",
      explanation: "Owners should keep agent knowledge sources up to date.",
      reference: REF,
    },
    {
      id: "ab730-12",
      domain: "d4",
      objective: "Drive business outcomes by using agents",
      difficulty: "intermediate",
      question:
        "How can a team show that an agent actually improves business outcomes?",
      options: [
        {
          id: "A",
          text: "By assuming it works",
          rationale: "Assumptions are not evidence.",
        },
        {
          id: "B",
          text: "By measuring results such as time saved, response times or quality before and after introducing it",
          rationale: "Correct. Measurable outcomes show the agent's value.",
        },
        {
          id: "C",
          text: "By counting the number of agents created",
          rationale: "Quantity does not show value.",
        },
        {
          id: "D",
          text: "By making the agent's answers longer",
          rationale: "Length does not equal value.",
        },
      ],
      answer: "B",
      explanation: "User feedback adds a qualitative view.",
      reference: REF,
    },
  ],
};
