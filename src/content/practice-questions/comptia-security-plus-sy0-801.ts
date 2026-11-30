import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CompTIA Security+ SY0-801 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "CompTIA: Security+ V8",
  url: "https://www.comptia.org/en-us/certifications/security/v8/",
};

export const comptiaSecurityPlus801Questions: PracticeQuestionSet = {
  slug: "comptia-security-plus-sy0-801",
  intro:
    "12 original Security+ SY0-801 practice questions across all five domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "Security+ SY0-801 Practice Questions with Answers (2026)",
    description:
      "12 free, original CompTIA Security+ SY0-801 practice questions on controls, threats, architecture, operations and governance, each fully explained.",
  },
  questions: [
    {
      id: "sy0801-01",
      domain: "d1",
      objective: "1.1 Explain security concepts and controls.",
      difficulty: "foundation",
      question:
        "A company installs CCTV cameras in its data center to record who enters. Which control type and category is this?",
      options: [
        {
          id: "A",
          text: "Technical, preventive",
          rationale: "Cameras do not prevent entry.",
        },
        {
          id: "B",
          text: "Physical, detective",
          rationale:
            "Correct. Cameras are physical controls that detect and record activity.",
        },
        {
          id: "C",
          text: "Managerial, corrective",
          rationale: "Managerial controls are policies and processes.",
        },
        {
          id: "D",
          text: "Operational, compensating",
          rationale: "Cameras are not a substitute for another control here.",
        },
      ],
      answer: "B",
      explanation:
        "Locks and fences would be physical preventive controls; cameras mainly detect and record.",
      reference: REF,
    },
    {
      id: "sy0801-02",
      domain: "d1",
      objective:
        "1.3 Explain the importance of using appropriate cryptographic solutions.",
      difficulty: "intermediate",
      question:
        "A developer must store user passwords so that the original passwords cannot be recovered even if the database leaks. What is the best approach?",
      options: [
        {
          id: "A",
          text: "Encrypt passwords with AES and store the key in the same database",
          rationale: "An attacker with the database would get the key too.",
        },
        {
          id: "B",
          text: "Encode passwords with Base64",
          rationale: "Encoding is reversible and provides no security.",
        },
        {
          id: "C",
          text: "Hash passwords with a salt using a slow algorithm designed for passwords",
          rationale:
            "Correct. Salted, slow hashing resists rainbow tables and brute force.",
        },
        {
          id: "D",
          text: "Store passwords in plain text in a restricted table",
          rationale: "Plain text is never acceptable.",
        },
      ],
      answer: "C",
      explanation:
        "Key stretching algorithms such as bcrypt, scrypt or Argon2 are designed for this.",
      reference: REF,
    },
    {
      id: "sy0801-03",
      domain: "d2",
      objective:
        "2.5 Given a scenario, analyze indicators of malicious activity.",
      difficulty: "intermediate",
      question:
        "Logs show hundreds of failed logins for many different usernames from one IP address, each username tried with the same few common passwords. What attack is this most likely?",
      options: [
        {
          id: "A",
          text: "Pass-the-hash",
          rationale:
            "Pass-the-hash reuses captured hashes, not guessed passwords.",
        },
        {
          id: "B",
          text: "Password spraying",
          rationale:
            "Correct. A few common passwords are tried against many accounts to avoid lockouts.",
        },
        {
          id: "C",
          text: "SQL injection",
          rationale: "SQL injection targets application input fields.",
        },
        {
          id: "D",
          text: "Birthday attack",
          rationale: "A birthday attack targets hash collisions.",
        },
      ],
      answer: "B",
      explanation:
        "Lockout policies per account are less effective against spraying; MFA and monitoring help.",
      reference: REF,
    },
    {
      id: "sy0801-04",
      domain: "d2",
      objective: "2.2 Describe common threat actors and motivations.",
      difficulty: "foundation",
      question:
        "A well-funded group with long-term goals breaches government networks and remains hidden for months to gather intelligence. Which threat actor fits best?",
      options: [
        {
          id: "A",
          text: "Unskilled attacker",
          rationale: "Unskilled attackers lack resources and persistence.",
        },
        {
          id: "B",
          text: "Hacktivist",
          rationale: "Hacktivists usually seek publicity for a cause.",
        },
        {
          id: "C",
          text: "Insider threat",
          rationale: "The scenario describes an external group.",
        },
        {
          id: "D",
          text: "Nation-state actor",
          rationale:
            "Correct. Nation-states have resources and pursue long-term espionage.",
        },
      ],
      answer: "D",
      explanation:
        "Such campaigns are often called advanced persistent threats (APTs).",
      reference: REF,
    },
    {
      id: "sy0801-05",
      domain: "d2",
      objective:
        "2.6 Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage.",
      difficulty: "intermediate",
      question:
        "Employees paste confidential source code into a public generative AI chatbot to get help with bugs. What is the main risk?",
      options: [
        {
          id: "A",
          text: "Data leakage of sensitive information to a third party",
          rationale:
            "Correct. Prompts may be stored or used outside the company's control.",
        },
        {
          id: "B",
          text: "Denial of service against the chatbot",
          rationale: "This is not the main risk to the company.",
        },
        {
          id: "C",
          text: "Physical theft of laptops",
          rationale: "This is unrelated to the scenario.",
        },
        {
          id: "D",
          text: "Expired TLS certificates",
          rationale: "This is unrelated to AI usage.",
        },
      ],
      answer: "A",
      explanation:
        "Acceptable use policies, approved tools and DLP controls reduce this risk.",
      reference: REF,
    },
    {
      id: "sy0801-06",
      domain: "d3",
      objective:
        "3.1 Compare and contrast security implications of different architecture models.",
      difficulty: "intermediate",
      question:
        "Under the shared responsibility model for IaaS, who is typically responsible for patching the guest operating system of a virtual machine?",
      options: [
        {
          id: "A",
          text: "The cloud provider",
          rationale:
            "The provider secures the underlying infrastructure, not the guest OS in IaaS.",
        },
        {
          id: "B",
          text: "The customer",
          rationale:
            "Correct. In IaaS the customer manages the OS, applications and data.",
        },
        {
          id: "C",
          text: "The internet service provider",
          rationale: "The ISP has no role in patching cloud VMs.",
        },
        {
          id: "D",
          text: "Nobody, because cloud VMs patch themselves",
          rationale:
            "Patching is not automatic unless the customer configures it.",
        },
      ],
      answer: "B",
      explanation: "In SaaS the provider takes on much more responsibility.",
      reference: REF,
    },
    {
      id: "sy0801-07",
      domain: "d3",
      objective:
        "3.4 Explain the importance of resilience and recovery in security architecture.",
      difficulty: "intermediate",
      question:
        "A business requires that after an outage, no more than 15 minutes of data may be lost. Which metric expresses this requirement?",
      options: [
        {
          id: "A",
          text: "Recovery time objective (RTO)",
          rationale: "RTO is the maximum acceptable downtime.",
        },
        {
          id: "B",
          text: "Mean time between failures (MTBF)",
          rationale: "MTBF measures reliability.",
        },
        {
          id: "C",
          text: "Recovery point objective (RPO)",
          rationale:
            "Correct. RPO defines the maximum acceptable data loss measured in time.",
        },
        {
          id: "D",
          text: "Mean time to repair (MTTR)",
          rationale: "MTTR measures average repair time.",
        },
      ],
      answer: "C",
      explanation: "Backup and replication frequency must meet the RPO.",
      reference: REF,
    },
    {
      id: "sy0801-08",
      domain: "d4",
      objective:
        "4.1 Given a scenario, apply mitigating controls, techniques, and solutions to secure the environment.",
      difficulty: "foundation",
      question:
        "A new web server will be placed in production. Which action best reduces its attack surface?",
      options: [
        {
          id: "A",
          text: "Leave all default services enabled for flexibility",
          rationale: "Unneeded services increase the attack surface.",
        },
        {
          id: "B",
          text: "Share the admin password with the whole team",
          rationale: "This weakens accountability and security.",
        },
        {
          id: "C",
          text: "Disable logging to improve performance",
          rationale: "Logging is needed for detection.",
        },
        {
          id: "D",
          text: "Disable unnecessary services and ports and change default credentials",
          rationale: "Correct. Hardening removes unneeded functionality.",
        },
      ],
      answer: "D",
      explanation: "Secure baselines document required hardening settings.",
      reference: REF,
    },
    {
      id: "sy0801-09",
      domain: "d4",
      objective: "Security Operations: identity and access management",
      difficulty: "intermediate",
      question:
        "A company wants employees to sign in once and access several cloud applications without separate passwords. What should it implement?",
      options: [
        {
          id: "A",
          text: "Single sign-on with a federated identity provider",
          rationale:
            "Correct. SSO lets one authentication grant access to multiple applications.",
        },
        {
          id: "B",
          text: "Separate local accounts in each application",
          rationale: "This is the opposite of SSO.",
        },
        {
          id: "C",
          text: "Shared accounts for each department",
          rationale: "Shared accounts remove accountability.",
        },
        {
          id: "D",
          text: "Password hints stored in the browser",
          rationale: "This does not provide SSO.",
        },
      ],
      answer: "A",
      explanation:
        "Protocols such as SAML or OpenID Connect are commonly used for SSO.",
      reference: REF,
    },
    {
      id: "sy0801-10",
      domain: "d4",
      objective: "Security Operations: incident response",
      difficulty: "intermediate",
      question:
        "During incident response, the team has isolated an infected host from the network. According to the usual incident response process, what comes next?",
      options: [
        {
          id: "A",
          text: "Preparation",
          rationale: "Preparation happens before incidents.",
        },
        {
          id: "B",
          text: "Lessons learned",
          rationale: "Lessons learned comes at the end.",
        },
        {
          id: "C",
          text: "Eradication, removing the malware and its root cause",
          rationale:
            "Correct. After containment comes eradication, then recovery.",
        },
        {
          id: "D",
          text: "Detection",
          rationale: "Detection already happened.",
        },
      ],
      answer: "C",
      explanation:
        "Containment limits damage; eradication removes the threat; recovery restores normal operations.",
      reference: REF,
    },
    {
      id: "sy0801-11",
      domain: "d5",
      objective: "Security Program Management and Oversight",
      difficulty: "foundation",
      question:
        "Which document defines what employees may and may not do with company IT systems?",
      options: [
        {
          id: "A",
          text: "Acceptable use policy",
          rationale: "Correct. An AUP sets rules for using company systems.",
        },
        {
          id: "B",
          text: "Service level agreement",
          rationale: "An SLA defines service commitments between parties.",
        },
        {
          id: "C",
          text: "Business impact analysis",
          rationale: "A BIA assesses the impact of disruptions.",
        },
        {
          id: "D",
          text: "Network diagram",
          rationale: "A diagram documents network topology.",
        },
      ],
      answer: "A",
      explanation: "Employees typically acknowledge the AUP during onboarding.",
      reference: REF,
    },
    {
      id: "sy0801-12",
      domain: "d5",
      objective: "Security Program Management and Oversight",
      difficulty: "intermediate",
      question:
        "A company decides to buy cyber insurance to cover potential losses from ransomware. Which risk response is this?",
      options: [
        {
          id: "A",
          text: "Risk acceptance",
          rationale: "Acceptance means taking no further action.",
        },
        {
          id: "B",
          text: "Risk avoidance",
          rationale: "Avoidance means stopping the risky activity.",
        },
        {
          id: "C",
          text: "Risk mitigation",
          rationale:
            "Mitigation reduces likelihood or impact through controls.",
        },
        {
          id: "D",
          text: "Risk transfer",
          rationale:
            "Correct. Insurance transfers part of the financial impact to another party.",
        },
      ],
      answer: "D",
      explanation:
        "Transfer does not remove the risk itself; the company still needs controls.",
      reference: REF,
    },
  ],
};
