import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Palo Alto Networks Network Security Professional sample questions: ORIGINAL questions written by
 * CertRamp against the published datasheet. Not real exam content.
 */
const REF = {
  label: "Palo Alto Networks: Network Security Professional datasheet (PDF)",
  url: "https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/datasheets/education/netsec-professional-datasheet.pdf",
};

export const paloAltoNetsecProQuestions: PracticeQuestionSet = {
  slug: "palo-alto-netsec-pro",
  intro:
    "12 original Palo Alto Networks Network Security Professional practice questions across the six datasheet domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Palo Alto Network Security Professional Practice Questions",
    description: "12 free, original Network Security Professional practice questions on App-ID, NGFW form factors, Prisma Access, SD-WAN, CDSS and SCM.",
  },
  questions: [
    {
      id: "pnsp-01", domain: "d1", objective: "1.1 Application Layer inspection", difficulty: "foundation",
      question: "What does App-ID identify?",
      options: [
        { id: "A", text: "The application in the traffic, regardless of port or protocol", rationale: "Correct. It classifies applications, not just ports." },
        { id: "B", text: "The user's identity", rationale: "That is User-ID." },
        { id: "C", text: "The content's threats", rationale: "That is Content-ID." },
        { id: "D", text: "The device's hardware model", rationale: "Not App-ID." },
      ],
      answer: "A", explanation: "App-ID, User-ID and Content-ID together drive policy.", reference: REF,
    },
    {
      id: "pnsp-02", domain: "d1", objective: "1.2 Slow path and fast path", difficulty: "intermediate",
      question: "What happens to packets of an established, already-inspected session on a Palo Alto Networks firewall?",
      options: [
        { id: "A", text: "They follow the fast path using the existing session entry", rationale: "Correct. Policy lookup happens on the first packet in the slow path." },
        { id: "B", text: "Every packet goes through full policy lookup again", rationale: "That is the slow path for new sessions." },
        { id: "C", text: "They are dropped", rationale: "Not by default." },
        { id: "D", text: "They bypass all inspection", rationale: "Content inspection continues." },
      ],
      answer: "A", explanation: "Understanding the flow helps when troubleshooting.", reference: REF,
    },
    {
      id: "pnsp-03", domain: "d1", objective: "1.3 Decryption", difficulty: "intermediate",
      question: "Why is decryption important for threat prevention?",
      options: [
        { id: "A", text: "Most web traffic is encrypted, so threats inside it are invisible without decryption", rationale: "Correct. Inspection needs plaintext." },
        { id: "B", text: "It speeds up traffic", rationale: "It adds processing." },
        { id: "C", text: "It replaces App-ID", rationale: "It enables deeper App-ID and Content-ID." },
        { id: "D", text: "It is required for NAT", rationale: "Not related." },
      ],
      answer: "A", explanation: "Balance with privacy exclusions.", reference: REF,
    },
    {
      id: "pnsp-04", domain: "d2", objective: "2.1 Firewall form factors", difficulty: "intermediate",
      question: "Workloads run in Kubernetes and need firewall protection inside the cluster. Which form factor fits?",
      options: [
        { id: "A", text: "CN-Series", rationale: "Correct. Containerised firewalls for Kubernetes." },
        { id: "B", text: "PA-Series", rationale: "Hardware appliances." },
        { id: "C", text: "A branch router", rationale: "Not a firewall for pods." },
        { id: "D", text: "Prisma SD-WAN only", rationale: "WAN connectivity." },
      ],
      answer: "A", explanation: "VM-Series fits virtualised and cloud VMs.", reference: REF,
    },
    {
      id: "pnsp-05", domain: "d2", objective: "2.3 Prisma Access", difficulty: "foundation",
      question: "Remote users anywhere need the same security as in the office without backhauling traffic to headquarters. What fits?",
      options: [
        { id: "A", text: "Prisma Access", rationale: "Correct. Cloud-delivered security close to users." },
        { id: "B", text: "A single on-premises firewall for all users", rationale: "Requires backhauling." },
        { id: "C", text: "No security for remote users", rationale: "Insecure." },
        { id: "D", text: "A hardware firewall at each user's home", rationale: "Impractical." },
      ],
      answer: "A", explanation: "GlobalProtect or agentless access connects users.", reference: REF,
    },
    {
      id: "pnsp-06", domain: "d2", objective: "2.4 Panorama and SCM", difficulty: "intermediate",
      question: "What is the main purpose of Panorama and Strata Cloud Manager?",
      options: [
        { id: "A", text: "Centralised management of policies, configuration and logs across many firewalls and SASE", rationale: "Correct." },
        { id: "B", text: "Inspecting traffic directly", rationale: "Firewalls inspect traffic." },
        { id: "C", text: "Replacing User-ID", rationale: "Not their role." },
        { id: "D", text: "Acting as a VPN client", rationale: "Not their role." },
      ],
      answer: "A", explanation: "Use templates and device groups for consistency.", reference: REF,
    },
    {
      id: "pnsp-07", domain: "d3", objective: "3.2 CDSS components", difficulty: "intermediate",
      question: "Which service analyses unknown files to detect new malware?",
      options: [
        { id: "A", text: "Advanced WildFire", rationale: "Correct. It analyses unknown files and shares verdicts." },
        { id: "B", text: "SD-WAN", rationale: "Connectivity." },
        { id: "C", text: "NAT", rationale: "Address translation." },
        { id: "D", text: "Panorama", rationale: "Management." },
      ],
      answer: "A", explanation: "Other CDSS cover URL filtering, DNS and threat prevention.", reference: REF,
    },
    {
      id: "pnsp-08", domain: "d3", objective: "3.6 AI-related security risks", difficulty: "advanced",
      question: "Employees paste confidential data into public generative AI tools. Which control addresses this best?",
      options: [
        { id: "A", text: "Visibility into AI app usage combined with data loss prevention policies", rationale: "Correct. Know which AI apps are used and stop sensitive data leaving." },
        { id: "B", text: "Blocking all web traffic", rationale: "Too broad." },
        { id: "C", text: "A faster internet link", rationale: "Not a control." },
        { id: "D", text: "Disabling logging", rationale: "Removes visibility." },
      ],
      answer: "A", explanation: "Policies can allow sanctioned AI apps and restrict others.", reference: REF,
    },
    {
      id: "pnsp-09", domain: "d4", objective: "4.1 Maintenance of firewalls", difficulty: "intermediate",
      question: "Why should content updates such as Applications and Threats be scheduled?",
      options: [
        { id: "A", text: "To keep App-ID and threat signatures current without manual work", rationale: "Correct. New apps and threats appear constantly." },
        { id: "B", text: "To reset the configuration", rationale: "Updates do not reset configuration." },
        { id: "C", text: "To change admin passwords", rationale: "Not related." },
        { id: "D", text: "Because PAN-OS cannot run without daily reboots", rationale: "Not true." },
      ],
      answer: "A", explanation: "Use a threshold or review new App-IDs before they affect policy.", reference: REF,
    },
    {
      id: "pnsp-10", domain: "d5", objective: "5.2 IoT security", difficulty: "intermediate",
      question: "Unmanaged medical devices are on the network. What helps protect them?",
      options: [
        { id: "A", text: "IoT security that identifies devices and applies device-based policy", rationale: "Correct. Device-ID enables policies by device type." },
        { id: "B", text: "Installing endpoint agents on each device", rationale: "Often not possible on IoT devices." },
        { id: "C", text: "Ignoring them", rationale: "Leaves risk." },
        { id: "D", text: "Giving them admin access", rationale: "Increases risk." },
      ],
      answer: "A", explanation: "Segment devices and allow only needed traffic.", reference: REF,
    },
    {
      id: "pnsp-11", domain: "d5", objective: "5.3 Enterprise DLP and SaaS Security", difficulty: "intermediate",
      question: "Sensitive files are shared publicly from a sanctioned SaaS app. Which capability detects this?",
      options: [
        { id: "A", text: "SaaS Security with API-based scanning and DLP", rationale: "Correct. It inspects data at rest in SaaS apps." },
        { id: "B", text: "NAT", rationale: "Not related." },
        { id: "C", text: "A static route", rationale: "Not related." },
        { id: "D", text: "An HA link", rationale: "Not related." },
      ],
      answer: "A", explanation: "Inline controls cover data in motion.", reference: REF,
    },
    {
      id: "pnsp-12", domain: "d6", objective: "6.2 Remote user connectivity", difficulty: "foundation",
      question: "Which component connects a managed laptop to Prisma Access or a firewall gateway?",
      options: [
        { id: "A", text: "The GlobalProtect app", rationale: "Correct. It establishes the secure connection." },
        { id: "B", text: "WildFire", rationale: "Malware analysis." },
        { id: "C", text: "Policy Optimizer", rationale: "Rule analysis." },
        { id: "D", text: "Device groups", rationale: "Management structure." },
      ],
      answer: "A", explanation: "Always-on mode keeps users protected everywhere.", reference: REF,
    },
  ],
};
