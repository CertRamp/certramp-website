import type { IconName } from "@/components/ui/Icon";

/**
 * Catalogue categories. The `csvName` must match the "Category" column in
 * data/udemy-courses.csv exactly. Order here = order on the website.
 * The build fails if the CSV uses a category that is not listed here.
 */
export interface Category {
  id: string;
  csvName: string;
  name: string;
  description: string;
  icon: IconName;
  /** Accent used only as a thin line or dot to tell areas apart (never as a fill behind text). */
  accent: string;
}

export const categoryList: Category[] = [
  {
    id: "ai-machine-learning",
    csvName: "AI & Machine Learning",
    name: "AI & Machine Learning",
    description: "AI governance, AI security, cloud AI engineering and generative AI.",
    icon: "cpu",
    accent: "#7c3aed",
  },
  {
    id: "security-privacy",
    csvName: "Security & Privacy",
    name: "Security & Privacy",
    description: "Cybersecurity, network and cloud security, security management and data privacy.",
    icon: "lock",
    accent: "#e11d74",
  },
  {
    id: "audit-risk-governance",
    csvName: "Audit, Risk & Governance",
    name: "Audit, Risk & Governance",
    description: "IT audit, internal audit, risk, fraud and governance frameworks.",
    icon: "shield",
    accent: "#b45309",
  },
  {
    id: "project-management",
    csvName: "Project Management",
    name: "Project Management",
    description: "Project management methods, PMI and IPMA certifications.",
    icon: "compass",
    accent: "#0d9488",
  },
  {
    id: "it-service-management",
    csvName: "IT Service Management",
    name: "IT Service Management",
    description: "IT service management frameworks and ServiceNow administration.",
    icon: "repeat",
    accent: "#0891b2",
  },
  {
    id: "cloud",
    csvName: "Cloud",
    name: "Cloud",
    description: "AWS, Azure, Google Cloud, Kubernetes, DevOps and data platform certifications.",
    icon: "cloud",
    accent: "#2745e8",
  },
  {
    id: "software-testing-requirements",
    csvName: "Software Testing & Requirements",
    name: "Software Testing & Requirements",
    description: "ISTQB software testing and IREB requirements engineering.",
    icon: "clipboard",
    accent: "#65a30d",
  },
  {
    id: "microsoft-365-office",
    csvName: "Microsoft 365 & Office",
    name: "Microsoft 365 & Office",
    description: "Microsoft 365, Copilot, endpoint administration and Office apps.",
    icon: "apps",
    accent: "#c026d3",
  },
  {
    id: "networking-it-fundamentals",
    csvName: "Networking & IT Fundamentals",
    name: "Networking & IT Fundamentals",
    description: "Networking and core IT support certifications.",
    icon: "network",
    accent: "#475569",
  },
  {
    id: "architecture-aptitude",
    csvName: "Other",
    name: "Architecture & Aptitude",
    description: "Enterprise and platform architecture, professional practice and aptitude tests.",
    icon: "blueprint",
    accent: "#4f46e5",
  },
];

export function getCategoryByCsvName(csvName: string): Category {
  const c = categoryList.find((x) => x.csvName === csvName);
  if (!c) throw new Error(`Unknown category "${csvName}" in data/udemy-courses.csv: add it to src/config/categories.ts`);
  return c;
}

export function getCategory(id: string): Category | undefined {
  return categoryList.find((x) => x.id === id);
}

/**
 * Category landing page, e.g. /practice-exams/cloud. Each category has a small route file in
 * src/app/practice-exams/<id>/page.tsx (a static folder, so it does not inherit the certification
 * route's Open Graph image). A new category needs that folder too; scripts/check-category-routes.mjs fails the build otherwise.
 */
export const categoryPath = (id: string) => `/practice-exams/${id}`;
