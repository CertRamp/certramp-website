import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AZ-802 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, exam and certification pages, verified 2026-11-04).
 */
export const az802Guide: ExamGuide = {
  slug: "az-802",
  summary:
    "Exam AZ-802: Administering Windows Server leads to Microsoft Certified: Windows Server Administrator Associate. It replaced AZ-800 and AZ-801, which retired on 30 September 2026. The exam covers AD DS, hybrid management with Azure, Hyper-V and Azure VMs, networking, storage and file services, security, and monitoring and troubleshooting. It takes 120 minutes and you pass with 700 or greater.",
  whoFor: [
    "Windows Server administrators in on-premises and hybrid environments",
    "Candidates who planned to take AZ-800 and AZ-801",
    "Infrastructure engineers managing Windows Server with Azure Arc and Azure services",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide has seven areas: Deploy and manage AD DS (20–25%); Manage storage and file services (15–20%); Monitor and troubleshoot Windows Server environments (15–20%); and four areas at 10–15% each: hybrid management, virtual machines, networking, and securing Windows Server infrastructure.",
        "AD DS is the largest single area: domain controllers, multi-site and multi-forest environments, security principals and Group Policy. Hybrid topics run through the whole exam: Azure Arc, Azure Monitor, Azure Update Manager, Azure Files and Microsoft Defender for Cloud.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 120 minutes, is proctored, may include interactive components and is offered in English. You pass with 700 or greater.",
        "One exam now covers what used to take two. There are no formal prerequisites; Microsoft expects experience with Windows Admin Center, Hyper-V, PowerShell and the Azure hybrid services, and familiarity with AD DS.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Build a lab domain", body: "Two domain controllers, sites, OUs, users and groups, and Group Policy." },
        { title: "Connect to Azure", body: "Onboard servers to Azure Arc, and use Azure Monitor, Update Manager and Defender for Cloud." },
        { title: "Run workloads", body: "Hyper-V and guest VMs, Windows Server VMs in Azure, DNS and DHCP in hybrid scenarios." },
        { title: "Store and share files", body: "File shares, storage configuration, Azure Files and Azure File Sync." },
        { title: "Secure and troubleshoot", body: "OS hardening, protecting AD DS, and diagnosing server and Active Directory problems." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying only one of the old exams; AZ-802 combines both.",
        "Skipping hybrid services such as Azure Arc and Azure Update Manager.",
        "Treating troubleshooting as an afterthought; it is up to 20% of the exam.",
        "Learning Group Policy settings without understanding processing order.",
        "Practising only in the GUI instead of with PowerShell too.",
      ],
    },
  ],
  faq: [
    { question: "Did AZ-802 replace AZ-800 and AZ-801?", answer: "Yes. Microsoft retired AZ-800 and AZ-801 on 30 September 2026 and names AZ-802 as the replacement exam." },
    { question: "How long is the AZ-802 exam?", answer: "120 minutes." },
    { question: "What score do I need to pass AZ-802?", answer: "700 or greater." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AZ-802 Exam Guide 2026: Administering Windows Server",
    description: "Microsoft AZ-802 guide: seven skill areas with weights, 120 minutes, 700 to pass, replaces AZ-800 and AZ-801, plus a five-step study plan.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
