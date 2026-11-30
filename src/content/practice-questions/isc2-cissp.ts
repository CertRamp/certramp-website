import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CISSP sample questions: ORIGINAL questions written by CertRamp against the
 * ISC2 CISSP exam outline (effective 15 April 2024). Not taken from the paid practice
 * exams, not recalled exam content and not presented as real exam questions.
 */
const OUTLINE = {
  label: "ISC2: CISSP certification exam outline",
  url: "https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline",
};

export const isc2CisspQuestions: PracticeQuestionSet = {
  slug: "isc2-cissp",
  intro:
    "16 original CISSP practice questions, two from each of the eight domains of the ISC2 exam outline. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CISSP Practice Questions with Answers & Explanations (2026)",
    description:
      "16 free, original CISSP practice questions across all eight domains: risk, assets, architecture, networks, IAM, testing, operations and secure development.",
  },
  questions: [
    /* ── Domain 1 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d1-ale",
      domain: "d1",
      objective: "Understand and apply risk management concepts",
      difficulty: "intermediate",
      question:
        "A server worth $200,000 has an exposure factor of 25% for a flood. Floods are expected once every 10 years. What is the annualized loss expectancy (ALE)?",
      options: [
        { id: "A", text: "$50,000", rationale: "That is the single loss expectancy (SLE = $200,000 × 25%), before applying how often the event occurs." },
        { id: "B", text: "$20,000", rationale: "That would be the asset value divided by 10, ignoring the exposure factor." },
        { id: "C", text: "$5,000", rationale: "Correct. SLE = $200,000 × 0.25 = $50,000; ALE = SLE × ARO = $50,000 × 0.1 = $5,000." },
        { id: "D", text: "$2,500", rationale: "This halves the correct result; the annualized rate of occurrence is 0.1, not 0.05." },
      ],
      answer: "C",
      explanation:
        "Quantitative risk analysis uses SLE = asset value × exposure factor and ALE = SLE × annualized rate of occurrence. A safeguard is cost-justified if its annual cost is lower than the reduction in ALE it achieves.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d1-due-care",
      domain: "d1",
      objective: "Understand legal, regulatory and compliance issues",
      difficulty: "foundation",
      question:
        "An organization regularly reviews whether its implemented security controls are still working as intended. Which concept does this ongoing activity best describe?",
      options: [
        { id: "A", text: "Due diligence", rationale: "Correct. Due diligence is the ongoing investigation and verification that protections are adequate and effective." },
        { id: "B", text: "Due care", rationale: "Due care is acting as a reasonable person would, for example implementing the controls in the first place." },
        { id: "C", text: "Risk transference", rationale: "Transference moves risk to a third party, for example through insurance." },
        { id: "D", text: "Separation of duties", rationale: "Separation of duties splits critical tasks between people; it is not about verifying controls." },
      ],
      answer: "A",
      explanation:
        "A common way to remember it: due care is doing the right thing, due diligence is checking that the right thing keeps working. Failing at either can expose management to negligence claims.",
      reference: OUTLINE,
    },

    /* ── Domain 2 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d2-owner",
      domain: "d2",
      objective: "Establish information and asset handling requirements",
      difficulty: "foundation",
      question: "Who is ultimately responsible for deciding the classification of a set of business data?",
      options: [
        { id: "A", text: "The data custodian", rationale: "The custodian implements and maintains the protections the owner specifies, such as backups and access settings." },
        { id: "B", text: "The data owner", rationale: "Correct. The owner, usually a senior business manager, is accountable for the data and decides its classification." },
        { id: "C", text: "The security administrator", rationale: "The administrator configures controls but does not decide how valuable or sensitive business data is." },
        { id: "D", text: "The end user", rationale: "Users must follow handling rules but do not set the classification." },
      ],
      answer: "B",
      explanation:
        "Ownership sits with the business, custody with IT. Classification drives the controls that custodians then apply.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d2-ssd",
      domain: "d2",
      objective: "Manage data life cycle",
      difficulty: "intermediate",
      question:
        "An organization is retiring laptops with solid-state drives that held confidential data. The drives will be reused by another department. Which method best addresses data remanence?",
      options: [
        { id: "A", text: "Degaussing the drives", rationale: "Degaussing relies on magnetic storage. It does not reliably erase flash-based solid-state drives." },
        { id: "B", text: "Deleting the files and emptying the recycle bin", rationale: "Deletion only removes references to the data, which can usually be recovered." },
        { id: "C", text: "A quick format of each drive", rationale: "A quick format rewrites file system structures, not the stored data." },
        { id: "D", text: "Cryptographic erase of the drive's self-encrypting media, verified afterwards", rationale: "Correct. Destroying the media encryption key makes the data unreadable while keeping the drive reusable." },
      ],
      answer: "D",
      explanation:
        "For SSDs, wear levelling leaves copies of data in blocks that overwriting may not reach. Cryptographic erase or the manufacturer's sanitize command are preferred if the drive is reused; physical destruction is the option if it is not.",
      reference: OUTLINE,
    },

    /* ── Domain 3 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d3-blp",
      domain: "d3",
      objective: "Understand the fundamental concepts of security models",
      difficulty: "intermediate",
      question:
        "A military system must prevent users from reading data above their clearance and from writing data down to a lower classification. Which security model enforces this?",
      options: [
        { id: "A", text: "Biba", rationale: "Biba protects integrity with the opposite rules: no read down and no write up." },
        { id: "B", text: "Bell-LaPadula", rationale: "Correct. Bell-LaPadula protects confidentiality with the simple security property (no read up) and the star property (no write down)." },
        { id: "C", text: "Clark-Wilson", rationale: "Clark-Wilson enforces integrity through well-formed transactions and separation of duties." },
        { id: "D", text: "Brewer-Nash", rationale: "Brewer-Nash (the Chinese Wall model) prevents conflicts of interest between datasets." },
      ],
      answer: "B",
      explanation:
        "Confidentiality models stop information flowing down; integrity models stop untrusted information flowing up. Matching the model to the goal is a frequent CISSP question type.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d3-keys",
      domain: "d3",
      objective: "Select and determine cryptographic solutions",
      difficulty: "intermediate",
      question:
        "Ten people must be able to exchange messages confidentially with every other person in the group. How many keys are needed with symmetric cryptography, and how many with asymmetric cryptography?",
      options: [
        { id: "A", text: "45 symmetric keys and 20 asymmetric keys", rationale: "Correct. Symmetric needs n(n−1)/2 = 10 × 9 / 2 = 45 keys; asymmetric needs one key pair per person, so 20 keys." },
        { id: "B", text: "90 symmetric keys and 10 asymmetric keys", rationale: "90 counts each pair twice, and asymmetric cryptography needs a public and a private key per person." },
        { id: "C", text: "10 symmetric keys and 45 asymmetric keys", rationale: "This reverses the scaling. Symmetric key counts grow much faster with group size." },
        { id: "D", text: "20 symmetric keys and 20 asymmetric keys", rationale: "Symmetric cryptography needs a unique shared key for every pair, not two keys per person." },
      ],
      answer: "A",
      explanation:
        "The poor scaling of symmetric key distribution is why systems such as TLS use asymmetric cryptography to exchange a symmetric session key, combining the strengths of both.",
      reference: OUTLINE,
    },

    /* ── Domain 4 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d4-osi",
      domain: "d4",
      objective: "Apply secure design principles in network architectures",
      difficulty: "foundation",
      question: "At which layer of the OSI model does a router make forwarding decisions based on IP addresses?",
      options: [
        { id: "A", text: "Layer 2, data link", rationale: "Layer 2 devices such as switches forward frames based on MAC addresses." },
        { id: "B", text: "Layer 4, transport", rationale: "Layer 4 handles end-to-end delivery with protocols such as TCP and UDP." },
        { id: "C", text: "Layer 7, application", rationale: "Layer 7 is where application protocols such as HTTP operate." },
        { id: "D", text: "Layer 3, network", rationale: "Correct. Routers work at the network layer and route packets using logical IP addresses." },
      ],
      answer: "D",
      explanation:
        "Knowing where devices and protocols sit in the OSI model helps you decide which control fits: for example a packet filter at layer 3 or 4 versus a web application firewall at layer 7.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d4-ipsec",
      domain: "d4",
      objective: "Implement secure communication channels",
      difficulty: "intermediate",
      question:
        "A company needs a site-to-site IPsec VPN that keeps the content of traffic confidential between two offices. Which IPsec component provides confidentiality?",
      options: [
        { id: "A", text: "Authentication Header (AH)", rationale: "AH provides integrity and origin authentication but does not encrypt the payload." },
        { id: "B", text: "Encapsulating Security Payload (ESP)", rationale: "Correct. ESP encrypts the payload and can also provide integrity and authentication." },
        { id: "C", text: "Internet Key Exchange (IKE)", rationale: "IKE negotiates security associations and keys; it does not itself protect the traffic." },
        { id: "D", text: "Transport mode", rationale: "Transport mode is a way of applying AH or ESP, not a component that provides confidentiality on its own." },
      ],
      answer: "B",
      explanation:
        "Site-to-site VPNs usually use ESP in tunnel mode, which encrypts the whole original packet and adds a new IP header between the gateways.",
      reference: OUTLINE,
    },

    /* ── Domain 5 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d5-sod",
      domain: "d5",
      objective: "Implement and manage authorization mechanisms",
      difficulty: "foundation",
      question:
        "In a finance team, one employee can create a new supplier and also approve payments to that supplier. Which principle is violated?",
      options: [
        { id: "A", text: "Need to know", rationale: "Need to know limits access to information required for a task; the problem here is combining incompatible duties." },
        { id: "B", text: "Defense in depth", rationale: "Defense in depth layers multiple controls; it does not address one person holding conflicting tasks." },
        { id: "C", text: "Separation of duties", rationale: "Correct. Creating a supplier and approving payments should be split so that fraud requires collusion." },
        { id: "D", text: "Fail secure", rationale: "Fail secure describes how a system behaves when it fails." },
      ],
      answer: "C",
      explanation:
        "Separation of duties prevents a single person from completing a sensitive process alone. Where staff numbers make it impossible, compensating controls such as independent review of logs are used.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d5-federation",
      domain: "d5",
      objective: "Implement and manage identification and authentication",
      difficulty: "intermediate",
      question:
        "Employees should sign in to a partner's web portal with their own corporate credentials, without the partner storing their passwords. Which approach fits best?",
      options: [
        { id: "A", text: "Federated identity using SAML or OpenID Connect", rationale: "Correct. The corporate identity provider authenticates the user and sends an assertion or token that the partner trusts." },
        { id: "B", text: "Creating local accounts on the partner portal with the same passwords", rationale: "This stores passwords at the partner and duplicates identities, which is what the requirement wants to avoid." },
        { id: "C", text: "Sharing one generic account for all employees", rationale: "Shared accounts remove accountability and violate basic identity management practice." },
        { id: "D", text: "Sending passwords to the partner by encrypted email", rationale: "This still discloses credentials to a third party." },
      ],
      answer: "A",
      explanation:
        "Federation separates the identity provider from the service provider. The partner only receives a signed statement about who the user is, not the credential itself.",
      reference: OUTLINE,
    },

    /* ── Domain 6 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d6-pentest",
      domain: "d6",
      objective: "Conduct security control testing",
      difficulty: "foundation",
      question: "Before an external firm starts a penetration test, what is the most important thing to have in place?",
      options: [
        { id: "A", text: "The latest vulnerability scanner licenses", rationale: "Tools are the tester's concern and are secondary to authorization." },
        { id: "B", text: "An announcement to all staff about the test date", rationale: "Announcing a test may be undesirable, for example when social engineering or detection is being tested." },
        { id: "C", text: "A list of all employee passwords", rationale: "Handing over passwords would undermine the test and the organization's security." },
        { id: "D", text: "Written authorization from senior management with an agreed scope and rules of engagement", rationale: "Correct. Without written permission and a defined scope, the test could be illegal and could disrupt the business." },
      ],
      answer: "D",
      explanation:
        "Rules of engagement define targets, timing, allowed techniques, contacts and how to handle discovered data. They protect both the organization and the testers.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d6-soc2",
      domain: "d6",
      objective: "Conduct or facilitate security audits",
      difficulty: "intermediate",
      question:
        "A company wants assurance that a cloud provider's security controls not only were designed properly but actually operated effectively over the last year. Which report fits best?",
      options: [
        { id: "A", text: "A SOC 2 Type I report", rationale: "Type I reports on the design of controls at a single point in time." },
        { id: "B", text: "A SOC 1 Type I report", rationale: "SOC 1 covers controls relevant to financial reporting, and Type I is a point-in-time report." },
        { id: "C", text: "A marketing white paper from the provider", rationale: "A white paper is not an independent attestation." },
        { id: "D", text: "A SOC 2 Type II report", rationale: "Correct. Type II covers the operating effectiveness of controls over a period, and SOC 2 addresses security and related trust services criteria." },
      ],
      answer: "D",
      explanation:
        "SOC 2 reports are typically shared under NDA with customers. SOC 3 is a shorter, general-use version without detailed test results.",
      reference: OUTLINE,
    },

    /* ── Domain 7 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d7-safety",
      domain: "d7",
      objective: "Participate in business continuity planning and exercises",
      difficulty: "foundation",
      question: "A fire breaks out in a data center during business hours. What is the first priority?",
      options: [
        { id: "A", text: "The safety of people", rationale: "Correct. Human life and safety always come first, before systems, data or facilities." },
        { id: "B", text: "Shutting down servers gracefully to protect data", rationale: "Protecting data matters, but never at the expense of human safety." },
        { id: "C", text: "Activating the backup site", rationale: "Failing over is part of continuity, after people are safe." },
        { id: "D", text: "Notifying customers about possible downtime", rationale: "Communication follows once people are safe and the situation is assessed." },
      ],
      answer: "A",
      explanation:
        "CISSP questions about disasters and physical security consistently put people first. Any answer that risks human safety to protect assets is wrong.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d7-rpo",
      domain: "d7",
      objective: "Implement recovery strategies",
      difficulty: "intermediate",
      question:
        "The business states it can lose at most 15 minutes of order data after an outage. Which metric does this define, and what does it mainly drive?",
      options: [
        { id: "A", text: "Recovery time objective; it drives how quickly systems must be restored", rationale: "RTO is the maximum acceptable downtime, not the maximum acceptable data loss." },
        { id: "B", text: "Maximum tolerable downtime; it drives the choice of alternate site", rationale: "MTD is the longest outage the business can survive, not a data loss limit." },
        { id: "C", text: "Recovery point objective; it drives how often data must be backed up or replicated", rationale: "Correct. An RPO of 15 minutes requires backups or replication at least every 15 minutes." },
        { id: "D", text: "Mean time between failures; it drives hardware selection", rationale: "MTBF measures reliability, not acceptable data loss." },
      ],
      answer: "C",
      explanation:
        "RPO looks backwards to the last good data; RTO looks forward to when service is back. Both come from the business impact analysis.",
      reference: OUTLINE,
    },

    /* ── Domain 8 ─────────────────────────────────────────────────────────── */
    {
      id: "cissp-d8-sqli",
      domain: "d8",
      objective: "Define and apply secure coding guidelines and standards",
      difficulty: "foundation",
      question: "Which measure most effectively prevents SQL injection in a web application?",
      options: [
        { id: "A", text: "Hiding database error messages from users", rationale: "This makes attacks harder to tune but does not stop injected SQL from running." },
        { id: "B", text: "Parameterized queries (prepared statements)", rationale: "Correct. User input is passed as data and can never change the structure of the SQL statement." },
        { id: "C", text: "Encrypting the database at rest", rationale: "Encryption at rest protects stored data on disk, not queries sent by the application." },
        { id: "D", text: "Running the web server on a non-standard port", rationale: "Obscurity does not fix the underlying flaw." },
      ],
      answer: "B",
      explanation:
        "Parameterized queries are the primary defence; input validation and least-privilege database accounts add further layers.",
      reference: OUTLINE,
    },
    {
      id: "cissp-d8-sdlc",
      domain: "d8",
      objective: "Understand and integrate security in the software development life cycle",
      difficulty: "intermediate",
      question: "At which point in the software development life cycle should security requirements first be defined?",
      options: [
        { id: "A", text: "During testing, when vulnerabilities can be found", rationale: "Finding issues in testing is useful but late; security should already be part of the requirements." },
        { id: "B", text: "After deployment, during the first penetration test", rationale: "Fixing security after release is the most expensive option." },
        { id: "C", text: "During the requirements phase, alongside functional requirements", rationale: "Correct. Security requirements defined early shape the design and are far cheaper to meet than late fixes." },
        { id: "D", text: "During maintenance, when patches are applied", rationale: "Maintenance keeps software secure over time but cannot replace early requirements." },
      ],
      answer: "C",
      explanation:
        "Building security in from the start, for example with threat modelling during design, is cheaper and more effective than adding it at the end.",
      reference: OUTLINE,
    },
  ],
};
