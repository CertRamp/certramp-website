import type { ExamGuide } from "@/config/types";

/**
 * Microsoft AZ-700 exam guide. Exam facts come from the verified `exam` record in
 * src/config/certifications.ts. This file holds CertRamp's preparation advice.
 */
export const az700Guide: ExamGuide = {
  slug: "az-700",
  summary:
    "Microsoft AZ-700 (Designing and Implementing Microsoft Azure Networking Solutions) leads to the Azure Network Engineer Associate certification. The exam lasts 100 minutes and you need a scaled score of 700. The skills measured (as of 27 July 2026) cover core networking infrastructure (25–30%), connectivity services (20–25%), application delivery (15–20%), private access to Azure services (10–15%) and network security services (15–20%).",
  whoFor: [
    "Network engineers working with Azure",
    "Cloud engineers who design hybrid connectivity",
    "Administrators moving from on-premises networking to Azure",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What AZ-700 actually tests",
      paragraphs: [
        "The skills outline has five areas: Design and implement core networking infrastructure (25–30%); Design, implement, and manage connectivity services (20–25%); Design and implement application delivery services (15–20%); Design and implement private access to Azure services (10–15%); and Design and implement Azure network security services (15–20%).",
        "Questions cover IP addressing, name resolution, VNet peering and routing, VPN and ExpressRoute, Virtual WAN, Load Balancer, Traffic Manager, Application Gateway, Front Door, Private Link and private endpoints, network security groups, Azure Firewall and DDoS protection.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam lasts 100 minutes, and you need a scaled score of 700 or greater. It is scheduled through Pearson VUE and may include interactive components.",
        "There are no formal prerequisites. Microsoft expects experience with Azure compute, storage and networking, name resolution and network protocols. The certification is renewed every 12 months with a free online assessment.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Read the skills outline",
          body: "Use the skills measured as of 27 July 2026 as your checklist.",
        },
        {
          title: "Master VNets and routing",
          body: "Practise address planning, peering, user-defined routes and DNS.",
        },
        {
          title: "Learn hybrid connectivity",
          body: "Understand site-to-site and point-to-site VPN, ExpressRoute and Virtual WAN.",
        },
        {
          title: "Compare load balancing options",
          body: "Know when to use Load Balancer, Application Gateway, Front Door or Traffic Manager.",
        },
        {
          title: "Secure the network",
          body: "Practise NSGs, Azure Firewall, private endpoints and DDoS protection.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Confusing regional and global load balancing services.",
        "Forgetting that VNet peering is not transitive by default.",
        "Mixing up service endpoints and private endpoints.",
        "Ignoring DNS for private endpoints.",
        "Skipping hands-on practice in a test subscription.",
      ],
    },
  ],
  faq: [
    {
      question: "How long is AZ-700?",
      answer: "100 minutes. You need a scaled score of 700 or greater.",
    },
    {
      question: "Which skills outline is current?",
      answer: "The skills measured as of 27 July 2026.",
    },
    {
      question: "How is the certification renewed?",
      answer:
        "Every 12 months via a free online assessment on Microsoft Learn.",
    },
    {
      question: "Are CertRamp's AZ-700 questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against the published exam outline. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "AZ-700 Exam Guide 2026: Azure Network Engineer Associate",
    description:
      "Microsoft AZ-700 guide: 100 minutes, 700 to pass, five skill areas with weights, VNets, hybrid connectivity, load balancing and network security, plus a study plan.",
  },
  published: "2026-11-30",
  updated: "2026-11-30",
};
