import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free AZ-140 sample questions: ORIGINAL questions written by CertRamp against the published skills
 * outline. Not real exam content.
 */
const REF = { label: "Microsoft Learn: AZ-140 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-140" };

export const az140Questions: PracticeQuestionSet = {
  slug: "az-140",
  intro:
    "12 original AZ-140 (Azure Virtual Desktop) practice questions across the four skill areas, weighted towards infrastructure like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "AZ-140 Practice Questions (2026): Azure Virtual Desktop",
    description: "12 free, original AZ-140 practice questions on host pools, FSLogix, identity, app delivery, autoscale and monitoring.",
  },
  questions: [
    {
      id: "az140-01", domain: "d1", objective: "Plan host pools", difficulty: "foundation",
      question: "Call centre staff use the same apps, and any free session host is fine for them. Which host pool type fits best?",
      options: [
        { id: "A", text: "A pooled host pool", rationale: "Correct. Many users share session hosts, which is cost-efficient." },
        { id: "B", text: "A personal host pool with one VM per user", rationale: "More expensive and not needed." },
        { id: "C", text: "No host pool, only a workspace", rationale: "Session hosts live in host pools." },
        { id: "D", text: "A separate subscription per user", rationale: "Not a host pool design." },
      ],
      answer: "A", explanation: "Personal pools suit users who need their own persistent desktop.", reference: REF,
    },
    {
      id: "az140-02", domain: "d1", objective: "Implement storage for profiles", difficulty: "intermediate",
      question: "Users in a pooled host pool must keep their settings between sessions on different hosts. What should be set up?",
      options: [
        { id: "A", text: "FSLogix profile containers stored on an SMB share such as Azure Files", rationale: "Correct. Profiles follow the user across session hosts." },
        { id: "B", text: "Local profiles on each session host", rationale: "Lost when the user lands on another host." },
        { id: "C", text: "A larger OS disk", rationale: "Does not move profiles." },
        { id: "D", text: "A new host pool per user", rationale: "Not needed." },
      ],
      answer: "A", explanation: "Profile storage performance and permissions matter at sign-in.", reference: REF,
    },
    {
      id: "az140-03", domain: "d1", objective: "Manage session host images", difficulty: "intermediate",
      question: "All session hosts should start from the same patched image with the company's apps installed. What helps most?",
      options: [
        { id: "A", text: "Build a golden image and store versions in an Azure Compute Gallery", rationale: "Correct. Versioned images make host deployment consistent." },
        { id: "B", text: "Install apps by hand on each new host", rationale: "Slow and inconsistent." },
        { id: "C", text: "Copy one host's disk with no versioning", rationale: "Hard to manage and roll back." },
        { id: "D", text: "Skip updates on session hosts", rationale: "Insecure." },
      ],
      answer: "A", explanation: "Image management is part of the infrastructure area.", reference: REF,
    },
    {
      id: "az140-04", domain: "d1", objective: "Configure networking", difficulty: "advanced",
      question: "Session hosts must reach on-premises file servers. What is required?",
      options: [
        { id: "A", text: "Connectivity from the session host virtual network to on-premises, such as VPN or ExpressRoute, with DNS that resolves on-premises names", rationale: "Correct. Network path and name resolution are both needed." },
        { id: "B", text: "A public IP on every session host", rationale: "Increases exposure and does not reach private networks." },
        { id: "C", text: "A larger VM size", rationale: "Not about connectivity." },
        { id: "D", text: "A new workspace", rationale: "Workspaces do not provide network connectivity." },
      ],
      answer: "A", explanation: "Plan networking and DNS before deploying hosts.", reference: REF,
    },
    {
      id: "az140-05", domain: "d2", objective: "Plan and implement identity", difficulty: "intermediate",
      question: "Users must sign in to Azure Virtual Desktop only from compliant devices and with MFA. What enforces this?",
      options: [
        { id: "A", text: "A Conditional Access policy in Microsoft Entra ID targeting Azure Virtual Desktop", rationale: "Correct. Conditional Access controls sign-in conditions." },
        { id: "B", text: "A Network Security Group", rationale: "Controls traffic, not sign-in conditions." },
        { id: "C", text: "FSLogix", rationale: "Profile management." },
        { id: "D", text: "A scaling plan", rationale: "Controls capacity." },
      ],
      answer: "A", explanation: "Identity controls belong in Entra ID.", reference: REF,
    },
    {
      id: "az140-06", domain: "d2", objective: "Manage access with RBAC", difficulty: "intermediate",
      question: "A help desk team must log off and message users in a host pool but must not change its configuration. What should you assign?",
      options: [
        { id: "A", text: "A built-in Azure Virtual Desktop role for session management on that host pool", rationale: "Correct. Least-privilege RBAC for the task." },
        { id: "B", text: "Owner on the subscription", rationale: "Far too broad." },
        { id: "C", text: "Contributor on the resource group", rationale: "Allows configuration changes." },
        { id: "D", text: "No role; share an admin account", rationale: "Never share accounts." },
      ],
      answer: "A", explanation: "Use built-in roles scoped to the resource.", reference: REF,
    },
    {
      id: "az140-07", domain: "d3", objective: "Deliver applications", difficulty: "foundation",
      question: "Users need only one line-of-business app, not a full desktop. What should you publish?",
      options: [
        { id: "A", text: "A RemoteApp application group with that app", rationale: "Correct. Users get just the app window." },
        { id: "B", text: "A personal desktop for each user", rationale: "More than needed." },
        { id: "C", text: "A new subscription", rationale: "Not related." },
        { id: "D", text: "A storage account", rationale: "Not an app delivery method." },
      ],
      answer: "A", explanation: "Desktop and RemoteApp groups deliver different experiences.", reference: REF,
    },
    {
      id: "az140-08", domain: "d3", objective: "Implement app attach", difficulty: "advanced",
      question: "Apps should be added to session hosts without baking them into the image. Which approach fits?",
      options: [
        { id: "A", text: "App attach (MSIX app attach) to attach application packages dynamically", rationale: "Correct. Apps are separated from the image." },
        { id: "B", text: "Rebuild the image for every app change", rationale: "Slow." },
        { id: "C", text: "Ask users to install apps themselves", rationale: "Uncontrolled." },
        { id: "D", text: "Use FSLogix to store apps in user profiles", rationale: "Profiles are for user data and settings." },
      ],
      answer: "A", explanation: "Separating apps from images simplifies updates.", reference: REF,
    },
    {
      id: "az140-09", domain: "d3", objective: "Configure user environment settings", difficulty: "intermediate",
      question: "Users must be able to redirect their local printers and clipboard but not local drives. Where is this set?",
      options: [
        { id: "A", text: "In the host pool's RDP properties", rationale: "Correct. RDP properties control device redirections." },
        { id: "B", text: "In the storage account firewall", rationale: "Not related." },
        { id: "C", text: "In the Azure subscription name", rationale: "Not a setting." },
        { id: "D", text: "In the session host's VM size", rationale: "Not related." },
      ],
      answer: "A", explanation: "Redirection choices balance usability and data protection.", reference: REF,
    },
    {
      id: "az140-10", domain: "d4", objective: "Optimise cost with autoscale", difficulty: "intermediate",
      question: "Session hosts run all night with nobody connected. What reduces cost automatically?",
      options: [
        { id: "A", text: "A scaling plan (autoscale) that powers hosts down outside working hours", rationale: "Correct. Capacity follows demand." },
        { id: "B", text: "Larger VMs", rationale: "More cost." },
        { id: "C", text: "Disabling monitoring", rationale: "Does not stop VM cost." },
        { id: "D", text: "More host pools", rationale: "More cost." },
      ],
      answer: "A", explanation: "Start VM on connect helps for personal pools.", reference: REF,
    },
    {
      id: "az140-11", domain: "d4", objective: "Monitor Azure Virtual Desktop", difficulty: "intermediate",
      question: "Where can an administrator see connection performance and errors across host pools?",
      options: [
        { id: "A", text: "Azure Virtual Desktop Insights in Azure Monitor", rationale: "Correct. Built-in workbooks for AVD diagnostics." },
        { id: "B", text: "The Azure pricing calculator", rationale: "Estimates cost." },
        { id: "C", text: "Microsoft Entra sign-in logs only", rationale: "Shows sign-ins, not session performance." },
        { id: "D", text: "The FSLogix registry key", rationale: "Configuration, not monitoring." },
      ],
      answer: "A", explanation: "Send diagnostics to a Log Analytics workspace.", reference: REF,
    },
    {
      id: "az140-12", domain: "d4", objective: "Maintain session hosts", difficulty: "advanced",
      question: "Session hosts must be updated without kicking users out mid-session. What is a sound approach?",
      options: [
        { id: "A", text: "Put hosts into drain mode so no new sessions start, update them when empty, then return them", rationale: "Correct. Drain mode prevents new sessions while existing ones finish." },
        { id: "B", text: "Restart all hosts at noon", rationale: "Disconnects users." },
        { id: "C", text: "Never update session hosts", rationale: "Insecure." },
        { id: "D", text: "Delete the host pool", rationale: "Destructive." },
      ],
      answer: "A", explanation: "Plan maintenance around user sessions.", reference: REF,
    },
  ],
};
