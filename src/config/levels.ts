/**
 * CertRamp level of each certification: our own three-step scale, so that "Associate" at AWS,
 * Microsoft, NVIDIA and HashiCorp does not mean four different things on one page.
 *
 *   foundational  no prior experience expected; often the vendor's "Fundamentals"/"Foundation" tier
 *   intermediate  role-based; some hands-on experience helps (most "Associate" and practitioner exams)
 *   advanced      professional/expert tier, or the vendor requires years of experience or another certification
 *
 * Based on the vendor's own tiering and stated experience requirements. Entries marked `review` were
 * classified without a clear vendor tier and should be checked. The build fails when a certification
 * has no level (see getAllCertifications).
 */
export type Level = "foundational" | "intermediate" | "advanced";

export const levelOrder: Level[] = ["foundational", "intermediate", "advanced"];

export const levelLabel: Record<Level, string> = {
  foundational: "Foundational",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const levelHint: Record<Level, string> = {
  foundational: "Start here",
  intermediate: "Next step",
  advanced: "Go deep",
};

type Entry = Level | { level: Level; review: string };
// Helper for entries without a clear vendor tier (none open as of 18 Dec 2026).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const review = (level: Level, why: string): Entry => ({ level, review: why });

const levels: Record<string, Entry> = {
  // ACFE, ACMP, ASCM, HRCI, Criteria, Canadian Engineering Regulators
  cfe: "advanced", // requires professional experience
  "acmp-ccmp": "advanced", // requires change management experience
  "ascm-cpim": "intermediate",
  "ascm-cscp": "advanced", // requires experience or a degree plus certification
  "hrci-phr": "intermediate", // requires 1–4 years of HR experience
  ccat: "foundational", // aptitude test, no prerequisites (checked 18 Dec 2026)
  nppe: "intermediate", // law and ethics exam on the way to licensure; requires confirmed academic eligibility (checked 18 Dec 2026)

  // AWS: Foundational / Associate / Professional / Specialty
  "aws-clf-c02": "foundational",
  "aws-aif-c01": "foundational",
  "aws-aib-c01": "foundational", // Business category, foundational level; no prior AWS certification needed
  "aws-saa-c03": "intermediate",
  "aws-dva-c03": "intermediate",
  "aws-soa-c03": "intermediate",
  "aws-dea-c01": "intermediate",
  "aws-mla-c02": "intermediate",
  "aws-sap-c03": "advanced",
  "aws-dop-c02": "advanced",
  "aws-aip-c01": "advanced",
  "aws-ans-c01": "advanced",
  "aws-scs-c03": "advanced", // Specialty; AWS targets 5 years of security and 2 years of AWS experience

  // Anthropic: Foundations / Professional
  "claude-certified-associate-ccao-f": "foundational",
  "claude-certified-developer-ccdv-f": "foundational",
  "claude-certified-architect-ccar-f": "foundational",
  "claude-certified-architect-ccar-p": "advanced",

  // Cisco, CompTIA
  "ccna-200-301": "intermediate",
  "comptia-a-plus-core-1-220-1201": "foundational",
  "comptia-a-plus-core-2-220-1202": "foundational",
  "comptia-network-plus-n10-009": "foundational",
  "comptia-security-plus-sy0-701": "foundational",
  "comptia-security-plus-sy0-801": "foundational",
  "comptia-cloud-plus-cv0-004": "intermediate",
  "comptia-cysa-plus-cs0-004": "intermediate",
  "comptia-secai-plus-cy0-001": "intermediate", // CompTIA badge level Intermediate; 2+ years of cybersecurity recommended

  // Databricks, MongoDB, Snowflake, Salesforce, ServiceNow, GitHub
  "databricks-machine-learning-associate": "intermediate",
  "databricks-generative-ai-engineer-associate": "intermediate",
  "databricks-data-engineer-professional": "advanced",
  "mongodb-associate-dba": "intermediate",
  "snowpro-core-cof-c03": "foundational",
  "snowpro-mlops-mla-c01": "intermediate",
  "snowpro-architect-ara-c02": "advanced",
  "salesforce-ai-201": "intermediate",
  "salesforce-data-con-101": "intermediate",
  "salesforce-plat-arch-202": "advanced",
  "servicenow-csa": "intermediate",
  "github-copilot-gh-300": "intermediate",

  // Google Cloud: all Professional
  "google-cloud-agentic-architect": "advanced",
  "google-cloud-professional-cloud-architect": "advanced",
  "google-cloud-professional-cloud-devops-engineer": "advanced",
  "google-cloud-professional-cloud-security-engineer": "advanced",
  "google-cloud-professional-machine-learning-engineer": "advanced",

  // GIAC, HashiCorp, NVIDIA, Palo Alto Networks, The Linux Foundation
  "giac-gaips": "advanced", // GIAC badge level Advanced
  "terraform-associate-004": "intermediate",
  "terraform-professional-002": "advanced",
  "nvidia-nca-aiio": "foundational", // NVIDIA Certified Associate = entry tier
  "nvidia-nca-genl": "foundational",
  "palo-alto-netsec-analyst": "intermediate",
  "palo-alto-netsec-pro": "intermediate",
  "palo-alto-ngfw-engineer": "advanced",
  cka: "intermediate",
  ckad: "intermediate",
  cks: "advanced", // requires an active CKA

  // IAPP, IATF, IIA, IPMA, IREB, iSAQB
  "iapp-aigp": "intermediate",
  "iapp-cipm": "intermediate",
  "iapp-cipp-e": "intermediate",
  "iatf-16949-auditor": "intermediate",
  "cia-part-1": "advanced", // CIA requires audit experience
  "cia-part-2": "advanced",
  "cia-part-3": "advanced",
  "ipma-level-d": "foundational",
  "ireb-cpre-foundation-level": "foundational",
  "isaqb-cpsa-f": "intermediate", // Foundation Level, but iSAQB expects practical programming and design experience

  // ISACA, ISC2
  "cobit-2019-foundation": "foundational",
  "cobit-7-foundation": "foundational",
  cisa: "advanced",
  cism: "advanced",
  crisc: "advanced",
  "isaca-cdpse": "intermediate",
  "isaca-aair": "advanced", // requires CISA, CRISC or equivalent
  "isaca-aaism": "advanced", // requires CISM or equivalent
  "isc2-cc": "foundational",
  "isc2-ccsp": "advanced",
  "isc2-cissp": "advanced",

  // ISO, PECB
  "iso-9001-lead-auditor": "intermediate",
  "iso-13485-lead-auditor": "intermediate",
  "iso-14001-lead-auditor": "intermediate",
  "iso-22301-lead-implementer": "intermediate",
  "iso-27001-lead-implementer": "intermediate",
  "iso-9001-2026-transition": "intermediate",
  "iso-iec-42001-foundation": "foundational",

  // ISTQB
  "istqb-ctfl-4": "foundational",
  "istqb-ct-ai": "intermediate", // requires CTFL
  "istqb-ct-genai": "intermediate",
  "istqb-ctal-ta": "advanced",
  "istqb-ctal-tm": "advanced",

  // Microsoft: Fundamentals / Associate / Expert / Specialty
  "az-900": "foundational",
  "ai-901": "foundational",
  "sc-900": "foundational",
  "pl-900": "foundational",
  "ab-900": "foundational",
  "mo-200": "foundational", // Office user certification
  "mo-210": "foundational",
  "ab-730": "foundational", // business-user AI certification, beginner level, no prerequisites (checked 18 Dec 2026)
  "ab-731": "foundational", // business-leader AI certification, fundamentals level, no prerequisites (checked 18 Dec 2026)
  "az-104": "intermediate",
  "az-140": "intermediate",
  "az-700": "intermediate",
  "az-802": "intermediate",
  "az-401": "advanced", // Agentic DevOps Engineer Expert; successor of AZ-400
  "ai-103": "intermediate",
  "ai-200": "intermediate",
  "ai-300": "intermediate",
  "dp-300": "intermediate",
  "dp-600": "intermediate",
  "dp-700": "intermediate",
  "dp-750": "intermediate",
  "dp-800": "intermediate",
  "pl-300": "intermediate",
  "md-102": "intermediate",
  "sc-200": "intermediate",
  "sc-300": "intermediate",
  "sc-401": "intermediate",
  "sc-500": "intermediate",
  "ab-250": "intermediate",
  "ab-400": "intermediate",
  "ab-410": "intermediate",
  "ab-620": "intermediate",
  "ab-650": "intermediate",
  "ab-100": "advanced", // expert level; requires an Associate certification
  "az-305": "advanced",
  "az-400": "advanced",
  "sc-100": "advanced",

  // PeopleCert (AXELOS), PMI, The Open Group
  "prince2-7-foundation": "foundational",
  "agile-project-management-foundation-v2": "foundational",
  "itsm-foundation-v4": "foundational",
  "itsm-foundation-v5": "foundational",
  "itsm-foundation-bridge-v5": "foundational",
  "ai-governance-v5": "intermediate", // ITIL (Version 5) extension module that builds on ITIL Foundation
  "project-management-practitioner-7th-edition": "intermediate",
  capm: "foundational",
  "pmi-acp": "intermediate",
  "pmi-cpmai": "intermediate",
  "pmi-rmp": "advanced",
  pmp: "advanced",
  "togaf-10-foundation-ogea-101": "foundational",
  "togaf-10-practitioner-ogea-102": "intermediate",
};

export function getLevel(slug: string): Level {
  const e = levels[slug];
  if (!e) throw new Error(`No level for certification "${slug}": add it to src/config/levels.ts`);
  return typeof e === "string" ? e : e.level;
}

/** Entries classified without a clear vendor tier, for review. */
export const levelsToReview = Object.entries(levels)
  .filter((x): x is [string, { level: Level; review: string }] => typeof x[1] !== "string")
  .map(([slug, e]) => ({ slug, ...e }));
