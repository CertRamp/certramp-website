import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CDPSE sample questions: ORIGINAL questions written by CertRamp against the published exam content
 * outline. Not real exam content.
 */
const REF = { label: "ISACA: CDPSE exam content outline", url: "https://www.isaca.org/credentialing/cdpse/cdpse-exam-content-outline" };

export const cdpseQuestions: PracticeQuestionSet = {
  slug: "isaca-cdpse",
  intro:
    "12 original ISACA CDPSE practice questions across the four domains, weighted towards Privacy Engineering like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "CDPSE Practice Questions (2026): Free Sample Questions",
    description: "12 free, original ISACA CDPSE practice questions on privacy governance, risk, the data life cycle and privacy engineering controls.",
  },
  questions: [
    {
      id: "cdpse-01", domain: "d1", objective: "Privacy Operations: data subject rights", difficulty: "foundation",
      question: "A customer asks for a copy of all personal data the company holds about them. What should exist to answer reliably and on time?",
      options: [
        { id: "A", text: "A documented data subject request process supported by a data inventory", rationale: "Correct. You can only return what you know you hold." },
        { id: "B", text: "A firewall rule", rationale: "Not related." },
        { id: "C", text: "A marketing opt-in form", rationale: "Consent, not access." },
        { id: "D", text: "Deleting the customer's account", rationale: "Not what was requested." },
      ],
      answer: "A", explanation: "Verify identity before disclosing data.", reference: REF,
    },
    {
      id: "cdpse-02", domain: "d1", objective: "Privacy Operations: vendor management", difficulty: "intermediate",
      question: "A new cloud vendor will process customer personal data. What should happen before data is shared?",
      options: [
        { id: "A", text: "Assess the vendor's privacy and security controls and put a data processing agreement in place", rationale: "Correct. Due diligence and contractual safeguards come first." },
        { id: "B", text: "Share data and review the vendor next year", rationale: "Too late." },
        { id: "C", text: "Rely on the vendor's marketing page", rationale: "Not evidence." },
        { id: "D", text: "Encrypt the contract", rationale: "Not a privacy control for processing." },
      ],
      answer: "A", explanation: "Monitor the vendor throughout the relationship.", reference: REF,
    },
    {
      id: "cdpse-03", domain: "d2", objective: "Privacy-focused assessments", difficulty: "intermediate",
      question: "A new app will track employee location. When should a privacy impact assessment be done?",
      options: [
        { id: "A", text: "During design, before the app is built and deployed", rationale: "Correct. Risks are cheapest to fix early." },
        { id: "B", text: "After a complaint", rationale: "Reactive." },
        { id: "C", text: "Only if the regulator asks", rationale: "Ignores privacy by design." },
        { id: "D", text: "Never, because employees are not customers", rationale: "Employees' data is personal data." },
      ],
      answer: "A", explanation: "Update the assessment when processing changes.", reference: REF,
    },
    {
      id: "cdpse-04", domain: "d2", objective: "Program monitoring and metrics", difficulty: "intermediate",
      question: "Which metric best shows whether the data subject request process is working?",
      options: [
        { id: "A", text: "Percentage of requests completed within the required time", rationale: "Correct. It measures the outcome that matters." },
        { id: "B", text: "Number of privacy policies on the website", rationale: "Not about performance." },
        { id: "C", text: "Server CPU usage", rationale: "Not related." },
        { id: "D", text: "Number of marketing emails sent", rationale: "Not related." },
      ],
      answer: "A", explanation: "Good metrics link directly to obligations and risk.", reference: REF,
    },
    {
      id: "cdpse-05", domain: "d3", objective: "Data minimization", difficulty: "foundation",
      question: "A sign-up form asks for date of birth, but the service only needs to confirm the user is an adult. What applies data minimisation?",
      options: [
        { id: "A", text: "Collect only an age confirmation instead of the full date of birth", rationale: "Correct. Collect only what the purpose needs." },
        { id: "B", text: "Collect the date of birth and encrypt it", rationale: "Protects, but still over-collects." },
        { id: "C", text: "Collect more data for future use", rationale: "Violates minimisation." },
        { id: "D", text: "Store it in a separate database", rationale: "Still over-collects." },
      ],
      answer: "A", explanation: "Minimisation reduces risk before any control is needed.", reference: REF,
    },
    {
      id: "cdpse-06", domain: "d3", objective: "Storage and retention", difficulty: "intermediate",
      question: "Customer records are kept forever 'just in case'. What should be put in place?",
      options: [
        { id: "A", text: "A retention schedule based on purpose and legal requirements, with automated deletion", rationale: "Correct. Data is kept only as long as needed." },
        { id: "B", text: "More storage capacity", rationale: "Keeps the risk." },
        { id: "C", text: "A longer backup cycle", rationale: "Extends retention further." },
        { id: "D", text: "Nothing; storage is cheap", rationale: "Ignores privacy risk." },
      ],
      answer: "A", explanation: "Retention must also cover backups and archives.", reference: REF,
    },
    {
      id: "cdpse-07", domain: "d3", objective: "Data inventory and classification", difficulty: "intermediate",
      question: "What should a privacy engineer create first to understand where personal data flows in a new system?",
      options: [
        { id: "A", text: "A data inventory and data flow map", rationale: "Correct. You cannot protect data you have not found." },
        { id: "B", text: "A logo", rationale: "Not related." },
        { id: "C", text: "A penetration test report", rationale: "Useful later, not a map of data." },
        { id: "D", text: "A list of all employees", rationale: "Not a data flow." },
      ],
      answer: "A", explanation: "Classification then drives the required controls.", reference: REF,
    },
    {
      id: "cdpse-08", domain: "d4", objective: "Anonymization and pseudonymization", difficulty: "intermediate",
      question: "Names in a dataset are replaced by tokens, and a separate key table can map tokens back to names. What is this?",
      options: [
        { id: "A", text: "Pseudonymisation", rationale: "Correct. Re-identification is possible with the additional information." },
        { id: "B", text: "Anonymisation", rationale: "Anonymised data cannot be linked back to individuals." },
        { id: "C", text: "Encryption in transit", rationale: "Protects data moving over networks." },
        { id: "D", text: "Data destruction", rationale: "Data still exists." },
      ],
      answer: "A", explanation: "Pseudonymised data is still personal data; protect the key table separately.", reference: REF,
    },
    {
      id: "cdpse-09", domain: "d4", objective: "Encryption and hashing", difficulty: "advanced",
      question: "Email addresses are hashed with plain SHA-256 to 'anonymise' them for analytics. What is the main weakness?",
      options: [
        { id: "A", text: "Known email addresses can be hashed and matched, so individuals can be re-identified", rationale: "Correct. Unsalted hashes of guessable values are reversible by lookup." },
        { id: "B", text: "SHA-256 is too slow for analytics", rationale: "Not the privacy issue." },
        { id: "C", text: "Hashes cannot be stored in databases", rationale: "Not true." },
        { id: "D", text: "Hashing encrypts data with a key", rationale: "Hashing is keyless and one-way." },
      ],
      answer: "A", explanation: "Use keyed hashing or tokenisation and treat the result as pseudonymous.", reference: REF,
    },
    {
      id: "cdpse-10", domain: "d4", objective: "Consent tagging and tracking technologies", difficulty: "intermediate",
      question: "A website loads analytics trackers before the visitor responds to the consent banner. What is the right engineering fix?",
      options: [
        { id: "A", text: "Block non-essential trackers until consent is recorded, and honour the stored choice", rationale: "Correct. Technical behaviour must match the consent." },
        { id: "B", text: "Make the banner larger", rationale: "Does not stop tracking." },
        { id: "C", text: "Update the privacy notice only", rationale: "Notice is not consent." },
        { id: "D", text: "Load trackers faster", rationale: "Makes it worse." },
      ],
      answer: "A", explanation: "Tag data with consent status so downstream systems respect it.", reference: REF,
    },
    {
      id: "cdpse-11", domain: "d4", objective: "Identity and access management", difficulty: "foundation",
      question: "Support staff can view full customer records, but they only need name and order status. What control applies?",
      options: [
        { id: "A", text: "Role-based access with least privilege and field-level masking", rationale: "Correct. Limit access to what the role needs." },
        { id: "B", text: "Give all staff admin rights", rationale: "Excessive access." },
        { id: "C", text: "Turn off logging", rationale: "Removes accountability." },
        { id: "D", text: "Share one support account", rationale: "No accountability." },
      ],
      answer: "A", explanation: "Log and review access to sensitive data.", reference: REF,
    },
    {
      id: "cdpse-12", domain: "d4", objective: "AI/ML considerations", difficulty: "advanced",
      question: "A team wants to train a machine learning model on customer support chats. What is the most important privacy step before training?",
      options: [
        { id: "A", text: "Confirm the purpose is compatible and remove or pseudonymise personal data not needed for training", rationale: "Correct. Purpose limitation and minimisation apply to training data." },
        { id: "B", text: "Use as much raw data as possible for accuracy", rationale: "Ignores minimisation." },
        { id: "C", text: "Train first and assess later", rationale: "Reverses privacy by design." },
        { id: "D", text: "Publish the training data for transparency", rationale: "Exposes personal data." },
      ],
      answer: "A", explanation: "Models can memorise personal data; plan for that risk.", reference: REF,
    },
  ],
};
