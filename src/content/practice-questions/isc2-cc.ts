import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISC2 CC sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISC2: CC certification exam outline",
  url: "https://www.isc2.org/certifications/cc/cc-certification-exam-outline",
};

export const isc2CcQuestions: PracticeQuestionSet = {
  slug: "isc2-cc",
  intro:
    "12 original ISC2 CC practice questions across the five domains of the September 2026 exam outline. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "ISC2 CC Practice Questions with Answers (2026)",
    description:
      "12 free, original Certified in Cybersecurity practice questions on security principles, governance, access control, networking and incident response.",
  },
  questions: [
    {
      id: "isc2cc-01",
      domain: "d1",
      objective: "Security Principles",
      difficulty: "foundation",
      question:
        "An attacker changes the amount of a bank transfer while it is being sent. Which security goal is violated?",
      options: [
        {
          id: "A",
          text: "Confidentiality",
          rationale:
            "Confidentiality is about unauthorized disclosure, not modification.",
        },
        {
          id: "B",
          text: "Integrity",
          rationale:
            "Correct. Unauthorized modification of data violates integrity.",
        },
        {
          id: "C",
          text: "Availability",
          rationale:
            "Availability is about access to systems and data when needed.",
        },
        {
          id: "D",
          text: "Non-repudiation",
          rationale:
            "Non-repudiation prevents denying an action, which is not the main issue here.",
        },
      ],
      answer: "B",
      explanation:
        "Hashes, digital signatures and access controls help protect integrity.",
      reference: REF,
    },
    {
      id: "isc2cc-02",
      domain: "d1",
      objective: "Security Principles",
      difficulty: "foundation",
      question:
        "Which of the following is a vulnerability rather than a threat?",
      options: [
        {
          id: "A",
          text: "A hacker group targeting the company",
          rationale: "This is a threat actor.",
        },
        {
          id: "B",
          text: "A flood in the region",
          rationale: "This is a natural threat.",
        },
        {
          id: "C",
          text: "An unpatched software flaw on a server",
          rationale:
            "Correct. A vulnerability is a weakness that a threat could exploit.",
        },
        {
          id: "D",
          text: "A phishing campaign",
          rationale: "This is a threat event.",
        },
      ],
      answer: "C",
      explanation:
        "Risk arises when a threat can exploit a vulnerability and cause impact.",
      reference: REF,
    },
    {
      id: "isc2cc-03",
      domain: "d1",
      objective: "Security Principles",
      difficulty: "intermediate",
      question:
        "A company installs security cameras to discourage theft and record incidents. Which control types does this represent?",
      options: [
        {
          id: "A",
          text: "Deterrent and detective",
          rationale:
            "Correct. Visible cameras deter, and recordings help detect and investigate incidents.",
        },
        {
          id: "B",
          text: "Corrective and compensating",
          rationale:
            "Cameras do not correct damage or replace another control.",
        },
        {
          id: "C",
          text: "Administrative only",
          rationale: "Cameras are physical controls, not policies.",
        },
        {
          id: "D",
          text: "Preventive and recovery",
          rationale:
            "Cameras do not physically prevent theft or restore systems.",
        },
      ],
      answer: "A",
      explanation:
        "Controls are often classified by type (physical, technical, administrative) and by function (preventive, detective, corrective, deterrent).",
      reference: REF,
    },
    {
      id: "isc2cc-04",
      domain: "d2",
      objective: "Security Governance",
      difficulty: "foundation",
      question:
        "Which document describes mandatory, high-level management intent, such as 'all company data must be protected according to its classification'?",
      options: [
        {
          id: "A",
          text: "A guideline",
          rationale: "Guidelines are recommendations, not mandatory.",
        },
        {
          id: "B",
          text: "A procedure",
          rationale: "Procedures describe step-by-step instructions.",
        },
        {
          id: "C",
          text: "A baseline",
          rationale: "A baseline defines a minimum configuration.",
        },
        {
          id: "D",
          text: "A policy",
          rationale:
            "Correct. Policies state management intent and are mandatory.",
        },
      ],
      answer: "D",
      explanation:
        "Standards, procedures and baselines put policies into practice.",
      reference: REF,
    },
    {
      id: "isc2cc-05",
      domain: "d2",
      objective: "Security Governance",
      difficulty: "intermediate",
      question:
        "A company must follow a law that requires protecting customer personal data. What is this an example of?",
      options: [
        {
          id: "A",
          text: "A regulatory requirement that influences security policies and controls",
          rationale:
            "Correct. Laws and regulations set requirements that the organization must meet.",
        },
        {
          id: "B",
          text: "An optional guideline",
          rationale: "Laws are not optional.",
        },
        {
          id: "C",
          text: "A technical vulnerability",
          rationale: "A law is not a weakness.",
        },
        {
          id: "D",
          text: "A threat actor",
          rationale: "A law is not an actor.",
        },
      ],
      answer: "A",
      explanation:
        "Governance translates legal, regulatory and contractual requirements into policies and controls.",
      reference: REF,
    },
    {
      id: "isc2cc-06",
      domain: "d3",
      objective: "Identity And Access Management (IAM) Concepts",
      difficulty: "foundation",
      question:
        "A user enters a password and then a code from an authenticator app. Why is this multifactor authentication?",
      options: [
        {
          id: "A",
          text: "Because two passwords are used",
          rationale: "Two passwords are the same factor.",
        },
        {
          id: "B",
          text: "Because the code changes",
          rationale: "Changing codes alone do not define MFA.",
        },
        {
          id: "C",
          text: "Because it combines something you know with something you have",
          rationale: "Correct. MFA uses factors from different categories.",
        },
        {
          id: "D",
          text: "Because the user logs in twice",
          rationale: "Logging in twice is not the definition of MFA.",
        },
      ],
      answer: "C",
      explanation:
        "Factor categories are something you know, something you have and something you are.",
      reference: REF,
    },
    {
      id: "isc2cc-07",
      domain: "d3",
      objective: "Identity And Access Management (IAM) Concepts",
      difficulty: "foundation",
      question:
        "Giving users only the access they need to perform their job is called what?",
      options: [
        {
          id: "A",
          text: "Least privilege",
          rationale:
            "Correct. Least privilege limits access to what is necessary.",
        },
        {
          id: "B",
          text: "Defense in depth",
          rationale: "Defense in depth layers multiple controls.",
        },
        {
          id: "C",
          text: "Separation of duties",
          rationale:
            "Separation of duties splits critical tasks between people.",
        },
        {
          id: "D",
          text: "Single sign-on",
          rationale: "SSO lets users sign in once to access several systems.",
        },
      ],
      answer: "A",
      explanation:
        "Least privilege reduces the damage a compromised account can cause.",
      reference: REF,
    },
    {
      id: "isc2cc-08",
      domain: "d3",
      objective: "Identity And Access Management (IAM) Concepts",
      difficulty: "intermediate",
      question:
        "Access rights are assigned to job roles such as 'HR clerk', and users receive the rights of their role. Which access control model is this?",
      options: [
        {
          id: "A",
          text: "Discretionary access control (DAC)",
          rationale: "In DAC, data owners grant access at their discretion.",
        },
        {
          id: "B",
          text: "Mandatory access control (MAC)",
          rationale: "MAC uses labels and clearances set by the system.",
        },
        {
          id: "C",
          text: "Rule-based access control",
          rationale: "Rule-based control uses rules such as time of day.",
        },
        {
          id: "D",
          text: "Role-based access control (RBAC)",
          rationale:
            "Correct. RBAC assigns permissions to roles rather than to individual users.",
        },
      ],
      answer: "D",
      explanation: "RBAC simplifies administration when people change jobs.",
      reference: REF,
    },
    {
      id: "isc2cc-09",
      domain: "d4",
      objective: "Networking and Cloud Security Concepts",
      difficulty: "foundation",
      question: "Which protocol should be used to browse websites securely?",
      options: [
        { id: "A", text: "HTTP", rationale: "HTTP sends data in clear text." },
        {
          id: "B",
          text: "HTTPS",
          rationale: "Correct. HTTPS encrypts web traffic with TLS.",
        },
        {
          id: "C",
          text: "FTP",
          rationale: "FTP transfers files and is unencrypted by default.",
        },
        {
          id: "D",
          text: "Telnet",
          rationale: "Telnet is an unencrypted remote terminal protocol.",
        },
      ],
      answer: "B",
      explanation: "HTTPS uses port 443 by default; HTTP uses port 80.",
      reference: REF,
    },
    {
      id: "isc2cc-10",
      domain: "d4",
      objective: "Networking and Cloud Security Concepts",
      difficulty: "intermediate",
      question:
        "A company runs virtual machines in an IaaS cloud. Who is responsible for patching the guest operating system?",
      options: [
        {
          id: "A",
          text: "The cloud provider only",
          rationale:
            "In IaaS the provider manages the underlying infrastructure, not the guest OS.",
        },
        {
          id: "B",
          text: "Nobody; cloud systems do not need patching",
          rationale: "All operating systems need patching.",
        },
        {
          id: "C",
          text: "The customer",
          rationale:
            "Correct. Under the shared responsibility model, the customer manages the guest OS in IaaS.",
        },
        {
          id: "D",
          text: "The internet service provider",
          rationale: "ISPs provide connectivity, not OS management.",
        },
      ],
      answer: "C",
      explanation:
        "The customer's share of responsibility decreases from IaaS to PaaS to SaaS.",
      reference: REF,
    },
    {
      id: "isc2cc-11",
      domain: "d5",
      objective: "Security Operations and Incident Response",
      difficulty: "foundation",
      question:
        "What is the main goal of the containment step in incident response?",
      options: [
        {
          id: "A",
          text: "To find out who is responsible for the attack",
          rationale: "Attribution is not the goal of containment.",
        },
        {
          id: "B",
          text: "To limit the spread and impact of the incident",
          rationale:
            "Correct. Containment stops the incident from getting worse.",
        },
        {
          id: "C",
          text: "To write the final report",
          rationale: "Reporting comes later.",
        },
        {
          id: "D",
          text: "To buy new hardware",
          rationale: "Purchasing is not part of containment.",
        },
      ],
      answer: "B",
      explanation:
        "After containment come eradication, recovery and lessons learned.",
      reference: REF,
    },
    {
      id: "isc2cc-12",
      domain: "d5",
      objective: "Security Operations and Incident Response",
      difficulty: "intermediate",
      question:
        "What is the difference between a business continuity plan (BCP) and a disaster recovery plan (DRP)?",
      options: [
        {
          id: "A",
          text: "They are the same document",
          rationale: "They have different focus areas.",
        },
        {
          id: "B",
          text: "The DRP covers the whole business, the BCP only IT",
          rationale: "This reverses the scope.",
        },
        {
          id: "C",
          text: "The BCP is only for natural disasters",
          rationale: "BCP covers many kinds of disruption.",
        },
        {
          id: "D",
          text: "The BCP keeps critical business functions running; the DRP restores IT systems and data after a disruption",
          rationale: "Correct. DRP is usually part of the broader BCP.",
        },
      ],
      answer: "D",
      explanation: "Both rely on a business impact analysis to set priorities.",
      reference: REF,
    },
  ],
};
