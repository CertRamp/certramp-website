import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Palo Alto Networks NGFW Engineer sample questions: ORIGINAL questions written by CertRamp against
 * the published datasheet. Not real exam content.
 */
const REF = {
  label: "Palo Alto Networks: NGFW Engineer datasheet (PDF)",
  url: "https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/datasheets/education/ngfw-engineer-datasheet.pdf",
};

export const paloAltoNgfwEngineerQuestions: PracticeQuestionSet = {
  slug: "palo-alto-ngfw-engineer",
  intro:
    "12 original Palo Alto Networks NGFW Engineer practice questions across the three domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Palo Alto NGFW Engineer Practice Questions (2026)",
    description: "12 free, original Palo Alto NGFW Engineer practice questions on zones, HA, GlobalProtect, User-ID, certificates, logging and automation.",
  },
  questions: [
    {
      id: "pngfw-01", domain: "d1", objective: "Configure zones", difficulty: "foundation",
      question: "On a PAN-OS firewall, what must an interface have before security policy can control its traffic?",
      options: [
        { id: "A", text: "It must be assigned to a security zone", rationale: "Correct. Policy is written between zones." },
        { id: "B", text: "It must have a public IP", rationale: "Not required." },
        { id: "C", text: "It must be a tunnel interface", rationale: "Any interface type can be zoned." },
        { id: "D", text: "It must be in HA mode", rationale: "Not related." },
      ],
      answer: "A", explanation: "Zones group interfaces with the same trust level.", reference: REF,
    },
    {
      id: "pngfw-02", domain: "d1", objective: "Configure interfaces", difficulty: "intermediate",
      question: "A firewall must inspect traffic between two network segments without changing IP addressing or routing. Which interface type fits?",
      options: [
        { id: "A", text: "Virtual wire", rationale: "Correct. Bumps in the wire with no Layer 2 or 3 changes." },
        { id: "B", text: "Layer 3", rationale: "Requires IP addressing and routing." },
        { id: "C", text: "Loopback", rationale: "Used for services, not transit." },
        { id: "D", text: "Management interface", rationale: "Not for data traffic." },
      ],
      answer: "A", explanation: "Virtual wire still allows App-ID and threat prevention.", reference: REF,
    },
    {
      id: "pngfw-03", domain: "d1", objective: "Configure high availability", difficulty: "advanced",
      question: "In an active/passive HA pair, what triggers a failover when an upstream link goes down?",
      options: [
        { id: "A", text: "Link monitoring configured for that interface", rationale: "Correct. A monitored link failure can trigger failover." },
        { id: "B", text: "A change of the hostname", rationale: "Not a failover trigger." },
        { id: "C", text: "A new security rule", rationale: "Not a trigger." },
        { id: "D", text: "Nothing; failover is manual only", rationale: "HA supports automatic failover." },
      ],
      answer: "A", explanation: "Path monitoring checks reachability of remote IPs.", reference: REF,
    },
    {
      id: "pngfw-04", domain: "d1", objective: "Configure GlobalProtect", difficulty: "intermediate",
      question: "In GlobalProtect, which component gives the agent its configuration and list of gateways?",
      options: [
        { id: "A", text: "The portal", rationale: "Correct. The portal delivers agent configuration." },
        { id: "B", text: "The gateway", rationale: "Gateways terminate tunnels and enforce policy." },
        { id: "C", text: "The log collector", rationale: "Stores logs." },
        { id: "D", text: "The HA link", rationale: "Synchronises HA peers." },
      ],
      answer: "A", explanation: "One firewall can host both portal and gateway.", reference: REF,
    },
    {
      id: "pngfw-05", domain: "d1", objective: "Configure tunnels", difficulty: "intermediate",
      question: "A site-to-site IPsec VPN is down. Phase 1 never completes. What should you check first?",
      options: [
        { id: "A", text: "IKE gateway settings such as peer address, pre-shared key or certificate, and IKE crypto profile", rationale: "Correct. Phase 1 is IKE negotiation." },
        { id: "B", text: "The URL filtering profile", rationale: "Not related to IKE." },
        { id: "C", text: "The ACC dashboard layout", rationale: "Not related." },
        { id: "D", text: "The admin password", rationale: "Not related." },
      ],
      answer: "A", explanation: "Phase 2 issues point to IPsec crypto profiles and proxy IDs instead.", reference: REF,
    },
    {
      id: "pngfw-06", domain: "d2", objective: "Implement authentication sequences", difficulty: "intermediate",
      question: "Admins should authenticate against RADIUS, and fall back to local accounts if RADIUS is unreachable. What do you configure?",
      options: [
        { id: "A", text: "An authentication sequence with the RADIUS profile first and the local profile second", rationale: "Correct. Sequences try profiles in order." },
        { id: "B", text: "Two separate management interfaces", rationale: "Not related." },
        { id: "C", text: "A security rule allowing RADIUS", rationale: "Does not define fallback." },
        { id: "D", text: "A certificate profile only", rationale: "Not a fallback mechanism." },
      ],
      answer: "A", explanation: "Admin roles then control what each admin can do.", reference: REF,
    },
    {
      id: "pngfw-07", domain: "d2", objective: "Configure virtual systems", difficulty: "advanced",
      question: "Two business units need separate firewall policies and administrators on one physical firewall. What fits best?",
      options: [
        { id: "A", text: "Virtual systems (VSYS), one per business unit", rationale: "Correct. VSYS separate policy, zones and admin scope." },
        { id: "B", text: "One shared rulebase with comments", rationale: "No separation." },
        { id: "C", text: "Two HA pairs", rationale: "Requires more hardware." },
        { id: "D", text: "Different log forwarding profiles", rationale: "Does not separate policy." },
      ],
      answer: "A", explanation: "Shared gateways can let VSYS share an external interface.", reference: REF,
    },
    {
      id: "pngfw-08", domain: "d2", objective: "Configure certificates", difficulty: "intermediate",
      question: "Users get certificate warnings after SSL forward-proxy decryption is enabled. What is the usual fix?",
      options: [
        { id: "A", text: "Deploy the firewall's forward-trust CA certificate to client trust stores", rationale: "Correct. Clients must trust the CA that re-signs sites." },
        { id: "B", text: "Disable all security rules", rationale: "Removes protection." },
        { id: "C", text: "Change the hostname", rationale: "Not related." },
        { id: "D", text: "Use a self-signed cert per website", rationale: "Not how forward proxy works." },
      ],
      answer: "A", explanation: "Use a forward-untrust certificate for sites with invalid certificates.", reference: REF,
    },
    {
      id: "pngfw-09", domain: "d2", objective: "Configure User-ID", difficulty: "intermediate",
      question: "Security rules should use directory groups instead of IP addresses. What is needed?",
      options: [
        { id: "A", text: "User-ID user mapping plus group mapping, for example via the Cloud Identity Engine", rationale: "Correct. The firewall must know users and their groups." },
        { id: "B", text: "Static NAT", rationale: "Not related." },
        { id: "C", text: "A virtual wire", rationale: "Not related." },
        { id: "D", text: "A bigger log quota", rationale: "Not related." },
      ],
      answer: "A", explanation: "Enable User-ID on the internal zones only.", reference: REF,
    },
    {
      id: "pngfw-10", domain: "d2", objective: "Implement PAN-OS software updates", difficulty: "advanced",
      question: "How should an HA pair be upgraded with minimal disruption?",
      options: [
        { id: "A", text: "Upgrade the passive peer first, fail over, then upgrade the other peer", rationale: "Correct. Traffic keeps flowing through one peer." },
        { id: "B", text: "Upgrade both peers at the same time", rationale: "Causes an outage." },
        { id: "C", text: "Skip content updates before the upgrade", rationale: "Content dependencies matter." },
        { id: "D", text: "Disable HA permanently", rationale: "Removes redundancy." },
      ],
      answer: "A", explanation: "Check the upgrade path and content version requirements first.", reference: REF,
    },
    {
      id: "pngfw-11", domain: "d3", objective: "Use APIs to automate deployment", difficulty: "intermediate",
      question: "Address objects for 200 new servers must be created on many firewalls. What is the most reliable method?",
      options: [
        { id: "A", text: "Automate with the PAN-OS API or a tool such as Terraform or Ansible", rationale: "Correct. Repeatable and less error-prone." },
        { id: "B", text: "Type them in the web UI one by one", rationale: "Slow and error-prone." },
        { id: "C", text: "Email the list to each admin", rationale: "Manual." },
        { id: "D", text: "Use a screenshot of the config", rationale: "Not deployable." },
      ],
      answer: "A", explanation: "Dynamic address groups can also reduce object changes.", reference: REF,
    },
    {
      id: "pngfw-12", domain: "d3", objective: "Build ACC dashboards and custom reports", difficulty: "foundation",
      question: "Management wants a weekly view of top applications and threats. Where do you build this?",
      options: [
        { id: "A", text: "ACC and custom or scheduled reports", rationale: "Correct. They summarise application and threat activity." },
        { id: "B", text: "The interface configuration page", rationale: "Not reporting." },
        { id: "C", text: "The HA dashboard", rationale: "HA status only." },
        { id: "D", text: "The certificate manager", rationale: "Not reporting." },
      ],
      answer: "A", explanation: "Centralised management can aggregate reports across firewalls.", reference: REF,
    },
  ],
};
