import type { ExamGuide } from "@/config/types";

/**
 * Palo Alto Networks Certified Next-Generation Firewall Engineer guide. Exam facts come from the verified
 * `exam` record in src/config/certifications.ts (datasheet dated November 2025, verified 2026-11-04).
 * Question count, duration and passing score are not in the record, so none are given.
 */
export const paloAltoNgfwEngineerGuide: ExamGuide = {
  slug: "palo-alto-ngfw-engineer",
  summary:
    "The Palo Alto Networks Certified Next-Generation Firewall Engineer exam tests whether you can configure and integrate PAN-OS firewalls: networking such as interfaces, zones, HA, routing, GlobalProtect and tunnels; device settings such as authentication, virtual systems, logging, updates, certificates and User-ID; and integration and automation. Networking and device settings are 40% each, integration and automation 20%.",
  whoFor: [
    "Network security engineers who deploy and run Palo Alto Networks NGFWs",
    "Holders of the Network Security Professional or Analyst certifications",
    "Consultants who integrate firewalls with cloud, Kubernetes and automation tools",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The datasheet (November 2025) has three domains: PAN-OS Networking Configuration (40%), PAN-OS Device Setting Configuration (40%) and Integration and Automation (20%).",
        "Networking covers interfaces, zones, high availability, routing, GlobalProtect and tunnels. Device settings cover authentication profiles and sequences, virtual systems, logging, PAN-OS updates, certificates, User-ID with the Cloud Identity Engine, and the web proxy. Integration covers deployment options, APIs, third-party tools such as Terraform and Ansible, centralised management, and ACC dashboards and reports.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "Registration is through Pearson VUE and the exam is in English. Palo Alto Networks states no formal prerequisites.",
        "Recommended experience is 2 to 3 years in IT security, including 2 years with Palo Alto Networks NGFW solutions, and the Network Security Professional and Network Security Analyst certifications. Check the official datasheet for the current number of questions and the time limit.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Build the basics in a lab", body: "Interfaces, zones, virtual routers, NAT and security policy on a PAN-OS VM." },
        { title: "Add HA and VPN", body: "Active/passive HA, IPsec tunnels and a GlobalProtect portal and gateway." },
        { title: "Configure the device", body: "Admin roles, authentication sequences, certificates, logging and software updates." },
        { title: "Identify users", body: "User-ID with on-premises agents and the Cloud Identity Engine, and group-based policy." },
        { title: "Automate and integrate", body: "XML and REST APIs, Terraform or Ansible, centralised management and ACC reports." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Focusing on security policy only; networking and device settings are 80% of the exam.",
        "Not practising HA failover conditions and synchronisation.",
        "Treating certificates as theory; they matter for GlobalProtect and decryption.",
        "Skipping automation, which is a fifth of the exam.",
        "Learning only one deployment type and ignoring virtual and cloud firewalls.",
      ],
    },
  ],
  faq: [
    { question: "What are the exam domains?", answer: "PAN-OS Networking Configuration 40%, PAN-OS Device Setting Configuration 40%, Integration and Automation 20%." },
    { question: "Are there prerequisites?", answer: "None stated. Palo Alto Networks recommends 2 to 3 years in IT security, including 2 years with its NGFWs." },
    { question: "Where do I register?", answer: "Through Pearson VUE." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Palo Alto Networks' published datasheet. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Palo Alto NGFW Engineer Exam Guide 2026",
    description: "Palo Alto Networks NGFW Engineer guide: three domains with weights, recommended experience, and a five-step study plan for PAN-OS.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
