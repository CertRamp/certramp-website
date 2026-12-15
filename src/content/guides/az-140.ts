import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AZ-140 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts (Microsoft Learn study guide, skills as of 20 July 2026, verified 2026-11-05).
 */
export const az140Guide: ExamGuide = {
  slug: "az-140",
  summary:
    "Exam AZ-140: Configuring and Operating Microsoft Azure Virtual Desktop tests whether you can plan, deploy, secure and run Azure Virtual Desktop: host pools and session hosts, identity and security, user environments and apps, and monitoring and maintenance. The exam takes 100 minutes and you pass with a score of 700 or greater. Planning and implementing the infrastructure is the largest area at 40–45%.",
  whoFor: [
    "Server and desktop administrators moving virtual desktops to Azure",
    "Azure administrators responsible for Azure Virtual Desktop",
    "Consultants who design and deliver Azure Virtual Desktop projects",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The study guide (skills as of 20 July 2026) has four areas: plan and implement an Azure Virtual Desktop infrastructure (40–45%); plan and implement user environments and apps (20–25%); plan and implement identity and security (15–20%); and monitor and maintain an Azure Virtual Desktop infrastructure (10–15%).",
        "Almost half of the exam is infrastructure: networking, storage for user profiles, host pools, session host images and scaling. Expect scenarios that ask for the right host pool type, the right storage for FSLogix profiles, or how to keep costs down while users still find a free session.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam takes 100 minutes and you pass with 700 or greater on a scaled score. It is offered in English, German, Spanish, French, Japanese, Portuguese (Brazil) and Chinese (Simplified).",
        "There are no formal prerequisites. Microsoft describes the candidate as a server or desktop administrator with expertise in designing, implementing, managing and maintaining Azure Virtual Desktop.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        { title: "Build a host pool", body: "Create a workspace, a pooled and a personal host pool, and assign app groups to users." },
        { title: "Get profiles right", body: "Set up FSLogix profile containers on Azure Files or Azure NetApp Files and test sign-in." },
        { title: "Secure access", body: "Microsoft Entra ID, Conditional Access, RBAC for Azure Virtual Desktop and network controls." },
        { title: "Deliver apps", body: "Session host images, MSIX app attach or app attach, and RemoteApp versus full desktops." },
        { title: "Operate and save cost", body: "Autoscale, Azure Monitor insights, updates of session hosts and troubleshooting connections." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Underestimating the infrastructure area, which is 40–45% of the exam.",
        "Confusing pooled and personal host pools and when to use each.",
        "Treating user profiles as an afterthought; FSLogix storage choices appear often.",
        "Forgetting cost controls such as autoscale and start VM on connect.",
        "Studying without a lab: the portal steps make the concepts stick.",
      ],
    },
  ],
  faq: [
    { question: "How long is the AZ-140 exam?", answer: "100 minutes." },
    { question: "What score do I need to pass AZ-140?", answer: "700 or greater on a scaled score." },
    { question: "Which area is the largest?", answer: "Plan and implement an Azure Virtual Desktop infrastructure, at 40–45%." },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer: "No. All CertRamp questions are original practice questions written against Microsoft's published skills outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AZ-140 Exam Guide 2026: Azure Virtual Desktop",
    description: "Microsoft AZ-140 guide: four skill areas with weights, 100 minutes, 700 to pass, and a five-step study plan for Azure Virtual Desktop.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
};
