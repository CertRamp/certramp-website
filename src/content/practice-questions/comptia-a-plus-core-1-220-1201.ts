import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CompTIA A+ Core 1 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "CompTIA: A+ Core 1 (V15)",
  url: "https://www.comptia.org/en-us/certifications/a/core-1-v15/",
};

export const comptiaAPlusCore1Questions: PracticeQuestionSet = {
  slug: "comptia-a-plus-core-1-220-1201",
  intro:
    "12 original A+ Core 1 (220-1201) practice questions across the five domains, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CompTIA A+ Core 1 220-1201 Practice Questions (2026)",
    description:
      "12 free, original A+ Core 1 practice questions on mobile devices, networking, hardware, virtualization and troubleshooting, each fully explained.",
  },
  questions: [
    {
      id: "a1201-01",
      domain: "d1",
      objective: "Mobile devices",
      difficulty: "foundation",
      question:
        "A user's smartphone battery drains very quickly after installing several new apps. What should the technician check first?",
      options: [
        {
          id: "A",
          text: "Buy a new charger",
          rationale: "The problem is consumption, not charging.",
        },
        {
          id: "B",
          text: "Replace the screen",
          rationale: "The screen is not indicated as the cause.",
        },
        {
          id: "C",
          text: "Factory reset immediately",
          rationale: "A reset is a last resort and loses data.",
        },
        {
          id: "D",
          text: "Battery usage by app in the device settings",
          rationale:
            "Correct. Battery usage shows which apps consume the most power.",
        },
      ],
      answer: "D",
      explanation:
        "Background activity, location services and screen brightness are common causes of battery drain.",
      reference: REF,
    },
    {
      id: "a1201-02",
      domain: "d1",
      objective: "Mobile devices",
      difficulty: "intermediate",
      question:
        "A company wants to enforce passcodes and remotely wipe lost company phones. What should be used?",
      options: [
        {
          id: "A",
          text: "A Bluetooth headset",
          rationale: "This does not manage devices.",
        },
        {
          id: "B",
          text: "A screen protector",
          rationale: "This protects the glass only.",
        },
        {
          id: "C",
          text: "Mobile device management (MDM)",
          rationale: "Correct. MDM enforces policies and enables remote wipe.",
        },
        {
          id: "D",
          text: "A larger data plan",
          rationale: "Data plans do not provide security controls.",
        },
      ],
      answer: "C",
      explanation:
        "MDM can also deploy apps and separate work and personal data.",
      reference: REF,
    },
    {
      id: "a1201-03",
      domain: "d2",
      objective: "Networking",
      difficulty: "foundation",
      question: "Which port does HTTPS use by default?",
      options: [
        { id: "A", text: "80", rationale: "Port 80 is HTTP." },
        {
          id: "B",
          text: "443",
          rationale: "Correct. HTTPS uses TCP port 443.",
        },
        { id: "C", text: "22", rationale: "Port 22 is SSH." },
        { id: "D", text: "3389", rationale: "Port 3389 is RDP." },
      ],
      answer: "B",
      explanation:
        "Learn common ports together with their protocols and whether they are encrypted.",
      reference: REF,
    },
    {
      id: "a1201-04",
      domain: "d2",
      objective: "Networking",
      difficulty: "intermediate",
      question:
        "A computer receives the IP address 169.254.10.20. What does this indicate?",
      options: [
        {
          id: "A",
          text: "The computer has a static IP from the administrator",
          rationale: "Static addresses are normally not in this range.",
        },
        {
          id: "B",
          text: "The computer is connected to the internet correctly",
          rationale: "APIPA addresses cannot route to the internet.",
        },
        {
          id: "C",
          text: "The DNS server is too fast",
          rationale: "DNS speed is unrelated.",
        },
        {
          id: "D",
          text: "The computer could not reach a DHCP server and assigned itself an APIPA address",
          rationale: "Correct. 169.254.x.x is the automatic private IP range.",
        },
      ],
      answer: "D",
      explanation: "Check the cable or Wi-Fi connection and the DHCP server.",
      reference: REF,
    },
    {
      id: "a1201-05",
      domain: "d2",
      objective: "Networking",
      difficulty: "intermediate",
      question:
        "Which service translates domain names such as example.com into IP addresses?",
      options: [
        {
          id: "A",
          text: "DNS",
          rationale: "Correct. DNS resolves names to IP addresses.",
        },
        { id: "B", text: "DHCP", rationale: "DHCP assigns IP addresses." },
        { id: "C", text: "SMTP", rationale: "SMTP sends email." },
        { id: "D", text: "SNMP", rationale: "SNMP monitors network devices." },
      ],
      answer: "A",
      explanation: "If browsing by IP works but names fail, suspect DNS.",
      reference: REF,
    },
    {
      id: "a1201-06",
      domain: "d3",
      objective: "Hardware",
      difficulty: "foundation",
      question:
        "A user wants to add RAM to a laptop. Which memory form factor is typical for laptops?",
      options: [
        { id: "A", text: "DIMM", rationale: "DIMMs are used in desktops." },
        {
          id: "B",
          text: "SODIMM",
          rationale:
            "Correct. SODIMMs are the smaller modules used in laptops.",
        },
        { id: "C", text: "PCIe", rationale: "PCIe is an expansion bus." },
        { id: "D", text: "SATA", rationale: "SATA is a storage interface." },
      ],
      answer: "B",
      explanation:
        "Also match the DDR generation supported by the motherboard.",
      reference: REF,
    },
    {
      id: "a1201-07",
      domain: "d3",
      objective: "Hardware",
      difficulty: "intermediate",
      question:
        "A video editor needs the fastest storage for large files in a modern desktop. Which option fits best?",
      options: [
        {
          id: "A",
          text: "A 5,400 rpm hard disk",
          rationale: "Spinning disks are much slower.",
        },
        {
          id: "B",
          text: "A USB 2.0 flash drive",
          rationale: "USB 2.0 is slow.",
        },
        {
          id: "C",
          text: "An NVMe SSD in an M.2 slot",
          rationale:
            "Correct. NVMe SSDs use PCIe lanes and are much faster than SATA.",
        },
        {
          id: "D",
          text: "An optical drive",
          rationale: "Optical drives are slow and not used for editing.",
        },
      ],
      answer: "C",
      explanation: "Check whether the M.2 slot supports NVMe or only SATA.",
      reference: REF,
    },
    {
      id: "a1201-08",
      domain: "d3",
      objective: "Hardware",
      difficulty: "foundation",
      question:
        "Which RAID level mirrors data across two drives for redundancy?",
      options: [
        {
          id: "A",
          text: "RAID 1",
          rationale: "Correct. RAID 1 mirrors data across two drives.",
        },
        {
          id: "B",
          text: "RAID 0",
          rationale: "RAID 0 stripes data without redundancy.",
        },
        {
          id: "C",
          text: "RAID 5 with one drive",
          rationale: "RAID 5 needs at least three drives.",
        },
        {
          id: "D",
          text: "JBOD",
          rationale: "JBOD combines drives without redundancy.",
        },
      ],
      answer: "A",
      explanation:
        "RAID is not a backup; it protects against drive failure, not deletion.",
      reference: REF,
    },
    {
      id: "a1201-09",
      domain: "d4",
      objective: "Virtualization and cloud computing",
      difficulty: "intermediate",
      question:
        "A company pays for email and office applications delivered over the internet, without managing servers or software. Which cloud model is this?",
      options: [
        {
          id: "A",
          text: "IaaS",
          rationale:
            "With IaaS the customer manages operating systems and applications.",
        },
        {
          id: "B",
          text: "PaaS",
          rationale: "PaaS provides a platform for developers.",
        },
        {
          id: "C",
          text: "On-premises",
          rationale: "On-premises means the company runs everything itself.",
        },
        {
          id: "D",
          text: "SaaS",
          rationale:
            "Correct. Software as a service delivers ready-to-use applications.",
        },
      ],
      answer: "D",
      explanation:
        "Responsibility for the customer decreases from IaaS to PaaS to SaaS.",
      reference: REF,
    },
    {
      id: "a1201-10",
      domain: "d5",
      objective: "Hardware and network troubleshooting",
      difficulty: "foundation",
      question:
        "According to CompTIA's troubleshooting methodology, what is the first step?",
      options: [
        {
          id: "A",
          text: "Identify the problem",
          rationale:
            "Correct. Gather information from the user and the system first.",
        },
        {
          id: "B",
          text: "Implement the solution",
          rationale: "This comes later.",
        },
        {
          id: "C",
          text: "Document findings",
          rationale: "Documentation is the last step.",
        },
        {
          id: "D",
          text: "Establish a plan of action",
          rationale: "Planning follows establishing and testing a theory.",
        },
      ],
      answer: "A",
      explanation:
        "The steps are: identify the problem, establish a theory, test it, plan and implement, verify functionality, document.",
      reference: REF,
    },
    {
      id: "a1201-11",
      domain: "d5",
      objective: "Hardware and network troubleshooting",
      difficulty: "intermediate",
      question:
        "A desktop powers on, fans spin, but nothing appears on the screen and it beeps several times. What is the most likely area to check first?",
      options: [
        {
          id: "A",
          text: "The keyboard layout",
          rationale: "Keyboard settings do not cause POST beeps.",
        },
        {
          id: "B",
          text: "RAM seating or failure",
          rationale:
            "Correct. Beep codes during POST often point to memory problems.",
        },
        {
          id: "C",
          text: "The browser cache",
          rationale: "The operating system has not started yet.",
        },
        {
          id: "D",
          text: "The email client",
          rationale: "Software is not running yet.",
        },
      ],
      answer: "B",
      explanation:
        "Beep codes vary by firmware vendor; check the motherboard documentation.",
      reference: REF,
    },
    {
      id: "a1201-12",
      domain: "d5",
      objective: "Hardware and network troubleshooting",
      difficulty: "intermediate",
      question:
        "Users in one office report slow Wi-Fi, and a scan shows many neighboring networks on the same 2.4 GHz channel. What should the technician do?",
      options: [
        {
          id: "A",
          text: "Replace all laptops",
          rationale: "The laptops are not the cause.",
        },
        {
          id: "B",
          text: "Disable encryption",
          rationale: "Encryption does not cause this and should stay on.",
        },
        {
          id: "C",
          text: "Change to a less congested channel or use 5 GHz",
          rationale:
            "Correct. Interference from overlapping channels reduces performance.",
        },
        {
          id: "D",
          text: "Lower the router's admin password length",
          rationale: "Passwords do not affect speed.",
        },
      ],
      answer: "C",
      explanation:
        "On 2.4 GHz, channels 1, 6 and 11 do not overlap in most regions.",
      reference: REF,
    },
  ],
};
