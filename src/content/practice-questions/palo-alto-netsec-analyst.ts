import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Palo Alto Networks Network Security Analyst sample questions: ORIGINAL questions written by CertRamp
 * against the published datasheet. Not real exam content.
 */
const REF = {
  label: "Palo Alto Networks: Network Security Analyst datasheet (PDF)",
  url: "https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/datasheets/education/netsec-analyst-datasheet.pdf",
};

export const paloAltoNetsecAnalystQuestions: PracticeQuestionSet = {
  slug: "palo-alto-netsec-analyst",
  intro:
    "12 original Palo Alto Networks Network Security Analyst practice questions across the four datasheet domains. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "Palo Alto Network Security Analyst Practice Questions",
    description: "12 free, original Network Security Analyst practice questions on profiles, EDLs, App-ID rules, NAT, decryption, SD-WAN and troubleshooting.",
  },
  questions: [
    {
      id: "pnsa-01", domain: "d1", objective: "1.1 Security profile groups", difficulty: "foundation",
      question: "You want the same antivirus, anti-spyware, vulnerability and URL filtering profiles on many rules. What is the easiest way?",
      options: [
        { id: "A", text: "Create a security profile group and attach it to the rules", rationale: "Correct. One group applies all profiles consistently." },
        { id: "B", text: "Copy each profile into every rule by hand", rationale: "Error-prone." },
        { id: "C", text: "Create a NAT rule", rationale: "Not for threat inspection." },
        { id: "D", text: "Use a zone protection profile only", rationale: "Protects zones, not rule traffic content." },
      ],
      answer: "A", explanation: "A group named 'default' is applied to new rules automatically.", reference: REF,
    },
    {
      id: "pnsa-02", domain: "d1", objective: "1.3 External dynamic lists", difficulty: "intermediate",
      question: "A threat intelligence feed publishes malicious IPs that change hourly. How do you block them without editing rules each time?",
      options: [
        { id: "A", text: "Use an external dynamic list of IPs referenced in a deny rule", rationale: "Correct. The firewall refreshes the list automatically." },
        { id: "B", text: "Add each IP to an address object manually", rationale: "Too slow." },
        { id: "C", text: "Create a decryption profile", rationale: "Not related." },
        { id: "D", text: "Disable logging", rationale: "Not related." },
      ],
      answer: "A", explanation: "EDLs also exist for URLs and domains.", reference: REF,
    },
    {
      id: "pnsa-03", domain: "d1", objective: "1.4 Custom URL categories", difficulty: "intermediate",
      question: "A few specific partner websites must be allowed although their category is blocked. What fits best?",
      options: [
        { id: "A", text: "A custom URL category with those sites, allowed in a rule or URL filtering profile", rationale: "Correct. Targeted exception without opening the whole category." },
        { id: "B", text: "Allow the whole blocked category", rationale: "Too broad." },
        { id: "C", text: "Turn off URL filtering", rationale: "Removes protection." },
        { id: "D", text: "Create a DoS profile", rationale: "Not related." },
      ],
      answer: "A", explanation: "Review exceptions regularly.", reference: REF,
    },
    {
      id: "pnsa-04", domain: "d1", objective: "1.5 Log Forwarding profile", difficulty: "foundation",
      question: "Traffic and threat logs for certain rules must be sent to a SIEM. What do you configure?",
      options: [
        { id: "A", text: "A Log Forwarding profile attached to those rules", rationale: "Correct. It defines where logs are sent." },
        { id: "B", text: "A NAT policy", rationale: "Not about logs." },
        { id: "C", text: "An application override", rationale: "Not about logs." },
        { id: "D", text: "An SD-WAN profile", rationale: "Not about logs." },
      ],
      answer: "A", explanation: "Filters in the profile control which logs are forwarded.", reference: REF,
    },
    {
      id: "pnsa-05", domain: "d2", objective: "2.1 Security policies with App-ID", difficulty: "intermediate",
      question: "A rule allows TCP port 443 to the internet. What is the better App-ID based approach?",
      options: [
        { id: "A", text: "Allow the specific applications needed with application-default service", rationale: "Correct. Only identified applications on their standard ports pass." },
        { id: "B", text: "Allow any application on any port", rationale: "Too broad." },
        { id: "C", text: "Allow all ports above 1024", rationale: "Port-based and broad." },
        { id: "D", text: "Remove the rule and allow everything by default", rationale: "Insecure." },
      ],
      answer: "A", explanation: "Policy Optimizer helps convert port-based rules.", reference: REF,
    },
    {
      id: "pnsa-06", domain: "d2", objective: "2.2 NAT policies", difficulty: "advanced",
      question: "Internet users reach an internal web server through destination NAT. Which destination address does the security rule use?",
      options: [
        { id: "A", text: "The pre-NAT public IP, with the post-NAT destination zone", rationale: "Correct. Security rules use pre-NAT addresses and post-NAT zones." },
        { id: "B", text: "The private IP and the untrusted zone", rationale: "Mixed up." },
        { id: "C", text: "Any address in any zone", rationale: "Too broad." },
        { id: "D", text: "The firewall's management IP", rationale: "Not related." },
      ],
      answer: "A", explanation: "This is a frequent exam and real-world pitfall.", reference: REF,
    },
    {
      id: "pnsa-07", domain: "d2", objective: "2.3 Decryption policies", difficulty: "intermediate",
      question: "Traffic to banking and health websites should not be decrypted for privacy reasons. What do you configure?",
      options: [
        { id: "A", text: "A no-decrypt rule for those URL categories above the general decryption rule", rationale: "Correct. Rules are evaluated top-down." },
        { id: "B", text: "Disable decryption entirely", rationale: "Loses visibility for all traffic." },
        { id: "C", text: "A NAT rule for those sites", rationale: "Not related." },
        { id: "D", text: "An application override", rationale: "Not about decryption." },
      ],
      answer: "A", explanation: "Also exclude sites that use certificate pinning.", reference: REF,
    },
    {
      id: "pnsa-08", domain: "d2", objective: "2.6 SD-WAN policies", difficulty: "intermediate",
      question: "Voice traffic should automatically use the link with the lowest latency and jitter. What do you configure?",
      options: [
        { id: "A", text: "An SD-WAN policy with a path quality profile for voice", rationale: "Correct. Paths are chosen by measured quality." },
        { id: "B", text: "A static route only", rationale: "Ignores link quality." },
        { id: "C", text: "A URL filtering profile", rationale: "Not related." },
        { id: "D", text: "A DoS profile", rationale: "Not related." },
      ],
      answer: "A", explanation: "Traffic distribution profiles decide how paths are used.", reference: REF,
    },
    {
      id: "pnsa-09", domain: "d3", objective: "3.2 Policy Optimizer", difficulty: "intermediate",
      question: "Which tool helps find port-based rules and the applications that actually use them?",
      options: [
        { id: "A", text: "Policy Optimizer", rationale: "Correct. It shows applications seen on rules and suggests App-ID rules." },
        { id: "B", text: "Packet capture only", rationale: "Too low level." },
        { id: "C", text: "The NAT rulebase", rationale: "Not about apps on rules." },
        { id: "D", text: "The license page", rationale: "Not related." },
      ],
      answer: "A", explanation: "It also finds unused rules.", reference: REF,
    },
    {
      id: "pnsa-10", domain: "d3", objective: "3.3 Log Viewer and incidents", difficulty: "foundation",
      question: "A user says a website is blocked. Where do you check first which rule blocked it?",
      options: [
        { id: "A", text: "The traffic and URL logs, filtered by user or destination", rationale: "Correct. Logs show the matching rule and action." },
        { id: "B", text: "The license page", rationale: "Not related." },
        { id: "C", text: "The certificate list", rationale: "Not the first check." },
        { id: "D", text: "The hardware inventory", rationale: "Not related." },
      ],
      answer: "A", explanation: "The rule name and URL category explain the block.", reference: REF,
    },
    {
      id: "pnsa-11", domain: "d4", objective: "4.2 Commit and push errors", difficulty: "intermediate",
      question: "A push from central management fails with a reference to an object that does not exist on the device. What is the likely cause?",
      options: [
        { id: "A", text: "A rule refers to an object that is not defined in a scope the device inherits", rationale: "Correct. Object scope must cover the target." },
        { id: "B", text: "The device has too much memory", rationale: "Not a cause." },
        { id: "C", text: "The rule has a description", rationale: "Not a cause." },
        { id: "D", text: "Logging is enabled", rationale: "Not a cause." },
      ],
      answer: "A", explanation: "Validate before pushing to catch errors early.", reference: REF,
    },
    {
      id: "pnsa-12", domain: "d4", objective: "4.1 Troubleshoot misconfigurations", difficulty: "advanced",
      question: "Traffic matches the expected allow rule, but users still cannot reach the server. Logs show the session ended with 'aged-out'. What should you check?",
      options: [
        { id: "A", text: "Return routing and whether the server responds, since no reply was seen", rationale: "Correct. Aged-out often means no return traffic." },
        { id: "B", text: "The rule's description field", rationale: "Not related." },
        { id: "C", text: "The URL filtering profile", rationale: "Would show a block, not aged-out." },
        { id: "D", text: "The admin password", rationale: "Not related." },
      ],
      answer: "A", explanation: "Check NAT, routes and server-side firewalls.", reference: REF,
    },
  ],
};
