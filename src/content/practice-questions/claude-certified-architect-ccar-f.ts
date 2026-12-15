import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CCAR-F sample questions: ORIGINAL questions written by CertRamp against Anthropic's published exam
 * guide domains. Not taken from the paid practice exams and not presented as real exam questions.
 */
const REF = { label: "Anthropic: Claude Certified Architect – Foundations", url: "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification" };

export const ccarFQuestions: PracticeQuestionSet = {
  slug: "claude-certified-architect-ccar-f",
  intro:
    "12 original Claude Certified Architect: Foundations (CCAR-F) practice questions across the five exam domains, weighted like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "CCAR-F Practice Questions (2026): Claude Architect Foundations",
    description: "12 free, original CCAR-F practice questions on agent architecture, tool design and MCP, Claude Code, structured output and context.",
  },
  questions: [
    {
      id: "ccarf-01", domain: "d1", objective: "Choosing between workflows and agents", difficulty: "foundation",
      question: "A task always runs the same three steps in the same order. Which design is usually best?",
      options: [
        { id: "A", text: "A fixed workflow that calls Claude for each step", rationale: "Correct. Predictable steps do not need an autonomous agent." },
        { id: "B", text: "Three autonomous agents negotiating with each other", rationale: "Adds cost and failure points." },
        { id: "C", text: "One agent with every tool the company has", rationale: "Too much freedom for a fixed task." },
        { id: "D", text: "Fine-tuning a model first", rationale: "Not the first step." },
      ],
      answer: "A", explanation: "Use agents when the path cannot be decided in advance.", reference: REF,
    },
    {
      id: "ccarf-02", domain: "d1", objective: "Orchestrating subagents", difficulty: "intermediate",
      question: "A research task needs ten independent sources summarised. How can an orchestrator agent reduce time and context use?",
      options: [
        { id: "A", text: "Delegate each source to a subagent and collect only their short summaries", rationale: "Correct. Parallel subagents keep the orchestrator's context small." },
        { id: "B", text: "Paste all ten sources into the orchestrator's prompt", rationale: "Fills the context and slows the task." },
        { id: "C", text: "Process the sources one by one in the same context", rationale: "Slow and grows the context." },
        { id: "D", text: "Skip half the sources", rationale: "Lowers quality." },
      ],
      answer: "A", explanation: "Subagents isolate work and return condensed results.", reference: REF,
    },
    {
      id: "ccarf-03", domain: "d1", objective: "Stopping conditions and human checkpoints", difficulty: "advanced",
      question: "An agent can issue refunds through a tool. What is the most important safeguard?",
      options: [
        { id: "A", text: "Require human approval for refunds above a threshold and cap the number of tool calls", rationale: "Correct. Checkpoints and limits contain costly mistakes." },
        { id: "B", text: "A longer system prompt asking the agent to be careful", rationale: "Instructions alone are not a control." },
        { id: "C", text: "A higher temperature", rationale: "Increases variability." },
        { id: "D", text: "No logging, to save cost", rationale: "Removes the audit trail." },
      ],
      answer: "A", explanation: "Put irreversible actions behind approvals and limits.", reference: REF,
    },
    {
      id: "ccarf-04", domain: "d2", objective: "Writing effective tool descriptions", difficulty: "intermediate",
      question: "Claude often calls search_orders when it should call search_customers. What should you improve first?",
      options: [
        { id: "A", text: "The tool names, descriptions and input schemas, stating clearly when to use each tool", rationale: "Correct. The model chooses tools from their descriptions." },
        { id: "B", text: "The maximum output tokens", rationale: "Not related to tool choice." },
        { id: "C", text: "The model's temperature", rationale: "Does not clarify the tools." },
        { id: "D", text: "Remove one of the tools at random", rationale: "Loses needed functionality." },
      ],
      answer: "A", explanation: "Treat tool descriptions like documentation for a new colleague.", reference: REF,
    },
    {
      id: "ccarf-05", domain: "d2", objective: "Model Context Protocol (MCP)", difficulty: "foundation",
      question: "What does the Model Context Protocol (MCP) provide?",
      options: [
        { id: "A", text: "A standard way to connect Claude to external tools and data through MCP servers", rationale: "Correct. MCP standardises the connection between clients and tools or data sources." },
        { id: "B", text: "A new Claude model", rationale: "It is a protocol, not a model." },
        { id: "C", text: "A billing system", rationale: "Not related." },
        { id: "D", text: "A fine-tuning method", rationale: "Not related." },
      ],
      answer: "A", explanation: "One MCP server can serve many MCP-capable clients.", reference: REF,
    },
    {
      id: "ccarf-06", domain: "d3", objective: "Project configuration in Claude Code", difficulty: "foundation",
      question: "Where should a team put coding conventions so Claude Code follows them in every session in a repository?",
      options: [
        { id: "A", text: "In a CLAUDE.md file in the repository", rationale: "Correct. Claude Code loads project instructions from CLAUDE.md." },
        { id: "B", text: "In each developer's chat history", rationale: "Not shared or persistent." },
        { id: "C", text: "In a comment at the end of one random file", rationale: "Not loaded as instructions." },
        { id: "D", text: "Nowhere; Claude Code guesses conventions", rationale: "Explicit instructions are more reliable." },
      ],
      answer: "A", explanation: "Version-controlled project instructions keep behaviour consistent.", reference: REF,
    },
    {
      id: "ccarf-07", domain: "d3", objective: "Hooks and permissions", difficulty: "intermediate",
      question: "Every time Claude Code edits a file, the team wants the formatter to run automatically. What fits best?",
      options: [
        { id: "A", text: "A hook that runs the formatter after file edits", rationale: "Correct. Hooks run your commands at defined points in the workflow." },
        { id: "B", text: "Asking Claude in each prompt to format the file", rationale: "Not deterministic." },
        { id: "C", text: "Disabling file edits", rationale: "Blocks the work." },
        { id: "D", text: "A larger context window", rationale: "Not related." },
      ],
      answer: "A", explanation: "Use hooks for steps that must always happen.", reference: REF,
    },
    {
      id: "ccarf-08", domain: "d3", objective: "Subagents and custom commands", difficulty: "intermediate",
      question: "A team often asks Claude Code for the same five-step code review. How can they make this repeatable?",
      options: [
        { id: "A", text: "Define a custom slash command or a subagent with the review instructions, stored in the repository", rationale: "Correct. Shared definitions make the workflow repeatable." },
        { id: "B", text: "Retype the instructions each time", rationale: "Inconsistent." },
        { id: "C", text: "Use a different model for every review", rationale: "Adds variation." },
        { id: "D", text: "Skip code review", rationale: "Not a solution." },
      ],
      answer: "A", explanation: "Package recurring workflows so the team shares them.", reference: REF,
    },
    {
      id: "ccarf-09", domain: "d4", objective: "Structured output", difficulty: "intermediate",
      question: "A downstream system needs Claude's answer as JSON with fixed fields. What makes this most reliable?",
      options: [
        { id: "A", text: "Define the expected schema, ask for output in that schema, and validate the result in code with a retry on failure", rationale: "Correct. Schema plus validation catches the rare bad output." },
        { id: "B", text: "Ask for 'nice JSON' without a schema", rationale: "Underspecified." },
        { id: "C", text: "Parse the free text with regular expressions", rationale: "Fragile." },
        { id: "D", text: "Trust the first answer without checks", rationale: "No safety net." },
      ],
      answer: "A", explanation: "Tool definitions with an input schema are one common way to get structured output.", reference: REF,
    },
    {
      id: "ccarf-10", domain: "d4", objective: "Prompt engineering techniques", difficulty: "foundation",
      question: "Classification results vary between similar inputs. Which change usually helps most?",
      options: [
        { id: "A", text: "Add clear category definitions and a few labelled examples to the prompt", rationale: "Correct. Definitions and examples reduce ambiguity." },
        { id: "B", text: "Make the prompt shorter by removing the categories", rationale: "Increases ambiguity." },
        { id: "C", text: "Raise the temperature", rationale: "Increases variability." },
        { id: "D", text: "Ask the model to answer faster", rationale: "Not a quality lever." },
      ],
      answer: "A", explanation: "Few-shot examples and precise instructions improve consistency.", reference: REF,
    },
    {
      id: "ccarf-11", domain: "d5", objective: "Managing long contexts", difficulty: "intermediate",
      question: "A long-running agent session gets close to the context limit. What is a sound approach?",
      options: [
        { id: "A", text: "Summarise or compact earlier history and keep key facts and decisions", rationale: "Correct. Preserve what matters, drop the rest." },
        { id: "B", text: "Start over and lose all progress", rationale: "Wasteful." },
        { id: "C", text: "Keep adding text until requests fail", rationale: "Leads to errors." },
        { id: "D", text: "Remove the system prompt", rationale: "Loses core instructions." },
      ],
      answer: "A", explanation: "Context management keeps long tasks reliable.", reference: REF,
    },
    {
      id: "ccarf-12", domain: "d5", objective: "Reliability and error handling", difficulty: "advanced",
      question: "A tool call to an external API sometimes times out. How should the system handle it?",
      options: [
        { id: "A", text: "Return a clear error to Claude, retry with backoff where safe, and stop or escalate after a limit", rationale: "Correct. Clear errors let the agent recover; limits prevent loops." },
        { id: "B", text: "Return an empty success result", rationale: "Misleads the agent." },
        { id: "C", text: "Retry forever", rationale: "Can loop endlessly and run up cost." },
        { id: "D", text: "Crash the whole application", rationale: "Poor reliability." },
      ],
      answer: "A", explanation: "Design tools to fail informatively.", reference: REF,
    },
  ],
};
