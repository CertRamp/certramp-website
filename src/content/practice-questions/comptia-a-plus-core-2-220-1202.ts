import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CompTIA A+ Core 2 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "CompTIA: A+ Core 2 (V15)",
  url: "https://www.comptia.org/en-us/certifications/a/core-2-v15/",
};

export const comptiaAPlusCore2Questions: PracticeQuestionSet = {
  slug: "comptia-a-plus-core-2-220-1202",
  intro:
    "12 original A+ Core 2 (220-1202) practice questions, three from each domain. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CompTIA A+ Core 2 220-1202 Practice Questions (2026)",
    description:
      "12 free, original A+ Core 2 practice questions on operating systems, security, software troubleshooting and operational procedures.",
  },
  questions: [
    {
      id: "a1202-01",
      domain: "d1",
      objective: "Operating systems",
      difficulty: "foundation",
      question:
        "Which Windows command displays the IP configuration of all network adapters?",
      options: [
        { id: "A", text: "format", rationale: "format erases a drive." },
        { id: "B", text: "chkdsk", rationale: "chkdsk checks disks." },
        {
          id: "C",
          text: "sfc /scannow",
          rationale: "sfc repairs system files.",
        },
        {
          id: "D",
          text: "ipconfig /all",
          rationale:
            "Correct. It shows addresses, DNS servers, DHCP and MAC details.",
        },
      ],
      answer: "D",
      explanation: "ipconfig /release and /renew request a new DHCP address.",
      reference: REF,
    },
    {
      id: "a1202-02",
      domain: "d1",
      objective: "Operating systems",
      difficulty: "intermediate",
      question:
        "A Windows PC is slow, and the user wants to see which process uses the most CPU right now. Which tool fits?",
      options: [
        {
          id: "A",
          text: "Disk Management",
          rationale: "Disk Management handles partitions.",
        },
        {
          id: "B",
          text: "Task Manager",
          rationale:
            "Correct. Task Manager shows processes and resource usage.",
        },
        {
          id: "C",
          text: "Device Manager",
          rationale: "Device Manager handles drivers.",
        },
        {
          id: "D",
          text: "Registry Editor",
          rationale: "Editing the registry does not show live CPU use.",
        },
      ],
      answer: "B",
      explanation: "Resource Monitor gives more detail when needed.",
      reference: REF,
    },
    {
      id: "a1202-03",
      domain: "d1",
      objective: "Operating systems",
      difficulty: "intermediate",
      question:
        "Which file system should be used for a Windows system drive that needs file permissions and encryption support?",
      options: [
        {
          id: "A",
          text: "FAT32",
          rationale:
            "FAT32 lacks file permissions and has a 4 GB file size limit.",
        },
        {
          id: "B",
          text: "exFAT",
          rationale: "exFAT is for removable media and lacks NTFS permissions.",
        },
        {
          id: "C",
          text: "NTFS",
          rationale:
            "Correct. NTFS supports permissions, encryption and large files.",
        },
        { id: "D", text: "ext4", rationale: "ext4 is a Linux file system." },
      ],
      answer: "C",
      explanation: "macOS uses APFS; Linux commonly uses ext4.",
      reference: REF,
    },
    {
      id: "a1202-04",
      domain: "d2",
      objective: "Security",
      difficulty: "foundation",
      question:
        "An employee receives an email that looks like it is from the bank and asks for login details. What is this?",
      options: [
        {
          id: "A",
          text: "Phishing",
          rationale:
            "Correct. Phishing tricks users into revealing information.",
        },
        {
          id: "B",
          text: "Shoulder surfing",
          rationale: "Shoulder surfing is watching someone enter information.",
        },
        {
          id: "C",
          text: "Tailgating",
          rationale: "Tailgating is following someone into a secure area.",
        },
        {
          id: "D",
          text: "A brute-force attack",
          rationale: "Brute force guesses passwords repeatedly.",
        },
      ],
      answer: "A",
      explanation:
        "Users should verify requests through a known channel and report suspicious emails.",
      reference: REF,
    },
    {
      id: "a1202-05",
      domain: "d2",
      objective: "Security",
      difficulty: "intermediate",
      question:
        "A laptop with confidential data may be stolen. Which Windows feature protects the data on the drive?",
      options: [
        {
          id: "A",
          text: "Windows Defender Firewall",
          rationale: "The firewall filters network traffic.",
        },
        {
          id: "B",
          text: "Disk Cleanup",
          rationale: "Disk Cleanup removes temporary files.",
        },
        {
          id: "C",
          text: "BitLocker drive encryption",
          rationale:
            "Correct. BitLocker encrypts the drive so data cannot be read without the key.",
        },
        {
          id: "D",
          text: "Remote Desktop",
          rationale: "Remote Desktop provides remote access.",
        },
      ],
      answer: "C",
      explanation:
        "Store the recovery key safely, for example in the organization's directory.",
      reference: REF,
    },
    {
      id: "a1202-06",
      domain: "d2",
      objective: "Security",
      difficulty: "intermediate",
      question:
        "Which authentication setup is the strongest for a cloud email account?",
      options: [
        {
          id: "A",
          text: "A long password only",
          rationale: "A strong password alone is still a single factor.",
        },
        {
          id: "B",
          text: "A password written on a sticky note",
          rationale: "This is insecure.",
        },
        {
          id: "C",
          text: "The same password as other accounts",
          rationale: "Password reuse increases risk.",
        },
        {
          id: "D",
          text: "A password plus an authenticator app (MFA)",
          rationale: "Correct. MFA combines different factor types.",
        },
      ],
      answer: "D",
      explanation:
        "Phishing-resistant methods such as security keys offer even stronger protection.",
      reference: REF,
    },
    {
      id: "a1202-07",
      domain: "d3",
      objective: "Software troubleshooting",
      difficulty: "intermediate",
      question:
        "After an update, a Windows PC shows a blue screen at startup. What is a good first recovery step?",
      options: [
        {
          id: "A",
          text: "Boot into Safe Mode or the recovery environment and roll back the update or driver",
          rationale: "Correct. This isolates and undoes the recent change.",
        },
        {
          id: "B",
          text: "Replace the motherboard",
          rationale: "Hardware replacement is premature.",
        },
        {
          id: "C",
          text: "Reinstall all applications",
          rationale: "Applications are not indicated as the cause.",
        },
        {
          id: "D",
          text: "Ignore it and keep restarting",
          rationale: "Repeated restarts do not fix the cause.",
        },
      ],
      answer: "A",
      explanation:
        "System Restore and uninstalling updates are common recovery options.",
      reference: REF,
    },
    {
      id: "a1202-08",
      domain: "d3",
      objective: "Software troubleshooting",
      difficulty: "foundation",
      question:
        "A user's browser shows many pop-ups and the home page has changed without permission. What is the most likely cause?",
      options: [
        {
          id: "A",
          text: "A faulty monitor",
          rationale: "Monitors do not change browser settings.",
        },
        {
          id: "B",
          text: "Adware or a malicious browser extension",
          rationale: "Correct. These symptoms are typical of adware.",
        },
        {
          id: "C",
          text: "A full hard disk",
          rationale: "Disk space does not cause pop-ups.",
        },
        {
          id: "D",
          text: "A slow keyboard",
          rationale: "Keyboards do not change browser settings.",
        },
      ],
      answer: "B",
      explanation:
        "Remove unknown extensions, run anti-malware and reset the browser if needed.",
      reference: REF,
    },
    {
      id: "a1202-09",
      domain: "d3",
      objective: "Software troubleshooting",
      difficulty: "intermediate",
      question:
        "According to CompTIA's malware removal procedure, what should be done right after identifying and verifying malware symptoms?",
      options: [
        {
          id: "A",
          text: "Educate the end user",
          rationale: "This is the final step.",
        },
        {
          id: "B",
          text: "Schedule scans and updates",
          rationale: "This comes after remediation.",
        },
        {
          id: "C",
          text: "Quarantine the infected system",
          rationale: "Correct. Isolating the system prevents spread.",
        },
        {
          id: "D",
          text: "Re-enable System Restore",
          rationale: "This happens later in the process.",
        },
      ],
      answer: "C",
      explanation:
        "Next steps are disabling System Restore, remediating, scheduling scans, re-enabling System Restore and educating the user.",
      reference: REF,
    },
    {
      id: "a1202-10",
      domain: "d4",
      objective: "Operational procedures",
      difficulty: "foundation",
      question:
        "Before replacing a component inside a desktop, what should a technician do to protect the hardware from static electricity?",
      options: [
        {
          id: "A",
          text: "Use an antistatic wrist strap connected to ground",
          rationale: "Correct. It equalizes charge and prevents ESD damage.",
        },
        {
          id: "B",
          text: "Wear wool gloves",
          rationale: "Wool can generate static.",
        },
        {
          id: "C",
          text: "Work on a carpet",
          rationale: "Carpets increase static buildup.",
        },
        {
          id: "D",
          text: "Keep the PC plugged in and running",
          rationale: "Work on powered-off, unplugged equipment.",
        },
      ],
      answer: "A",
      explanation: "Antistatic mats and bags also help protect components.",
      reference: REF,
    },
    {
      id: "a1202-11",
      domain: "d4",
      objective: "Operational procedures",
      difficulty: "intermediate",
      question:
        "A technician wants to change a server configuration during business hours. What should happen according to change management?",
      options: [
        {
          id: "A",
          text: "Make the change immediately and inform users afterwards",
          rationale: "Unplanned changes cause risk and outages.",
        },
        {
          id: "B",
          text: "Submit a change request with scope, risk, rollback plan and approval before implementing",
          rationale: "Correct. Change management controls risk.",
        },
        {
          id: "C",
          text: "Change it secretly to avoid paperwork",
          rationale: "This bypasses controls.",
        },
        {
          id: "D",
          text: "Ask a user to make the change",
          rationale: "Users should not change servers.",
        },
      ],
      answer: "B",
      explanation: "Changes are usually scheduled in maintenance windows.",
      reference: REF,
    },
    {
      id: "a1202-12",
      domain: "d4",
      objective: "Operational procedures",
      difficulty: "foundation",
      question:
        "Why should technicians document solutions in a knowledge base after resolving tickets?",
      options: [
        {
          id: "A",
          text: "To make tickets take longer",
          rationale: "Documentation saves time later.",
        },
        {
          id: "B",
          text: "To delete the ticket history",
          rationale: "Documentation preserves history.",
        },
        {
          id: "C",
          text: "To replace backups",
          rationale: "A knowledge base is not a backup.",
        },
        {
          id: "D",
          text: "So the same issue can be solved faster next time",
          rationale: "Correct. Knowledge articles speed up future support.",
        },
      ],
      answer: "D",
      explanation: "Good documentation also helps onboarding and consistency.",
      reference: REF,
    },
  ],
};
