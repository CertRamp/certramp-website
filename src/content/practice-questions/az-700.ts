import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Microsoft AZ-700 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Microsoft Learn: Exam AZ-700",
  url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-700/",
};

export const az700Questions: PracticeQuestionSet = {
  slug: "az-700",
  intro:
    "12 original AZ-700 practice questions across all five skill areas. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "AZ-700 Practice Questions with Answers (2026)",
    description:
      "12 free, original AZ-700 practice questions on VNets, routing, VPN, ExpressRoute, load balancing, Private Link and network security.",
  },
  questions: [
    {
      id: "az700-01",
      domain: "d1",
      objective: "Design and implement VNet connectivity and routing",
      difficulty: "intermediate",
      question:
        "VNet A is peered with VNet B, and VNet B is peered with VNet C. Can resources in VNet A reach VNet C through these peerings by default?",
      options: [
        {
          id: "A",
          text: "Yes, peering is always transitive",
          rationale: "Peering is not transitive by default.",
        },
        {
          id: "B",
          text: "Only for DNS traffic",
          rationale: "Peering does not behave this way.",
        },
        {
          id: "C",
          text: "Yes, if both use the same region",
          rationale: "Region does not make peering transitive.",
        },
        {
          id: "D",
          text: "No, peering is not transitive; you need a direct peering or a hub with routing",
          rationale:
            "Correct. Transit requires a direct peering, gateway transit or an NVA/firewall hub.",
        },
      ],
      answer: "D",
      explanation:
        "Virtual WAN or a hub-spoke design with routing can provide transit.",
      reference: REF,
    },
    {
      id: "az700-02",
      domain: "d1",
      objective: "Design and implement VNet connectivity and routing",
      difficulty: "intermediate",
      question:
        "All internet-bound traffic from a subnet must go through a network virtual appliance for inspection. What should be configured?",
      options: [
        {
          id: "A",
          text: "A user-defined route with 0.0.0.0/0 pointing to the appliance's IP",
          rationale: "Correct. UDRs override system routes.",
        },
        {
          id: "B",
          text: "A larger subnet",
          rationale: "Size does not change routing.",
        },
        {
          id: "C",
          text: "A public IP on every VM",
          rationale: "This bypasses inspection.",
        },
        {
          id: "D",
          text: "A DNS zone",
          rationale: "DNS does not route traffic.",
        },
      ],
      answer: "A",
      explanation: "Make sure the appliance has IP forwarding enabled.",
      reference: REF,
    },
    {
      id: "az700-03",
      domain: "d1",
      objective: "Design and implement name resolution",
      difficulty: "intermediate",
      question:
        "VMs in several VNets must resolve names in a private DNS zone. What is required?",
      options: [
        {
          id: "A",
          text: "Public DNS records",
          rationale: "These expose names publicly.",
        },
        {
          id: "B",
          text: "A VPN gateway in every VNet",
          rationale: "Gateways are not required for DNS.",
        },
        {
          id: "C",
          text: "Link the private DNS zone to each VNet",
          rationale:
            "Correct. Virtual network links enable resolution in linked VNets.",
        },
        { id: "D", text: "Disable DNS", rationale: "This stops resolution." },
      ],
      answer: "C",
      explanation: "Azure DNS Private Resolver helps with hybrid DNS.",
      reference: REF,
    },
    {
      id: "az700-04",
      domain: "d2",
      objective: "Design, implement, and manage Azure ExpressRoute",
      difficulty: "intermediate",
      question:
        "A company needs a private, dedicated connection to Azure with predictable performance that does not traverse the public internet. What should it use?",
      options: [
        {
          id: "A",
          text: "Point-to-site VPN",
          rationale: "This uses the internet for individual clients.",
        },
        {
          id: "B",
          text: "Site-to-site VPN",
          rationale: "This uses encrypted tunnels over the internet.",
        },
        {
          id: "C",
          text: "Azure Front Door",
          rationale: "Front Door is for web traffic delivery.",
        },
        {
          id: "D",
          text: "ExpressRoute",
          rationale:
            "Correct. ExpressRoute provides private connectivity via a provider.",
        },
      ],
      answer: "D",
      explanation: "A VPN can serve as backup for ExpressRoute.",
      reference: REF,
    },
    {
      id: "az700-05",
      domain: "d2",
      objective: "Design, implement, and manage a point-to-site VPN connection",
      difficulty: "foundation",
      question:
        "Remote employees need secure access from their laptops to resources in an Azure VNet. What fits best?",
      options: [
        {
          id: "A",
          text: "Point-to-site VPN",
          rationale: "Correct. P2S connects individual clients to a VNet.",
        },
        {
          id: "B",
          text: "ExpressRoute Direct",
          rationale: "This is for large-scale private connectivity.",
        },
        { id: "C", text: "VNet peering", rationale: "Peering connects VNets." },
        { id: "D", text: "Azure CDN", rationale: "CDN caches content." },
      ],
      answer: "A",
      explanation: "Microsoft Entra authentication can be used for P2S.",
      reference: REF,
    },
    {
      id: "az700-06",
      domain: "d2",
      objective: "Design and implement an Azure Virtual WAN architecture",
      difficulty: "intermediate",
      question:
        "A global company with many branches and VNets wants a managed hub-and-spoke network with automated connectivity. What should it use?",
      options: [
        {
          id: "A",
          text: "Manually peered VNets in a mesh",
          rationale: "This is complex at scale.",
        },
        {
          id: "B",
          text: "Azure Virtual WAN",
          rationale:
            "Correct. Virtual WAN provides managed hubs for branches, VNets and users.",
        },
        {
          id: "C",
          text: "Azure Bastion",
          rationale: "Bastion provides VM access.",
        },
        {
          id: "D",
          text: "Traffic Manager",
          rationale: "This is DNS-based load balancing.",
        },
      ],
      answer: "B",
      explanation: "Secured virtual hubs add Azure Firewall.",
      reference: REF,
    },
    {
      id: "az700-07",
      domain: "d3",
      objective: "Design and implement Azure Application Gateway",
      difficulty: "intermediate",
      question:
        "A regional web application needs path-based routing and a web application firewall. Which service fits best?",
      options: [
        {
          id: "A",
          text: "Azure Load Balancer",
          rationale: "Load Balancer works at layer 4 without WAF.",
        },
        {
          id: "B",
          text: "Traffic Manager",
          rationale: "Traffic Manager is DNS-based.",
        },
        {
          id: "C",
          text: "Application Gateway with WAF",
          rationale:
            "Correct. Application Gateway is a regional layer 7 load balancer with WAF.",
        },
        {
          id: "D",
          text: "VPN Gateway",
          rationale: "This provides VPN connectivity.",
        },
      ],
      answer: "C",
      explanation: "Front Door is the global alternative.",
      reference: REF,
    },
    {
      id: "az700-08",
      domain: "d3",
      objective: "Design and implement Azure Front Door",
      difficulty: "intermediate",
      question:
        "A global web application needs users routed to the nearest healthy backend with acceleration at Microsoft's edge. What should be used?",
      options: [
        {
          id: "A",
          text: "Azure Front Door",
          rationale:
            "Correct. Front Door provides global layer 7 load balancing and acceleration.",
        },
        {
          id: "B",
          text: "Azure Load Balancer basic",
          rationale: "This is regional layer 4.",
        },
        {
          id: "C",
          text: "Network security groups",
          rationale: "NSGs filter traffic.",
        },
        {
          id: "D",
          text: "Private DNS zones",
          rationale: "These resolve private names.",
        },
      ],
      answer: "A",
      explanation: "Front Door can also apply WAF policies at the edge.",
      reference: REF,
    },
    {
      id: "az700-09",
      domain: "d4",
      objective:
        "Design and implement Azure Private Link service and Azure private endpoints",
      difficulty: "intermediate",
      question:
        "An Azure Storage account must be accessible only through a private IP address in a VNet. What should be configured?",
      options: [
        {
          id: "A",
          text: "A service endpoint only",
          rationale: "Service endpoints keep the public endpoint.",
        },
        {
          id: "B",
          text: "A public IP on the storage account",
          rationale: "This is the opposite.",
        },
        {
          id: "C",
          text: "A route to the internet",
          rationale: "This does not provide private access.",
        },
        {
          id: "D",
          text: "A private endpoint and disabling public network access",
          rationale:
            "Correct. Private endpoints give the service a private IP.",
        },
      ],
      answer: "D",
      explanation:
        "Configure private DNS so the name resolves to the private IP.",
      reference: REF,
    },
    {
      id: "az700-10",
      domain: "d4",
      objective: "Design and implement private access to Azure services",
      difficulty: "intermediate",
      question:
        "After creating a private endpoint, clients still connect to the public IP of the service. What is the most likely cause?",
      options: [
        {
          id: "A",
          text: "The VNet is too large",
          rationale: "Size is not the cause.",
        },
        {
          id: "B",
          text: "DNS is not resolving the service name to the private endpoint IP",
          rationale:
            "Correct. Private endpoints need correct DNS, such as a linked private DNS zone.",
        },
        {
          id: "C",
          text: "The service tier is too low",
          rationale: "Tier does not change DNS.",
        },
        {
          id: "D",
          text: "NSGs are too strict",
          rationale: "This would block, not redirect.",
        },
      ],
      answer: "B",
      explanation: "Check name resolution with nslookup from a client.",
      reference: REF,
    },
    {
      id: "az700-11",
      domain: "d5",
      objective: "Design and implement Azure network security services",
      difficulty: "foundation",
      question:
        "Which resource filters inbound and outbound traffic to subnets or network interfaces with allow and deny rules?",
      options: [
        { id: "A", text: "Azure DNS", rationale: "DNS resolves names." },
        {
          id: "B",
          text: "Network security group",
          rationale: "Correct. NSGs filter traffic using rules.",
        },
        {
          id: "C",
          text: "Route table",
          rationale: "Route tables control paths.",
        },
        {
          id: "D",
          text: "Public IP prefix",
          rationale: "This reserves IP ranges.",
        },
      ],
      answer: "B",
      explanation:
        "Application security groups simplify rules for groups of VMs.",
      reference: REF,
    },
    {
      id: "az700-12",
      domain: "d5",
      objective: "Design and implement Azure network security services",
      difficulty: "intermediate",
      question:
        "A company needs centrally managed, stateful filtering with threat intelligence for traffic between spokes and to the internet. What fits best?",
      options: [
        {
          id: "A",
          text: "Only NSGs in each spoke",
          rationale:
            "NSGs are not centrally managed firewalls with threat intelligence.",
        },
        {
          id: "B",
          text: "A public load balancer",
          rationale: "Load balancers do not inspect traffic.",
        },
        {
          id: "C",
          text: "Azure Firewall in a hub with routes from the spokes",
          rationale:
            "Correct. Azure Firewall provides centralized stateful filtering.",
        },
        {
          id: "D",
          text: "Azure Bastion",
          rationale: "Bastion is for VM access.",
        },
      ],
      answer: "C",
      explanation: "Firewall Manager can manage policies across hubs.",
      reference: REF,
    },
  ],
};
