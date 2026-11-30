import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CISA sample questions: ORIGINAL questions written by CertRamp against the
 * ISACA CISA exam content outline (exams from 1 August 2024). Not taken from the paid
 * practice exams, not recalled exam content and not presented as real exam questions.
 */
const OUTLINE = {
  label: "ISACA: CISA exam content outline",
  url: "https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline",
};

export const cisaQuestions: PracticeQuestionSet = {
  slug: "cisa",
  intro:
    "16 original CISA practice questions across the five domains of ISACA's exam content outline, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CISA Practice Questions with Answers & Explanations (2026)",
    description:
      "16 free, original CISA practice questions on the audit process, IT governance, development, operations and resilience, and protection of information assets.",
  },
  questions: [
    /* ── Domain 1: IS Auditing Process (18%) ──────────────────────────────── */
    {
      id: "cisa-d1-risk-based",
      domain: "d1",
      objective: "Planning",
      difficulty: "foundation",
      question: "What should primarily determine which areas an IS auditor includes in the annual audit plan?",
      options: [
        { id: "A", text: "The areas the audit team knows best", rationale: "Team familiarity is a resourcing concern, not a basis for prioritising audit work." },
        { id: "B", text: "The areas that were audited last year", rationale: "Repeating last year's plan ignores changes in risk." },
        { id: "C", text: "The results of a risk assessment of the organization's processes and systems", rationale: "Correct. A risk-based plan directs audit effort to the areas with the highest risk to the organization." },
        { id: "D", text: "The areas with the most documentation available", rationale: "Available documentation does not reflect risk." },
      ],
      answer: "C",
      explanation:
        "Risk-based audit planning ensures limited audit resources are spent where they add the most assurance. The plan is updated when risks change.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d1-sampling",
      domain: "d1",
      objective: "Execution",
      difficulty: "intermediate",
      question:
        "An IS auditor wants to draw an objective, quantifiable conclusion about the error rate in a large population of transactions. Which sampling approach fits best?",
      options: [
        { id: "A", text: "Judgmental sampling", rationale: "Judgmental sampling relies on the auditor's choice and does not allow statistical conclusions about the whole population." },
        { id: "B", text: "Statistical sampling", rationale: "Correct. Statistical sampling uses probability so the auditor can quantify sampling risk and project results to the population." },
        { id: "C", text: "Testing only the largest transactions", rationale: "Selecting only large items gives no basis for a conclusion about the whole population's error rate." },
        { id: "D", text: "Reviewing a single month in detail", rationale: "One month may not be representative of the whole period." },
      ],
      answer: "B",
      explanation:
        "Statistical sampling lets the auditor state confidence levels and tolerable error objectively. Judgmental sampling is useful when targeting specific risks.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d1-independence",
      domain: "d1",
      objective: "Planning",
      difficulty: "intermediate",
      question:
        "An IS auditor helped design the access control model of a new ERP system last year. The auditor is now asked to audit that system's access controls. What should the auditor do?",
      options: [
        { id: "A", text: "Disclose the prior involvement and, where independence is impaired, have the audit performed by someone else", rationale: "Correct. Auditing one's own work impairs independence, which must be disclosed and addressed." },
        { id: "B", text: "Perform the audit, since the auditor knows the system best", rationale: "Knowledge of the system does not outweigh the impaired objectivity of reviewing one's own design." },
        { id: "C", text: "Perform the audit but leave out the access control areas", rationale: "Silently reducing the scope hides the issue instead of addressing it." },
        { id: "D", text: "Ask the system owner to approve the audit", rationale: "The system owner cannot resolve an independence conflict of the auditor." },
      ],
      answer: "A",
      explanation:
        "Independence in fact and in appearance is a core requirement of ISACA's standards. Impairments must be disclosed and resolved, for example by reassigning the audit.",
      reference: OUTLINE,
    },

    /* ── Domain 2: Governance and Management of IT (18%) ─────────────────── */
    {
      id: "cisa-d2-board",
      domain: "d2",
      objective: "IT Governance",
      difficulty: "foundation",
      question: "Who is ultimately accountable for the governance of IT in an organization?",
      options: [
        { id: "A", text: "The IT operations manager", rationale: "Operations managers run IT services; they are not accountable for enterprise governance." },
        { id: "B", text: "The internal audit function", rationale: "Internal audit provides independent assurance on governance but does not own it." },
        { id: "C", text: "The chief information security officer", rationale: "The CISO is responsible for security, a part of governance, not for IT governance as a whole." },
        { id: "D", text: "The board of directors and executive management", rationale: "Correct. Governance of enterprise IT is a board and executive responsibility." },
      ],
      answer: "D",
      explanation:
        "Governance sets direction and monitors performance; management plans and runs IT within that direction. Frameworks such as COBIT describe this split.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d2-sod-compensating",
      domain: "d2",
      objective: "IT Management",
      difficulty: "intermediate",
      question:
        "In a small company, the same database administrator also deploys application changes to production. Segregation of duties is not possible. Which compensating control is most effective?",
      options: [
        { id: "A", text: "Asking the administrator to sign a code of conduct", rationale: "A code of conduct sets expectations but does not detect misuse." },
        { id: "B", text: "Independent, regular review of production change and activity logs by someone other than the administrator", rationale: "Correct. An independent review can detect unauthorised changes when duties cannot be separated." },
        { id: "C", text: "Giving the administrator a stronger password", rationale: "Authentication strength does not address misuse of legitimate privileges." },
        { id: "D", text: "Moving the database to a new server", rationale: "Changing infrastructure does not address incompatible duties." },
      ],
      answer: "B",
      explanation:
        "Where segregation of duties is impractical, compensating controls such as log reviews, reconciliations and supervisory approval reduce the risk.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d2-steering",
      domain: "d2",
      objective: "IT Governance",
      difficulty: "intermediate",
      question: "What is the main purpose of an IT steering committee?",
      options: [
        { id: "A", text: "To approve and handle day-to-day helpdesk tickets", rationale: "Operational tickets belong to IT service management, not to a steering committee." },
        { id: "B", text: "To perform independent audits of IT", rationale: "Audits are the role of the audit function, which must stay independent of management committees." },
        { id: "C", text: "To align IT investments and priorities with business strategy", rationale: "Correct. The committee brings business and IT leaders together to prioritise and oversee IT initiatives." },
        { id: "D", text: "To write technical configuration standards", rationale: "Technical standards are written by specialist teams." },
      ],
      answer: "C",
      explanation:
        "A steering committee that includes business representatives helps ensure IT spending supports organizational goals and that projects are prioritised by value.",
      reference: OUTLINE,
    },

    /* ── Domain 3: Acquisition, Development and Implementation (12%) ─────── */
    {
      id: "cisa-d3-early",
      domain: "d3",
      objective: "Information Systems Acquisition and Development",
      difficulty: "foundation",
      question:
        "When is it most effective for an IS auditor to review controls for a new application under development?",
      options: [
        { id: "A", text: "During the requirements and design phases", rationale: "Correct. Control requirements identified early are built in at much lower cost than later changes." },
        { id: "B", text: "Only after the system has gone live", rationale: "Post-implementation review is valuable, but missing controls are then expensive to add." },
        { id: "C", text: "Only during user acceptance testing", rationale: "Testing can confirm controls work but is late for designing them." },
        { id: "D", text: "When the first audit finding is reported", rationale: "Waiting for findings is reactive." },
      ],
      answer: "A",
      explanation:
        "Auditors can advise on control requirements during development while keeping their independence by not taking design decisions themselves.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d3-pir",
      domain: "d3",
      objective: "Information Systems Implementation",
      difficulty: "intermediate",
      question: "What is the primary objective of a post-implementation review of a new system?",
      options: [
        { id: "A", text: "To decide who receives the project bonus", rationale: "Performance rewards are not the purpose of a post-implementation review." },
        { id: "B", text: "To restart the development project", rationale: "The review evaluates the delivered system; it does not restart the project." },
        { id: "C", text: "To replace user acceptance testing", rationale: "User acceptance testing takes place before go-live and cannot be replaced afterwards." },
        { id: "D", text: "To assess whether the system meets its objectives and delivers the expected benefits", rationale: "Correct. The review compares actual results with the business case and captures lessons learned." },
      ],
      answer: "D",
      explanation:
        "Post-implementation reviews also check whether controls work as designed in production and feed lessons into future projects.",
      reference: OUTLINE,
    },

    /* ── Domain 4: Operations and Business Resilience (26%) ──────────────── */
    {
      id: "cisa-d4-bia",
      domain: "d4",
      objective: "Business Resilience",
      difficulty: "foundation",
      question: "What should be done first when developing a business continuity plan?",
      options: [
        { id: "A", text: "Sign a contract for a hot site", rationale: "Choosing a recovery site depends on recovery requirements that have not yet been determined." },
        { id: "B", text: "Perform a business impact analysis", rationale: "Correct. The BIA identifies critical processes and their recovery requirements, which drive the rest of the plan." },
        { id: "C", text: "Test the plan", rationale: "There is nothing to test until a plan exists." },
        { id: "D", text: "Buy additional backup tapes", rationale: "Backup purchases follow from recovery requirements, not the other way round." },
      ],
      answer: "B",
      explanation:
        "The BIA sets recovery time and recovery point objectives for each critical process, which then determine strategies, sites and backup schedules.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d4-rpo-backup",
      domain: "d4",
      objective: "Business Resilience",
      difficulty: "intermediate",
      question:
        "A critical system has a recovery point objective of 1 hour, but backups run only once a day. What should the IS auditor conclude?",
      options: [
        { id: "A", text: "The backup schedule does not meet the RPO, so up to a day of data could be lost", rationale: "Correct. To meet a 1-hour RPO, data must be backed up or replicated at least hourly." },
        { id: "B", text: "The backups are sufficient as long as they are stored offsite", rationale: "Offsite storage protects backups from site loss but does not change how much data can be lost between backups." },
        { id: "C", text: "The RPO only matters for the recovery time, not for backups", rationale: "This confuses RPO with RTO. RPO defines acceptable data loss and drives backup frequency." },
        { id: "D", text: "The finding is irrelevant unless an outage has occurred", rationale: "Auditors report control gaps before they cause losses." },
      ],
      answer: "A",
      explanation:
        "Typical recommendations are more frequent backups, journaling or replication. The cost of the solution should match the business requirement.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d4-emergency-change",
      domain: "d4",
      objective: "Information Systems Operations",
      difficulty: "intermediate",
      question:
        "To fix a production outage at night, a developer made an emergency change without prior approval. Which control is most important in this situation?",
      options: [
        { id: "A", text: "Forbidding all emergency changes", rationale: "Emergency changes are sometimes necessary; the goal is to control them, not forbid them." },
        { id: "B", text: "Deleting the change logs to keep production clean", rationale: "Deleting logs destroys the audit trail." },
        { id: "C", text: "Documenting the change and having it reviewed and approved retroactively as soon as possible", rationale: "Correct. Emergency changes must still be logged, reviewed and formally approved after the fact." },
        { id: "D", text: "Giving all developers permanent production access", rationale: "Permanent access would increase the risk of unauthorised changes." },
      ],
      answer: "C",
      explanation:
        "A good emergency change process uses temporary, logged access (for example emergency IDs) and requires post-implementation approval and testing.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d4-hot-site",
      domain: "d4",
      objective: "Business Resilience",
      difficulty: "foundation",
      question: "A process must be running again within a few hours of a disaster. Which recovery site option fits best?",
      options: [
        { id: "A", text: "Cold site", rationale: "A cold site provides space and basic infrastructure but no ready equipment, so recovery takes days or weeks." },
        { id: "B", text: "Reciprocal agreement with an unrelated company", rationale: "Reciprocal agreements are hard to enforce and test, and capacity is uncertain." },
        { id: "C", text: "Ordering new hardware after the disaster", rationale: "Procurement lead times make this far too slow." },
        { id: "D", text: "Hot site", rationale: "Correct. A hot site is fully equipped and can take over within hours." },
      ],
      answer: "D",
      explanation:
        "The shorter the recovery time objective, the more expensive the recovery option. Warm sites sit between hot and cold sites in cost and recovery time.",
      reference: OUTLINE,
    },

    /* ── Domain 5: Protection of Information Assets (26%) ────────────────── */
    {
      id: "cisa-d5-access-review",
      domain: "d5",
      objective: "Information Asset Security and Control",
      difficulty: "foundation",
      question:
        "During an audit, the IS auditor finds active accounts of employees who left the company months ago. What is the best recommendation?",
      options: [
        { id: "A", text: "Link account deactivation to the HR leaver process and perform regular access reviews", rationale: "Correct. A timely leaver process prevents orphaned accounts, and periodic reviews catch any that slip through." },
        { id: "B", text: "Change the passwords of the leavers' accounts", rationale: "The accounts would still exist and could be misused." },
        { id: "C", text: "Ask leavers to log out before their last day", rationale: "Logging out does not remove access." },
        { id: "D", text: "Increase password length for all users", rationale: "Password length does not address accounts that should no longer exist." },
      ],
      answer: "A",
      explanation:
        "Orphaned accounts are a common audit finding. The fix is a process control, supported by periodic recertification by data owners.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d5-key-management",
      domain: "d5",
      objective: "Information Asset Security and Control",
      difficulty: "intermediate",
      question:
        "Sensitive data in a database is encrypted, but the encryption keys are stored in a file on the same server, readable by the application's service account. What should concern the IS auditor most?",
      options: [
        { id: "A", text: "The encryption algorithm may be outdated", rationale: "Nothing in the scenario points to a weak algorithm; the issue is where the keys are kept." },
        { id: "B", text: "Encryption slows down the database", rationale: "Performance is not the main control concern here." },
        { id: "C", text: "Anyone who compromises the server can obtain both the data and the keys", rationale: "Correct. Storing keys with the data undermines the protection that encryption is meant to provide." },
        { id: "D", text: "The database is not backed up", rationale: "The scenario says nothing about backups." },
      ],
      answer: "C",
      explanation:
        "Keys should be stored separately, for example in a hardware security module or key management service, with restricted access and rotation.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d5-firewall-rules",
      domain: "d5",
      objective: "Information Asset Security and Control",
      difficulty: "intermediate",
      question:
        "An IS auditor reviews a perimeter firewall and finds many rules with no documented business owner or purpose, including several that allow traffic from any source. What is the best recommendation?",
      options: [
        { id: "A", text: "Replace the firewall with a newer model", rationale: "New hardware would inherit the same undocumented rule set." },
        { id: "B", text: "Introduce a periodic rule review with documented owners and remove rules that are no longer justified", rationale: "Correct. Every rule should have a documented business need and owner, and unneeded or overly broad rules should be removed." },
        { id: "C", text: "Allow all traffic temporarily to identify which rules are used", rationale: "Opening the firewall would expose the organization to attacks." },
        { id: "D", text: "Disable firewall logging to improve performance", rationale: "Logging is needed to monitor and investigate traffic." },
      ],
      answer: "B",
      explanation:
        "Rule sets tend to grow over time. Regular reviews against documented business needs keep the firewall aligned with least privilege.",
      reference: OUTLINE,
    },
    {
      id: "cisa-d5-log-monitoring",
      domain: "d5",
      objective: "Security Event Management",
      difficulty: "intermediate",
      question:
        "Security logs from critical servers are collected centrally, but nobody reviews them unless an incident has already been reported. What is the main risk?",
      options: [
        { id: "A", text: "The log storage may run out of space", rationale: "Storage is an operational concern, not the main control weakness here." },
        { id: "B", text: "The logs may contain too much detail", rationale: "Detail can be filtered; the issue is that nobody looks at the logs." },
        { id: "C", text: "Users may complain about slower logins", rationale: "Central log collection does not noticeably affect logins." },
        { id: "D", text: "Attacks or misuse may go undetected for a long time", rationale: "Correct. Logs only act as a detective control if they are monitored, for example through alerting rules in a SIEM." },
      ],
      answer: "D",
      explanation:
        "Collecting logs without monitoring gives evidence after the fact but no timely detection. The auditor would recommend defined monitoring, alerting and escalation.",
      reference: OUTLINE,
    },
  ],
};
