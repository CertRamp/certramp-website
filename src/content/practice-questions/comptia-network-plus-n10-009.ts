import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CompTIA Network+ sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "CompTIA: Network+ (V9)",
  url: "https://www.comptia.org/en-us/certifications/network/",
};

export const comptiaNetworkPlusQuestions: PracticeQuestionSet = {
  slug: "comptia-network-plus-n10-009",
  intro:
    "12 original Network+ N10-009 practice questions across the five domains, weighted roughly like the real exam. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CompTIA Network+ N10-009 Practice Questions (2026)",
    description:
      "12 free, original Network+ practice questions on OSI, subnetting, VLANs, routing, wireless, security and troubleshooting, each fully explained.",
  },
  questions: [
    {
      id: "n10009-01",
      domain: "d1",
      objective: "Networking concepts",
      difficulty: "foundation",
      question:
        "At which OSI layer do switches forward frames based on MAC addresses?",
      options: [
        {
          id: "A",
          text: "Layer 1",
          rationale: "Layer 1 is the physical layer.",
        },
        {
          id: "B",
          text: "Layer 3",
          rationale: "Layer 3 is where routers forward packets by IP address.",
        },
        {
          id: "C",
          text: "Layer 2",
          rationale: "Correct. Switches operate at the data link layer.",
        },
        {
          id: "D",
          text: "Layer 7",
          rationale: "Layer 7 is the application layer.",
        },
      ],
      answer: "C",
      explanation: "Layer 3 switches can also route between VLANs.",
      reference: REF,
    },
    {
      id: "n10009-02",
      domain: "d1",
      objective: "Networking concepts",
      difficulty: "intermediate",
      question:
        "How many usable host addresses does a /26 IPv4 subnet provide?",
      options: [
        { id: "A", text: "126", rationale: "That is a /25." },
        {
          id: "B",
          text: "64",
          rationale: "This includes the network and broadcast addresses.",
        },
        { id: "C", text: "30", rationale: "That is a /27." },
        {
          id: "D",
          text: "62",
          rationale:
            "Correct. A /26 has 64 addresses, minus network and broadcast addresses.",
        },
      ],
      answer: "D",
      explanation: "Usable hosts = 2^(32 − prefix) − 2.",
      reference: REF,
    },
    {
      id: "n10009-03",
      domain: "d1",
      objective: "Networking concepts",
      difficulty: "foundation",
      question:
        "Which protocol provides reliable, connection-oriented delivery?",
      options: [
        { id: "A", text: "UDP", rationale: "UDP is connectionless." },
        { id: "B", text: "ICMP", rationale: "ICMP is used for diagnostics." },
        {
          id: "C",
          text: "TCP",
          rationale:
            "Correct. TCP uses handshakes, acknowledgments and retransmission.",
        },
        {
          id: "D",
          text: "ARP",
          rationale: "ARP resolves IP addresses to MAC addresses.",
        },
      ],
      answer: "C",
      explanation:
        "UDP is used where speed matters more than reliability, such as voice and video.",
      reference: REF,
    },
    {
      id: "n10009-04",
      domain: "d2",
      objective: "Network implementation",
      difficulty: "intermediate",
      question:
        "A company wants to separate guest traffic from employee traffic on the same switches. What should be configured?",
      options: [
        {
          id: "A",
          text: "A larger subnet mask for everyone",
          rationale: "This does not separate traffic.",
        },
        {
          id: "B",
          text: "Separate VLANs for guests and employees",
          rationale:
            "Correct. VLANs create separate broadcast domains on shared hardware.",
        },
        {
          id: "C",
          text: "A second DNS server",
          rationale: "DNS does not separate traffic.",
        },
        {
          id: "D",
          text: "Port mirroring",
          rationale: "Mirroring copies traffic for analysis.",
        },
      ],
      answer: "B",
      explanation:
        "Routing and ACLs between VLANs control what traffic may pass.",
      reference: REF,
    },
    {
      id: "n10009-05",
      domain: "d2",
      objective: "Network implementation",
      difficulty: "intermediate",
      question:
        "Two switches must carry traffic for multiple VLANs over a single link. What should the link be configured as?",
      options: [
        {
          id: "A",
          text: "An access port",
          rationale: "Access ports carry one VLAN.",
        },
        {
          id: "B",
          text: "A console port",
          rationale: "Console ports are for management.",
        },
        {
          id: "C",
          text: "A loopback interface",
          rationale: "Loopbacks are virtual interfaces.",
        },
        {
          id: "D",
          text: "A trunk port using 802.1Q tagging",
          rationale: "Correct. Trunks carry multiple VLANs with tags.",
        },
      ],
      answer: "D",
      explanation:
        "Make sure the native VLAN and allowed VLANs match on both ends.",
      reference: REF,
    },
    {
      id: "n10009-06",
      domain: "d3",
      objective: "Network operations",
      difficulty: "foundation",
      question:
        "Which protocol is commonly used to collect performance data and alerts from network devices?",
      options: [
        {
          id: "A",
          text: "SNMP",
          rationale: "Correct. SNMP monitors and manages network devices.",
        },
        { id: "B", text: "FTP", rationale: "FTP transfers files." },
        { id: "C", text: "POP3", rationale: "POP3 retrieves email." },
        {
          id: "D",
          text: "RDP",
          rationale: "RDP provides remote desktop access.",
        },
      ],
      answer: "A",
      explanation: "Use SNMPv3 for authentication and encryption.",
      reference: REF,
    },
    {
      id: "n10009-07",
      domain: "d3",
      objective: "Network operations",
      difficulty: "intermediate",
      question:
        "Why should network diagrams and configuration baselines be kept up to date?",
      options: [
        {
          id: "A",
          text: "They are only needed for audits once a year",
          rationale: "They are needed for daily operations too.",
        },
        {
          id: "B",
          text: "They help troubleshoot, plan changes and detect unauthorized changes",
          rationale:
            "Correct. Accurate documentation speeds up operations and change control.",
        },
        {
          id: "C",
          text: "They replace backups",
          rationale: "Documentation is not a backup.",
        },
        {
          id: "D",
          text: "They make the network faster",
          rationale: "Documentation does not change performance.",
        },
      ],
      answer: "B",
      explanation: "Baselines also help identify abnormal performance.",
      reference: REF,
    },
    {
      id: "n10009-08",
      domain: "d4",
      objective: "Network security",
      difficulty: "intermediate",
      question:
        "Which control limits which devices can connect to a switch port based on their MAC addresses?",
      options: [
        {
          id: "A",
          text: "Port security",
          rationale:
            "Correct. Port security restricts allowed MAC addresses on a port.",
        },
        { id: "B", text: "NAT", rationale: "NAT translates addresses." },
        { id: "C", text: "QoS", rationale: "QoS prioritizes traffic." },
        {
          id: "D",
          text: "DHCP relay",
          rationale: "DHCP relay forwards DHCP requests.",
        },
      ],
      answer: "A",
      explanation:
        "802.1X provides stronger, authentication-based network access control.",
      reference: REF,
    },
    {
      id: "n10009-09",
      domain: "d4",
      objective: "Network security",
      difficulty: "foundation",
      question:
        "Which wireless security protocol should be used on a new access point?",
      options: [
        { id: "A", text: "WEP", rationale: "WEP is broken." },
        {
          id: "B",
          text: "WPA (TKIP)",
          rationale: "WPA with TKIP is outdated.",
        },
        {
          id: "C",
          text: "WPA3",
          rationale: "Correct. WPA3 is the current, strongest option.",
        },
        {
          id: "D",
          text: "Open network",
          rationale: "An open network has no encryption.",
        },
      ],
      answer: "C",
      explanation: "Use WPA2-AES only where devices do not support WPA3.",
      reference: REF,
    },
    {
      id: "n10009-10",
      domain: "d5",
      objective: "Network troubleshooting",
      difficulty: "foundation",
      question:
        "A user can reach websites by IP address but not by name. What is the most likely problem?",
      options: [
        {
          id: "A",
          text: "A broken network cable",
          rationale: "Reaching IP addresses shows the connection works.",
        },
        {
          id: "B",
          text: "A DHCP failure",
          rationale: "The user has working IP connectivity.",
        },
        {
          id: "C",
          text: "A failed switch",
          rationale: "Connectivity works, so the switch is fine.",
        },
        {
          id: "D",
          text: "DNS resolution",
          rationale:
            "Correct. Name resolution is failing while IP connectivity works.",
        },
      ],
      answer: "D",
      explanation: "Check the configured DNS servers and test with nslookup.",
      reference: REF,
    },
    {
      id: "n10009-11",
      domain: "d5",
      objective: "Network troubleshooting",
      difficulty: "intermediate",
      question:
        "Which command shows the path packets take to a destination and where delays occur?",
      options: [
        {
          id: "A",
          text: "traceroute (tracert on Windows)",
          rationale: "Correct. It lists each hop on the path.",
        },
        {
          id: "B",
          text: "ipconfig",
          rationale: "ipconfig shows local configuration.",
        },
        {
          id: "C",
          text: "netstat",
          rationale: "netstat shows connections and ports.",
        },
        { id: "D", text: "arp -a", rationale: "arp shows the ARP cache." },
      ],
      answer: "A",
      explanation: "Ping tests reachability; traceroute shows the route.",
      reference: REF,
    },
    {
      id: "n10009-12",
      domain: "d5",
      objective: "Network troubleshooting",
      difficulty: "intermediate",
      question:
        "After a new cable run, a link only connects at 100 Mbps instead of 1 Gbps. What should be checked first?",
      options: [
        {
          id: "A",
          text: "The DNS server",
          rationale: "DNS does not affect link speed.",
        },
        {
          id: "B",
          text: "The cable and terminations, such as category rating and wiring",
          rationale:
            "Correct. Faulty or low-category cabling often forces lower speeds.",
        },
        {
          id: "C",
          text: "The email client",
          rationale: "Email software is unrelated.",
        },
        {
          id: "D",
          text: "The VLAN name",
          rationale: "VLAN names do not affect link speed.",
        },
      ],
      answer: "B",
      explanation:
        "A cable tester can confirm wiring faults and length issues.",
      reference: REF,
    },
  ],
};
