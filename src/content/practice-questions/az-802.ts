import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AZ-802 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: AZ-802 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802" };

export const az802Questions: PracticeQuestionSet = {
  slug: "az-802",
  intro:
    "12 original AZ-802 (Administering Windows Server) practice questions across the seven skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AZ-802 Practice Questions (2026): Windows Server",
    description: "12 free, original AZ-802 practice questions on AD DS, Group Policy, Azure Arc, Hyper-V, DNS, Azure Files, security and troubleshooting.",
  },
  questions: [
    {
      id: "az802-01", domain: "d1", objective: "Deploy and manage domain controllers", difficulty: "intermediate",
      question: "A branch office has poor physical security but needs local authentication. What should you deploy?",
      options: [
        { id: "A", text: "A read-only domain controller (RODC)", rationale: "Correct. It holds no writable copy and caches only allowed passwords." },
        { id: "B", text: "A writable domain controller", rationale: "Higher risk if stolen." },
        { id: "C", text: "No domain controller", rationale: "Authentication would depend on the WAN." },
        { id: "D", text: "A standalone server", rationale: "No domain authentication." },
      ],
      answer: "A", explanation: "Control cached credentials with the password replication policy.", reference: REF,
    },
    {
      id: "az802-02", domain: "d1", objective: "Manage multi-site environments", difficulty: "intermediate",
      question: "Clients in a branch authenticate against a domain controller at headquarters even though a local DC exists. What should you check?",
      options: [
        { id: "A", text: "That an AD DS site and subnet are defined for the branch and the DC is in that site", rationale: "Correct. Clients find DCs by site." },
        { id: "B", text: "The DC's screen resolution", rationale: "Not related." },
        { id: "C", text: "The forest functional level only", rationale: "Not about locating DCs." },
        { id: "D", text: "The DHCP lease time", rationale: "Not about site assignment." },
      ],
      answer: "A", explanation: "Site links control replication between sites.", reference: REF,
    },
    {
      id: "az802-03", domain: "d1", objective: "Manage Group Policy", difficulty: "advanced",
      question: "A domain-linked GPO and an OU-linked GPO set the same setting differently. Neither is enforced. Which wins for computers in the OU?",
      options: [
        { id: "A", text: "The OU-linked GPO", rationale: "Correct. GPOs closer to the object are applied later and win." },
        { id: "B", text: "The domain-linked GPO", rationale: "Applied earlier and overwritten." },
        { id: "C", text: "Neither; the setting is ignored", rationale: "One applies." },
        { id: "D", text: "The local policy", rationale: "Applied first." },
      ],
      answer: "A", explanation: "Order: local, site, domain, OU, unless enforced or blocked.", reference: REF,
    },
    {
      id: "az802-04", domain: "d2", objective: "Manage servers with Azure services", difficulty: "intermediate",
      question: "On-premises servers should appear in Azure for policy, monitoring and update management. What do you do first?",
      options: [
        { id: "A", text: "Onboard them to Azure Arc", rationale: "Correct. Arc projects them as Azure resources." },
        { id: "B", text: "Migrate them to Azure VMs", rationale: "Not required." },
        { id: "C", text: "Open RDP to the internet", rationale: "Insecure." },
        { id: "D", text: "Install Hyper-V", rationale: "Not related." },
      ],
      answer: "A", explanation: "Then use Azure Monitor and Azure Update Manager.", reference: REF,
    },
    {
      id: "az802-05", domain: "d3", objective: "Manage Hyper-V and guest VMs", difficulty: "intermediate",
      question: "You want to run Hyper-V inside a VM for a lab. What must be enabled?",
      options: [
        { id: "A", text: "Nested virtualization on the VM", rationale: "Correct. It exposes virtualization extensions to the guest." },
        { id: "B", text: "Dynamic memory only", rationale: "Not sufficient." },
        { id: "C", text: "A checkpoint", rationale: "Not related." },
        { id: "D", text: "A private switch", rationale: "Networking, not virtualization." },
      ],
      answer: "A", explanation: "Nested VMs also need suitable networking, such as MAC address spoofing.", reference: REF,
    },
    {
      id: "az802-06", domain: "d4", objective: "Implement hybrid name resolution", difficulty: "advanced",
      question: "On-premises clients must resolve names of resources in a private Azure DNS zone. What fits best?",
      options: [
        { id: "A", text: "Conditional forwarders on-premises pointing to an Azure DNS Private Resolver inbound endpoint", rationale: "Correct. Queries for the zone reach Azure." },
        { id: "B", text: "Hosts files on every client", rationale: "Hard to maintain." },
        { id: "C", text: "Public DNS records for private IPs", rationale: "Exposes internal names." },
        { id: "D", text: "Disabling DNS", rationale: "Breaks resolution." },
      ],
      answer: "A", explanation: "Use an outbound endpoint for the reverse direction.", reference: REF,
    },
    {
      id: "az802-07", domain: "d5", objective: "Configure and manage Azure Files", difficulty: "intermediate",
      question: "Branch file servers should keep frequently used files locally while the full data set lives in Azure. What fits?",
      options: [
        { id: "A", text: "Azure File Sync with cloud tiering", rationale: "Correct. Hot files stay local; cold files are tiered to Azure Files." },
        { id: "B", text: "Copying files nightly with robocopy", rationale: "No tiering or sync." },
        { id: "C", text: "A larger local disk", rationale: "Not hybrid." },
        { id: "D", text: "DFS Namespaces only", rationale: "Provides a namespace, not cloud tiering." },
      ],
      answer: "A", explanation: "A sync group links the cloud share to server endpoints.", reference: REF,
    },
    {
      id: "az802-08", domain: "d5", objective: "Configure Windows Server storage", difficulty: "intermediate",
      question: "A file server stores many similar files and is running out of space. Which feature can reduce space usage on the volume?",
      options: [
        { id: "A", text: "Data Deduplication", rationale: "Correct. It stores duplicate chunks once." },
        { id: "B", text: "BitLocker", rationale: "Encrypts, does not save space." },
        { id: "C", text: "Shadow copies", rationale: "Use extra space." },
        { id: "D", text: "NTFS permissions", rationale: "Access control." },
      ],
      answer: "A", explanation: "Choose the usage type that fits the workload.", reference: REF,
    },
    {
      id: "az802-09", domain: "d6", objective: "Secure AD DS", difficulty: "advanced",
      question: "Each domain-joined computer has the same local administrator password. What reduces this risk?",
      options: [
        { id: "A", text: "Windows LAPS to manage unique, rotated local admin passwords", rationale: "Correct. Stops lateral movement with one shared password." },
        { id: "B", text: "A longer shared password", rationale: "Still shared." },
        { id: "C", text: "Disabling Group Policy", rationale: "Removes control." },
        { id: "D", text: "Adding users to Domain Admins", rationale: "Increases risk." },
      ],
      answer: "A", explanation: "Protected Users and tiered admin models help further.", reference: REF,
    },
    {
      id: "az802-10", domain: "d6", objective: "Secure the Windows Server OS", difficulty: "intermediate",
      question: "Which tool helps assess and harden security settings on Windows Server across hybrid machines?",
      options: [
        { id: "A", text: "Microsoft Defender for Cloud with security recommendations", rationale: "Correct. It assesses configuration and suggests fixes." },
        { id: "B", text: "Task Manager", rationale: "Not security assessment." },
        { id: "C", text: "Disk Management", rationale: "Not security." },
        { id: "D", text: "Notepad", rationale: "Not a tool for this." },
      ],
      answer: "A", explanation: "Security baselines can also be applied via Group Policy.", reference: REF,
    },
    {
      id: "az802-11", domain: "d7", objective: "Troubleshoot Active Directory", difficulty: "intermediate",
      question: "Changes made on one domain controller do not appear on another. What should you check first?",
      options: [
        { id: "A", text: "AD replication status, for example with repadmin /replsummary", rationale: "Correct. It shows failing replication partners." },
        { id: "B", text: "The printer queue", rationale: "Not related." },
        { id: "C", text: "The screen saver policy", rationale: "Not related." },
        { id: "D", text: "The disk defragmentation schedule", rationale: "Not related." },
      ],
      answer: "A", explanation: "DNS problems are a common cause of replication failures.", reference: REF,
    },
    {
      id: "az802-12", domain: "d7", objective: "Monitor with Windows Server tools and Azure", difficulty: "foundation",
      question: "You want alerts when free disk space on many hybrid servers falls below 10%. What fits best?",
      options: [
        { id: "A", text: "Azure Monitor with data collection from the servers and an alert rule", rationale: "Correct. Central monitoring and alerting." },
        { id: "B", text: "Checking each server by hand weekly", rationale: "Slow and unreliable." },
        { id: "C", text: "Event Viewer on one server", rationale: "Not central." },
        { id: "D", text: "Disabling logging", rationale: "Removes the signal." },
      ],
      answer: "A", explanation: "Performance Monitor helps with local deep dives.", reference: REF,
    },
  ],
};
