import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free HashiCorp Terraform Associate (004) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "HashiCorp: Terraform Associate certification",
  url: "https://developer.hashicorp.com/certifications/terraform-associate",
};

export const terraformAssociate004Questions: PracticeQuestionSet = {
  slug: "terraform-associate-004",
  intro:
    "12 original Terraform Associate (004) practice questions across all eight objective areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "Terraform Associate 004 Practice Questions with Answers (2026)",
    description:
      "12 free, original Terraform Associate 004 practice questions on the workflow, configuration, modules, state and HCP Terraform, each fully explained.",
  },
  questions: [
    {
      id: "tfa004-01",
      domain: "d1",
      objective: "Infrastructure as Code (IaC) with Terraform",
      difficulty: "foundation",
      question:
        "What is a key benefit of managing infrastructure as code with Terraform?",
      options: [
        {
          id: "A",
          text: "It only works on one cloud platform",
          rationale: "Terraform supports many platforms via providers.",
        },
        {
          id: "B",
          text: "It removes the need for any cloud provider",
          rationale: "Terraform uses providers to manage platforms.",
        },
        {
          id: "C",
          text: "It makes manual console changes impossible",
          rationale: "Terraform does not block console access.",
        },
        {
          id: "D",
          text: "Infrastructure changes become versioned, reviewable and repeatable",
          rationale:
            "Correct. Code can be stored in version control and applied consistently.",
        },
      ],
      answer: "D",
      explanation: "Declarative configuration describes the desired end state.",
      reference: REF,
    },
    {
      id: "tfa004-02",
      domain: "d1",
      objective: "Infrastructure as Code (IaC) with Terraform",
      difficulty: "intermediate",
      question:
        "Terraform configuration is described as declarative. What does that mean?",
      options: [
        {
          id: "A",
          text: "You write step-by-step commands in order",
          rationale: "That describes imperative scripting.",
        },
        {
          id: "B",
          text: "You describe the desired end state and Terraform determines the actions",
          rationale:
            "Correct. Terraform plans the changes needed to reach the declared state.",
        },
        {
          id: "C",
          text: "Terraform can only read infrastructure",
          rationale: "Terraform creates and changes infrastructure.",
        },
        {
          id: "D",
          text: "Resources must be created manually first",
          rationale: "Terraform creates resources itself.",
        },
      ],
      answer: "B",
      explanation: "Terraform builds a dependency graph to order operations.",
      reference: REF,
    },
    {
      id: "tfa004-03",
      domain: "d2",
      objective: "Terraform fundamentals",
      difficulty: "foundation",
      question: "What does terraform init do?",
      options: [
        {
          id: "A",
          text: "Applies all changes",
          rationale: "That is terraform apply.",
        },
        {
          id: "B",
          text: "Deletes all resources",
          rationale: "That is terraform destroy.",
        },
        {
          id: "C",
          text: "Initializes the working directory, downloads providers and modules, and configures the backend",
          rationale: "Correct. init prepares the directory for other commands.",
        },
        {
          id: "D",
          text: "Formats the code",
          rationale: "That is terraform fmt.",
        },
      ],
      answer: "C",
      explanation:
        "Run init again after adding providers, modules or changing the backend.",
      reference: REF,
    },
    {
      id: "tfa004-04",
      domain: "d3",
      objective: "Core Terraform workflow",
      difficulty: "foundation",
      question:
        "Which command shows the changes Terraform would make without applying them?",
      options: [
        {
          id: "A",
          text: "terraform output",
          rationale: "This shows output values.",
        },
        { id: "B", text: "terraform fmt", rationale: "This formats code." },
        {
          id: "C",
          text: "terraform validate",
          rationale: "This checks syntax and consistency only.",
        },
        {
          id: "D",
          text: "terraform plan",
          rationale: "Correct. plan creates an execution plan to review.",
        },
      ],
      answer: "D",
      explanation:
        "A saved plan file can be applied exactly with terraform apply <file>.",
      reference: REF,
    },
    {
      id: "tfa004-05",
      domain: "d3",
      objective: "Core Terraform workflow",
      difficulty: "intermediate",
      question:
        "A team wants to check that configuration files are syntactically valid and internally consistent in CI, without accessing remote state or providers' APIs. Which command fits best?",
      options: [
        {
          id: "A",
          text: "terraform validate",
          rationale:
            "Correct. validate checks configuration without contacting remote services.",
        },
        {
          id: "B",
          text: "terraform apply -auto-approve",
          rationale: "This changes infrastructure.",
        },
        {
          id: "C",
          text: "terraform destroy",
          rationale: "This removes resources.",
        },
        {
          id: "D",
          text: "terraform state rm",
          rationale: "This changes state.",
        },
      ],
      answer: "A",
      explanation: "Combine with terraform fmt -check for style checks.",
      reference: REF,
    },
    {
      id: "tfa004-06",
      domain: "d4",
      objective: "Terraform configuration",
      difficulty: "intermediate",
      question:
        "You need to create one storage bucket per entry in a map of names to settings, and keep resources stable when entries are removed. What should you use?",
      options: [
        {
          id: "A",
          text: "count with the length of the map",
          rationale:
            "Index-based count can shift resources when items are removed.",
        },
        {
          id: "B",
          text: "for_each over the map",
          rationale:
            "Correct. for_each keys resources by map key, keeping addresses stable.",
        },
        {
          id: "C",
          text: "A separate resource block for every bucket",
          rationale: "This does not scale.",
        },
        {
          id: "D",
          text: "depends_on",
          rationale: "depends_on controls ordering, not repetition.",
        },
      ],
      answer: "B",
      explanation: 'Reference instances as aws_s3_bucket.example["key"].',
      reference: REF,
    },
    {
      id: "tfa004-07",
      domain: "d4",
      objective: "Terraform configuration",
      difficulty: "intermediate",
      question:
        "A variable holds a database password. How can you prevent Terraform from showing its value in plan output?",
      options: [
        {
          id: "A",
          text: "Name the variable secret_password",
          rationale: "Names do not change behavior.",
        },
        {
          id: "B",
          text: "Use a local value",
          rationale: "Locals are shown like other values.",
        },
        {
          id: "C",
          text: "Mark the variable as sensitive = true",
          rationale: "Correct. Sensitive values are redacted in output.",
        },
        {
          id: "D",
          text: "Put it in the README",
          rationale: "This exposes it.",
        },
      ],
      answer: "C",
      explanation:
        "Sensitive values can still be stored in state, so protect the state too. Newer features like ephemeral values reduce this.",
      reference: REF,
    },
    {
      id: "tfa004-08",
      domain: "d5",
      objective: "Terraform modules",
      difficulty: "intermediate",
      question:
        "How do you pass a value from a root module into a child module?",
      options: [
        {
          id: "A",
          text: "Declare an input variable in the child module and set it in the module block",
          rationale:
            "Correct. Module blocks pass arguments to the child's variables.",
        },
        {
          id: "B",
          text: "Edit the child's state file",
          rationale: "State is not used for passing inputs.",
        },
        {
          id: "C",
          text: "Use terraform import",
          rationale: "Import brings existing resources into state.",
        },
        {
          id: "D",
          text: "Set an environment variable named after the module",
          rationale: "This is not how module inputs work.",
        },
      ],
      answer: "A",
      explanation: "Child modules return values with output blocks.",
      reference: REF,
    },
    {
      id: "tfa004-09",
      domain: "d6",
      objective: "Terraform state management",
      difficulty: "intermediate",
      question:
        "Several team members run Terraform against the same infrastructure. What prevents two applies from changing state at the same time?",
      options: [
        {
          id: "A",
          text: "Local state on each laptop",
          rationale: "Local state is not shared and has no team locking.",
        },
        {
          id: "B",
          text: "Running terraform fmt first",
          rationale: "Formatting does not lock state.",
        },
        {
          id: "C",
          text: "Using more providers",
          rationale: "Providers do not lock state.",
        },
        {
          id: "D",
          text: "A remote backend that supports state locking",
          rationale: "Correct. Locking blocks concurrent writes to state.",
        },
      ],
      answer: "D",
      explanation: "HCP Terraform and many backends support locking.",
      reference: REF,
    },
    {
      id: "tfa004-10",
      domain: "d6",
      objective: "Terraform state management",
      difficulty: "intermediate",
      question:
        "A resource was renamed in configuration, and you want Terraform to keep the existing infrastructure instead of destroying and recreating it. What is the recommended approach in current Terraform?",
      options: [
        {
          id: "A",
          text: "Delete the state file",
          rationale: "This loses track of all resources.",
        },
        {
          id: "B",
          text: "Add a moved block from the old address to the new address",
          rationale:
            "Correct. moved blocks record the refactor in configuration.",
        },
        {
          id: "C",
          text: "Run terraform destroy first",
          rationale: "This destroys the resource.",
        },
        {
          id: "D",
          text: "Change the provider version",
          rationale: "This does not rename addresses.",
        },
      ],
      answer: "B",
      explanation: "terraform state mv is the CLI alternative.",
      reference: REF,
    },
    {
      id: "tfa004-11",
      domain: "d7",
      objective: "Maintain infrastructure with Terraform",
      difficulty: "intermediate",
      question:
        "An existing cloud resource was created manually and should now be managed by Terraform. What should you use?",
      options: [
        {
          id: "A",
          text: "terraform taint",
          rationale: "Taint marks resources for replacement.",
        },
        { id: "B", text: "terraform output", rationale: "This shows outputs." },
        {
          id: "C",
          text: "An import block or terraform import, plus matching configuration",
          rationale:
            "Correct. Import brings existing resources under Terraform management.",
        },
        { id: "D", text: "terraform fmt", rationale: "This formats code." },
      ],
      answer: "C",
      explanation:
        "Plan after import to check that configuration matches the real resource.",
      reference: REF,
    },
    {
      id: "tfa004-12",
      domain: "d8",
      objective: "HCP Terraform",
      difficulty: "foundation",
      question:
        "What does HCP Terraform provide in addition to the Terraform CLI?",
      options: [
        {
          id: "A",
          text: "Remote runs, shared state, workspaces and team collaboration features",
          rationale: "Correct. HCP Terraform manages runs and state for teams.",
        },
        {
          id: "B",
          text: "A replacement for all cloud providers",
          rationale: "It uses the same providers.",
        },
        {
          id: "C",
          text: "Automatic writing of configuration without code",
          rationale: "Configuration is still written as code.",
        },
        {
          id: "D",
          text: "A local text editor",
          rationale: "It is not an editor.",
        },
      ],
      answer: "A",
      explanation: "Policies and private registries are additional features.",
      reference: REF,
    },
  ],
};
