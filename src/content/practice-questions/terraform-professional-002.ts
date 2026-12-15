import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Terraform Professional 002 sample questions: ORIGINAL questions written by CertRamp against the
 * published objectives. Not real exam content.
 */
const REF = {
  label: "HashiCorp: Terraform Infrastructure Engineer Professional (002)",
  url: "https://developer.hashicorp.com/certifications/terraform-infrastructure-engineer-professional",
};

export const terraformPro002Questions: PracticeQuestionSet = {
  slug: "terraform-professional-002",
  intro:
    "12 original Terraform Infrastructure Engineer Professional (002) practice questions across the seven objective areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Terraform Professional 002 Practice Questions (2026)",
    description: "12 free, original Terraform Professional 002 practice questions on for_each, state, import, drift, CI/CD, secrets, modules and HCP Terraform.",
  },
  questions: [
    {
      id: "tfp-01", domain: "d1", objective: "Trace dynamic resources created with for_each", difficulty: "intermediate",
      question: "A resource uses for_each = toset([\"dev\", \"prod\"]). How do you refer to the prod instance elsewhere?",
      options: [
        { id: "A", text: "aws_s3_bucket.this[\"prod\"]", rationale: "Correct. for_each instances are keyed by the set value." },
        { id: "B", text: "aws_s3_bucket.this[1]", rationale: "Numeric indexes are for count." },
        { id: "C", text: "aws_s3_bucket.this.prod", rationale: "Not valid syntax for instances." },
        { id: "D", text: "aws_s3_bucket.prod", rationale: "That would be a different resource name." },
      ],
      answer: "A", explanation: "Stable string keys are why for_each is preferred over count for named instances.", reference: REF,
    },
    {
      id: "tfp-02", domain: "d1", objective: "Predict the value of an expression", difficulty: "intermediate",
      question: "What does merge({a = 1, b = 2}, {b = 3}) return?",
      options: [
        { id: "A", text: "{a = 1, b = 3}", rationale: "Correct. Later arguments win for duplicate keys." },
        { id: "B", text: "{a = 1, b = 2}", rationale: "The first map does not win." },
        { id: "C", text: "An error because b is duplicated", rationale: "merge allows duplicates." },
        { id: "D", text: "{b = 3}", rationale: "Keys from all maps are kept." },
      ],
      answer: "A", explanation: "Know common functions well enough to predict results without running them.", reference: REF,
    },
    {
      id: "tfp-03", domain: "d1", objective: "Predictable and secure configuration", difficulty: "advanced",
      question: "A variable must only accept the values small, medium or large. What is the cleanest way to enforce this?",
      options: [
        { id: "A", text: "A validation block in the variable with a condition and error_message", rationale: "Correct. Invalid input fails early with a clear message." },
        { id: "B", text: "A comment in the README", rationale: "Not enforced." },
        { id: "C", text: "A null_resource that checks the value", rationale: "Indirect and fragile." },
        { id: "D", text: "Setting sensitive = true", rationale: "Only hides the value in output." },
      ],
      answer: "A", explanation: "Validation, preconditions and postconditions make configurations predictable.", reference: REF,
    },
    {
      id: "tfp-04", domain: "d2", objective: "Manage state and remediate drift", difficulty: "intermediate",
      question: "Someone changed a tag in the cloud console. How do you see the drift without proposing any changes?",
      options: [
        { id: "A", text: "Run terraform plan -refresh-only", rationale: "Correct. It shows differences between state and real infrastructure only." },
        { id: "B", text: "Run terraform destroy", rationale: "Destructive." },
        { id: "C", text: "Delete the state file", rationale: "Loses tracking." },
        { id: "D", text: "Run terraform fmt", rationale: "Formats code only." },
      ],
      answer: "A", explanation: "Then decide: update code to match, or apply to restore the declared value.", reference: REF,
    },
    {
      id: "tfp-05", domain: "d2", objective: "Refactor without destroying resources", difficulty: "advanced",
      question: "You rename a resource from aws_instance.web to aws_instance.app. How do you avoid Terraform destroying and recreating it?",
      options: [
        { id: "A", text: "Add a moved block from aws_instance.web to aws_instance.app", rationale: "Correct. moved updates the state address in the plan." },
        { id: "B", text: "Just rename and apply", rationale: "Plans destroy and create." },
        { id: "C", text: "Use lifecycle ignore_changes", rationale: "Does not change addresses." },
        { id: "D", text: "Use -target on apply", rationale: "Does not move state." },
      ],
      answer: "A", explanation: "moved blocks make refactoring reviewable in code.", reference: REF,
    },
    {
      id: "tfp-06", domain: "d3", objective: "Import existing infrastructure", difficulty: "intermediate",
      question: "A database was created by hand and should now be managed by Terraform in a reviewable way. What fits best?",
      options: [
        { id: "A", text: "An import block with the resource ID, then plan and apply", rationale: "Correct. Config-driven import shows up in plan." },
        { id: "B", text: "Recreate the database with Terraform", rationale: "Risks data loss." },
        { id: "C", text: "Copy its JSON into the state file by hand", rationale: "Unsafe." },
        { id: "D", text: "Use a data source and treat it as managed", rationale: "Data sources only read." },
      ],
      answer: "A", explanation: "terraform plan -generate-config-out can help draft the configuration.", reference: REF,
    },
    {
      id: "tfp-07", domain: "d3", objective: "Manage provider and module versions", difficulty: "foundation",
      question: "Which file records the exact provider versions selected so every run uses the same ones?",
      options: [
        { id: "A", text: ".terraform.lock.hcl", rationale: "Correct. The dependency lock file pins provider selections." },
        { id: "B", text: "terraform.tfstate", rationale: "Tracks resources." },
        { id: "C", text: "variables.tf", rationale: "Declares inputs." },
        { id: "D", text: "terraform.tfvars", rationale: "Sets variable values." },
      ],
      answer: "A", explanation: "Commit the lock file; update it deliberately with terraform init -upgrade.", reference: REF,
    },
    {
      id: "tfp-08", domain: "d4", objective: "Manage CI/CD pipeline functionality", difficulty: "intermediate",
      question: "In a pipeline, how do you make sure apply executes exactly what reviewers approved?",
      options: [
        { id: "A", text: "Save the plan with -out and apply that saved plan file", rationale: "Correct. The saved plan is applied as reviewed." },
        { id: "B", text: "Run apply -auto-approve without a plan", rationale: "May apply different changes." },
        { id: "C", text: "Run plan twice", rationale: "Still not bound to apply." },
        { id: "D", text: "Disable state locking", rationale: "Increases risk." },
      ],
      answer: "A", explanation: "A saved plan becomes stale if state changes, which Terraform detects.", reference: REF,
    },
    {
      id: "tfp-09", domain: "d5", objective: "Secure CI/CD pipeline identities", difficulty: "advanced",
      question: "Pipelines use long-lived cloud access keys stored as variables. What is the better pattern?",
      options: [
        { id: "A", text: "Dynamic provider credentials via workload identity (OIDC) with short-lived tokens", rationale: "Correct. No static keys to leak or rotate." },
        { id: "B", text: "Put the keys in the Terraform code", rationale: "Exposes secrets." },
        { id: "C", text: "Share one admin key across all teams", rationale: "Excessive privilege." },
        { id: "D", text: "Store keys in state outputs", rationale: "State may be read widely." },
      ],
      answer: "A", explanation: "Scope each identity to its workspace or project.", reference: REF,
    },
    {
      id: "tfp-10", domain: "d5", objective: "Establish policy rules", difficulty: "intermediate",
      question: "Every run must be blocked if it creates a storage bucket without encryption. What enforces this centrally?",
      options: [
        { id: "A", text: "A policy-as-code check (Sentinel or OPA) evaluated against the plan", rationale: "Correct. Policies stop non-compliant runs." },
        { id: "B", text: "A wiki page", rationale: "Not enforced." },
        { id: "C", text: "terraform validate", rationale: "Checks syntax and types, not organisational rules." },
        { id: "D", text: "terraform fmt -check", rationale: "Checks formatting only." },
      ],
      answer: "A", explanation: "Combine organisation-wide and team-specific policy sets.", reference: REF,
    },
    {
      id: "tfp-11", domain: "d6", objective: "Validate modules with tests", difficulty: "advanced",
      question: "How do you test that a module produces the expected outputs for given inputs, using Terraform's built-in tooling?",
      options: [
        { id: "A", text: "Write .tftest.hcl files with run blocks and assertions, then run terraform test", rationale: "Correct. That is Terraform's native test framework." },
        { id: "B", text: "Run terraform console manually", rationale: "Not automated." },
        { id: "C", text: "Use terraform graph", rationale: "Shows dependencies only." },
        { id: "D", text: "Use terraform show", rationale: "Shows state or plan." },
      ],
      answer: "A", explanation: "Tests can use plan-only runs or mocks to stay fast.", reference: REF,
    },
    {
      id: "tfp-12", domain: "d7", objective: "Operate HCP Terraform", difficulty: "intermediate",
      question: "In HCP Terraform, how do you give several workspaces the same cloud credentials without copying them into each one?",
      options: [
        { id: "A", text: "A variable set applied to those workspaces or their project", rationale: "Correct. Variable sets share values across workspaces." },
        { id: "B", text: "Paste them into every workspace", rationale: "Hard to maintain." },
        { id: "C", text: "Hard-code them in a module", rationale: "Exposes secrets." },
        { id: "D", text: "Use local state", rationale: "Not related." },
      ],
      answer: "A", explanation: "Prefer dynamic credentials where the provider supports them.", reference: REF,
    },
  ],
};
