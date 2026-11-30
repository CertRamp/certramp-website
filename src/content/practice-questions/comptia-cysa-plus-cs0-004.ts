import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CySA+ CS0-004 sample questions: ORIGINAL questions written by CertRamp against the
 * CompTIA CySA+ V4 exam objectives. Not taken from the paid practice exams, not recalled
 * exam content and not presented as real exam questions.
 */
const OBJ = {
  label: "CompTIA: CySA+ V4 (CS0-004) exam details",
  url: "https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/",
};

export const comptiaCysaPlusCs0004Questions: PracticeQuestionSet = {
  slug: "comptia-cysa-plus-cs0-004",
  intro:
    "16 original CySA+ CS0-004 practice questions across the four domains of the V4 objectives, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CySA+ CS0-004 Practice Questions with Answers (2026)",
    description:
      "16 free, original CySA+ V4 practice questions on security operations, vulnerability management, incident response and reporting, each with a full explanation.",
  },
  questions: [
    /* ── Security Operations (34%) ────────────────────────────────────────── */
    {
      id: "cysa4-d1-beaconing",
      domain: "d1",
      objective: "Security Operations",
      difficulty: "intermediate",
      question:
        "Proxy logs show a workstation connecting to the same unfamiliar external domain every 60 seconds, around the clock, with small, similar-sized requests. What does this most likely indicate?",
      options: [
        { id: "A", text: "Normal software update checks", rationale: "Update checks usually go to known vendor domains and do not repeat every minute around the clock." },
        { id: "B", text: "Command-and-control beaconing from malware", rationale: "Correct. Regular, small connections to an unknown domain are a classic sign of C2 beaconing." },
        { id: "C", text: "A user streaming video", rationale: "Video streaming produces large, continuous transfers, not small periodic requests." },
        { id: "D", text: "A misconfigured DNS server", rationale: "The traffic goes through the proxy to an external domain; a DNS misconfiguration would show different symptoms." },
      ],
      answer: "B",
      explanation:
        "Beaconing is often detected by its regularity. Next steps include checking the domain's reputation, isolating the host and examining running processes.",
      reference: OBJ,
    },
    {
      id: "cysa4-d1-false-positive",
      domain: "d1",
      objective: "Security Operations",
      difficulty: "intermediate",
      question:
        "A SIEM rule generates hundreds of alerts per day for a backup server's scheduled file transfers, and analysts have started ignoring the rule. What is the best action?",
      options: [
        { id: "A", text: "Disable the rule completely", rationale: "Disabling the rule removes detection for real attacks it might catch." },
        { id: "B", text: "Increase the number of analysts", rationale: "More analysts do not fix a noisy rule." },
        { id: "C", text: "Tune the rule to exclude the documented, expected backup activity while keeping detection for other hosts and patterns", rationale: "Correct. Tuning reduces false positives without losing coverage." },
        { id: "D", text: "Lower the alert severity to informational for all hosts", rationale: "This hides real alerts from other systems too." },
      ],
      answer: "C",
      explanation:
        "Alert fatigue is dangerous. Exclusions should be narrow, documented and reviewed so they do not become blind spots.",
      reference: OBJ,
    },
    {
      id: "cysa4-d1-ioc",
      domain: "d1",
      objective: "Security Operations",
      difficulty: "foundation",
      question: "Which of the following is an indicator of compromise (IoC) rather than a vulnerability?",
      options: [
        { id: "A", text: "A known malicious file hash found on a server", rationale: "Correct. An IoC is evidence that an attack has happened or is happening." },
        { id: "B", text: "An unpatched web server", rationale: "An unpatched server is a vulnerability; it does not show that an attack occurred." },
        { id: "C", text: "A weak password policy", rationale: "A weak policy is a weakness, not evidence of compromise." },
        { id: "D", text: "An open port without a firewall rule review", rationale: "This is an exposure or configuration issue." },
      ],
      answer: "A",
      explanation:
        "Common IoCs include malicious hashes, IP addresses, domains, unexpected registry changes and unusual accounts. Threat intelligence feeds share them.",
      reference: OBJ,
    },
    {
      id: "cysa4-d1-threat-hunting",
      domain: "d1",
      objective: "Security Operations",
      difficulty: "intermediate",
      question: "What distinguishes threat hunting from traditional alert monitoring?",
      options: [
        { id: "A", text: "Threat hunting only happens after an incident is declared", rationale: "Hunting is proactive and can happen at any time." },
        { id: "B", text: "Threat hunting relies only on antivirus alerts", rationale: "Hunting looks for threats that existing alerts may have missed." },
        { id: "C", text: "Threat hunting is performed only by external auditors", rationale: "Hunting is usually done by internal analysts or managed security teams." },
        { id: "D", text: "Threat hunting proactively searches for threats based on a hypothesis, without waiting for an alert", rationale: "Correct. Hunters assume a compromise may exist and look for evidence." },
      ],
      answer: "D",
      explanation:
        "A hunt starts with a hypothesis, often based on threat intelligence or frameworks such as MITRE ATT&CK, and can lead to new detection rules.",
      reference: OBJ,
    },
    {
      id: "cysa4-d1-edr",
      domain: "d1",
      objective: "Security Operations",
      difficulty: "foundation",
      question:
        "An analyst needs to see process trees, command lines and network connections on individual laptops to investigate suspicious behavior. Which tool provides this most directly?",
      options: [
        { id: "A", text: "Endpoint detection and response (EDR)", rationale: "Correct. EDR records detailed endpoint telemetry and supports investigation and response." },
        { id: "B", text: "A network-based vulnerability scanner", rationale: "A scanner finds weaknesses; it does not record process activity." },
        { id: "C", text: "A web application firewall", rationale: "A WAF filters HTTP traffic to web applications." },
        { id: "D", text: "A data loss prevention policy for email", rationale: "Email DLP inspects outgoing messages, not process trees on laptops." },
      ],
      answer: "A",
      explanation:
        "EDR telemetry is often forwarded to a SIEM or XDR platform so analysts can correlate endpoint activity with network and identity events.",
      reference: OBJ,
    },

    /* ── Vulnerability Management (26%) ───────────────────────────────────── */
    {
      id: "cysa4-d2-prioritize",
      domain: "d2",
      objective: "Vulnerability Management",
      difficulty: "intermediate",
      question:
        "A scan finds a CVSS 9.8 vulnerability on an isolated test server with no network access, and a CVSS 7.5 vulnerability with a public exploit on an internet-facing payment server. Which should be fixed first?",
      options: [
        { id: "A", text: "The CVSS 9.8 vulnerability, because its score is higher", rationale: "Score alone ignores exposure, exploitability and asset value." },
        { id: "B", text: "The CVSS 7.5 vulnerability on the payment server", rationale: "Correct. It is internet-facing, actively exploitable and affects a critical asset, so the real risk is higher." },
        { id: "C", text: "Neither, until the next quarterly patch cycle", rationale: "An exploitable flaw on an exposed critical system should not wait." },
        { id: "D", text: "Both at the same time by shutting down all servers", rationale: "Shutting down everything disrupts the business unnecessarily." },
      ],
      answer: "B",
      explanation:
        "Risk-based prioritization combines severity with context: exposure, known exploitation, asset criticality and compensating controls.",
      reference: OBJ,
    },
    {
      id: "cysa4-d2-compensating",
      domain: "d2",
      objective: "Vulnerability Management",
      difficulty: "intermediate",
      question:
        "A critical vulnerability affects an industrial control system that cannot be patched until the vendor releases an update in three months. What is the best interim measure?",
      options: [
        { id: "A", text: "Accept the risk without further action", rationale: "Accepting a critical risk without mitigation is rarely appropriate." },
        { id: "B", text: "Install an unofficial patch from a forum", rationale: "Unofficial patches can break the system and introduce new risks." },
        { id: "C", text: "Remove the system from the asset inventory", rationale: "Hiding the asset does not reduce risk." },
        { id: "D", text: "Apply compensating controls such as network segmentation and strict access rules, and document the exception", rationale: "Correct. Compensating controls reduce exposure until a fix is available." },
      ],
      answer: "D",
      explanation:
        "Exceptions should be time-limited, approved by the risk owner and reviewed. Monitoring the segment adds a detective layer.",
      reference: OBJ,
    },
    {
      id: "cysa4-d2-credentialed",
      domain: "d2",
      objective: "Vulnerability Management",
      difficulty: "foundation",
      question: "Why do credentialed vulnerability scans usually produce more accurate results than non-credentialed scans?",
      options: [
        { id: "A", text: "They log in to the system and can check installed software, patch levels and configuration directly", rationale: "Correct. Authenticated access shows what is actually installed instead of guessing from network responses." },
        { id: "B", text: "They run faster because they skip checks", rationale: "Credentialed scans usually run more checks, not fewer." },
        { id: "C", text: "They only test web applications", rationale: "Credentialed scans can cover operating systems, databases and applications." },
        { id: "D", text: "They do not need any network access", rationale: "They still connect to the target over the network." },
      ],
      answer: "A",
      explanation:
        "Non-credentialed scans show what an outside attacker sees; credentialed scans show missing patches and misconfigurations more completely. Both views are useful.",
      reference: OBJ,
    },
    {
      id: "cysa4-d2-validate",
      domain: "d2",
      objective: "Vulnerability Management",
      difficulty: "intermediate",
      question:
        "A scanner reports an old Apache version on a server, but the administrator says the vendor backported all security fixes. What should the analyst do?",
      options: [
        { id: "A", text: "Close the finding immediately based on the administrator's statement", rationale: "Findings should be verified with evidence, not closed on assurance alone." },
        { id: "B", text: "Escalate it as a confirmed critical incident", rationale: "A vulnerability finding is not an incident, and it may be a false positive." },
        { id: "C", text: "Verify the installed package version and patch level, then mark the finding as a false positive with evidence if confirmed", rationale: "Correct. Backported fixes often cause version-based false positives that should be validated and documented." },
        { id: "D", text: "Uninstall Apache from the server", rationale: "Removing a needed service is disproportionate before validation." },
      ],
      answer: "C",
      explanation:
        "Documented false positives can be suppressed in future scans, which keeps reports accurate and preserves trust in the process.",
      reference: OBJ,
    },

    /* ── Incident Response and Management (24%) ───────────────────────────── */
    {
      id: "cysa4-d3-contain",
      domain: "d3",
      objective: "Incident Response and Management",
      difficulty: "foundation",
      question:
        "Ransomware is actively encrypting files on one workstation and trying to reach file shares. What should the analyst do first?",
      options: [
        { id: "A", text: "Isolate the workstation from the network", rationale: "Correct. Containment stops the spread to other systems and shares." },
        { id: "B", text: "Pay the ransom to get the decryption key", rationale: "Paying is not a technical response and does not stop the spread." },
        { id: "C", text: "Reimage the workstation immediately", rationale: "Reimaging before containment and evidence collection can destroy evidence while the spread continues elsewhere." },
        { id: "D", text: "Write the lessons-learned report", rationale: "Lessons learned come after the incident is resolved." },
      ],
      answer: "A",
      explanation:
        "Network isolation through EDR or switch port controls keeps the device available for forensic analysis while protecting the rest of the environment.",
      reference: OBJ,
    },
    {
      id: "cysa4-d3-chain",
      domain: "d3",
      objective: "Incident Response and Management",
      difficulty: "intermediate",
      question: "Why is chain of custody important when collecting evidence during an incident?",
      options: [
        { id: "A", text: "It makes the evidence collection faster", rationale: "Chain of custody adds documentation; it does not speed things up." },
        { id: "B", text: "It documents who handled the evidence and when, so its integrity can be shown, for example in legal proceedings", rationale: "Correct. Without it, evidence may be challenged or rejected." },
        { id: "C", text: "It encrypts the evidence automatically", rationale: "Chain of custody is a documentation process, not encryption." },
        { id: "D", text: "It replaces the need for hashing evidence", rationale: "Hashing and chain of custody complement each other." },
      ],
      answer: "B",
      explanation:
        "Hash values prove an image has not changed; the chain of custody shows who had access to it at every step.",
      reference: OBJ,
    },
    {
      id: "cysa4-d3-order",
      domain: "d3",
      objective: "Incident Response and Management",
      difficulty: "intermediate",
      question: "When collecting data from a compromised running system, which should be captured first?",
      options: [
        { id: "A", text: "Archived backup tapes", rationale: "Backups are among the least volatile sources and can be collected later." },
        { id: "B", text: "The hard drive image", rationale: "Disk contents persist longer than memory." },
        { id: "C", text: "System memory (RAM)", rationale: "Correct. RAM is highly volatile and is lost on shutdown, so it is captured early." },
        { id: "D", text: "Printed network diagrams", rationale: "Documentation does not change during the incident." },
      ],
      answer: "C",
      explanation:
        "The order of volatility collects the most short-lived data first: CPU registers and cache, memory, network state, then disks and finally archived media.",
      reference: OBJ,
    },
    {
      id: "cysa4-d3-lessons",
      domain: "d3",
      objective: "Incident Response and Management",
      difficulty: "foundation",
      question: "What is the main goal of the post-incident (lessons learned) phase?",
      options: [
        { id: "A", text: "To find someone to blame", rationale: "Effective reviews focus on processes and controls, not blame." },
        { id: "B", text: "To delete all logs from the incident", rationale: "Logs may be needed for legal, regulatory or future analysis purposes." },
        { id: "C", text: "To restart the incident from the beginning", rationale: "The incident is already resolved at this point." },
        { id: "D", text: "To identify improvements to controls, detection and response processes", rationale: "Correct. The review turns the incident into concrete improvements." },
      ],
      answer: "D",
      explanation:
        "Typical outcomes are new detection rules, updated playbooks, training needs and changes to security controls.",
      reference: OBJ,
    },

    /* ── Reporting and Communication (16%) ────────────────────────────────── */
    {
      id: "cysa4-d4-executive",
      domain: "d4",
      objective: "Reporting and Communication",
      difficulty: "foundation",
      question: "What should a vulnerability report for the executive board mainly contain?",
      options: [
        { id: "A", text: "Raw scanner output for every host", rationale: "Detailed output is for technical teams, not executives." },
        { id: "B", text: "Business risk, trends and key metrics, with clear recommendations and decisions needed", rationale: "Correct. Executives need risk in business terms and the decisions they must take." },
        { id: "C", text: "Command-line instructions to fix each vulnerability", rationale: "Remediation steps belong in technical reports." },
        { id: "D", text: "Only the names of unpatched servers", rationale: "A list of hostnames gives no context about risk or priorities." },
      ],
      answer: "B",
      explanation:
        "Tailor reports to the audience: executives need risk and trends, system owners need actionable details and timelines.",
      reference: OBJ,
    },
    {
      id: "cysa4-d4-metrics",
      domain: "d4",
      objective: "Reporting and Communication",
      difficulty: "intermediate",
      question: "Which metric best shows how quickly the security team stops incidents once they are detected?",
      options: [
        { id: "A", text: "Number of firewall rules", rationale: "Rule count does not measure response speed." },
        { id: "B", text: "Total number of vulnerabilities found", rationale: "This measures exposure, not response speed." },
        { id: "C", text: "Mean time to respond or contain (MTTR)", rationale: "Correct. MTTR measures the time from detection to response or containment." },
        { id: "D", text: "Number of employees trained", rationale: "Training numbers do not measure incident handling speed." },
      ],
      answer: "C",
      explanation:
        "Mean time to detect (MTTD) and mean time to respond (MTTR) are common SOC metrics. Trends over time matter more than single values.",
      reference: OBJ,
    },
    {
      id: "cysa4-d4-notification",
      domain: "d4",
      objective: "Reporting and Communication",
      difficulty: "intermediate",
      question:
        "During an incident, the team confirms that customer personal data was exfiltrated. Who should normally decide on and coordinate notifications to regulators and affected customers?",
      options: [
        { id: "A", text: "The analyst who found the breach, by emailing customers directly", rationale: "Individual analysts should not send external notifications without coordination." },
        { id: "B", text: "Nobody, until the investigation is completely finished", rationale: "Many regulations set deadlines for notification, so waiting until the very end can breach them." },
        { id: "C", text: "The vendor of the affected software", rationale: "The vendor is not responsible for the organization's legal notification duties." },
        { id: "D", text: "The designated stakeholders in the incident response plan, such as legal, compliance and management, following defined communication procedures", rationale: "Correct. The plan defines who communicates externally, when and how." },
      ],
      answer: "D",
      explanation:
        "Incident response plans define escalation paths and communication roles in advance, including legal and public relations, so notifications are accurate and on time.",
      reference: OBJ,
    },
  ],
};
