/**
 * Udemy coupons shown on the website.
 *
 * Each entry belongs to one Udemy course (matched by its course path, e.g. "/course/cisa-practice-exams-information-systems-auditor/").
 * While a coupon is active at build time, the course link gets `couponCode=<code>` and the course list shows the offer.
 * After `endsAt` the coupon is ignored on the next build, so expired codes disappear automatically.
 *
 * Udemy limits (Nov 2026): free targeted coupons = 100 redemptions, 31 days; max. 3 coupons per course starting per month.
 */
export interface CourseCoupon {
  /** Udemy course path, with leading and trailing slash. */
  coursePath: string;
  code: string;
  kind: "free" | "discount";
  /** Maximum redemptions, if limited. */
  maxUses?: number;
  /** ISO timestamp when Udemy starts the coupon (optional; ignored before this time). */
  startsAt?: string;
  /** ISO timestamp when Udemy ends the coupon. */
  endsAt: string;
  /** Last day the offer can be used, for display (YYYY-MM-DD). */
  lastDay: string;
}

// Free targeted coupons created 2026-11-26 for the A-tier push list (start 2026-11-26 00:00 PST, end 2026-12-27 00:00 PST).
const FREE_NOV_2026 = { kind: "free" as const, maxUses: 100, endsAt: "2026-12-27T08:00:00Z", lastDay: "2026-12-26" };

// Free targeted coupons created 2026-12-14 for courses with traffic but no reviews yet (100 redemptions, 31 days, end 2027-01-14 ~16:16 UTC).
const FREE_DEC_2026 = { kind: "free" as const, maxUses: 100, endsAt: "2027-01-14T16:00:00Z", lastDay: "2027-01-13" };

export const coupons: CourseCoupon[] = [
  { coursePath: "/course/sap-c03-practice-exams-ex-sap-c02-aws-sa-pro/", code: "START-SAPC03", ...FREE_NOV_2026 },
  { coursePath: "/course/pmi-cpmai-practice-exams-ex-cpmai-v7-managing-ai/", code: "START-CPMAI", ...FREE_NOV_2026 },
  { coursePath: "/course/isoiec-42001-foundation-practice-exams-6-aims-mock-tests/", code: "START-42001", ...FREE_NOV_2026 },
  { coursePath: "/course/ogea-101-practice-exams-togaf-10-foundation-part-1/", code: "START-OGEA101", ...FREE_NOV_2026 },
  { coursePath: "/course/ab-650-practice-exams-microsoft-365-ai-services-admin/", code: "START-AB650", ...FREE_NOV_2026 },
  { coursePath: "/course/sc-401-practice-tests-ex-sc-400-information-security/", code: "START-SC401", ...FREE_NOV_2026 },
  { coursePath: "/course/ai-200-practice-tests-2026-ex-az-204-azure-ai-developer/", code: "START-AI200", ...FREE_NOV_2026 },
  // Added 2026-12-14: coupons created directly in Udemy (DP-700 link moved to the new course).
  { coursePath: "/course/dp-700-practice-exams-microsoft-fabric-data-engineer-e/", code: "START-DP700NEW", kind: "free", maxUses: 100, endsAt: "2027-01-07T11:34:00Z", lastDay: "2027-01-06" },
  { coursePath: "/course/saa-c03-practice-exams-aws-solutions-architect/", code: "START-SAAC03-JAN", kind: "free", maxUses: 100, endsAt: "2027-01-23T08:22:00Z", lastDay: "2027-01-22" },
  { coursePath: "/course/aip-c01-practice-exams-aws-generative-ai-developer/", code: "START-AIPC01", ...FREE_NOV_2026 },
  { coursePath: "/course/cs0-004-practice-exams-comptia-cysa-v4-ex-cs0-003/", code: "START-CYSA4", ...FREE_NOV_2026 },
  { coursePath: "/course/aigp-practice-exams-iapp-ai-governance-professional/", code: "START-AIGP", ...FREE_NOV_2026 },
  { coursePath: "/course/aaism-practice-exams-ai-security-management-exam-prep/", code: "START-AAISM", ...FREE_NOV_2026 },
  { coursePath: "/course/istqb-ct-ai-v2-0-ai-testing-certification-practice-exams/", code: "START-CTAI2", ...FREE_NOV_2026 },
  { coursePath: "/course/aws-certified-ai-business-strategist-aib-c01-practice-exams/", code: "START-AIBC01", ...FREE_NOV_2026 },
  { coursePath: "/course/ai-201-practice-exams-salesforce-agentforce-specialist/", code: "START-AI201", ...FREE_NOV_2026 },
  { coursePath: "/course/ireb-cpre-foundation-level-330-270-uebungsfragen/", code: "START-IREB", ...FREE_NOV_2026 },
  { coursePath: "/course/cisa-practice-exams-information-systems-auditor/", code: "START-CISA", ...FREE_NOV_2026 },
  { coursePath: "/course/cissp-practice-exams-information-security-professional/", code: "START-CISSP", ...FREE_NOV_2026 },
  // Added 2026-12-14: first reviews for courses with traffic but no ratings.
  // Created 17 Dec 2026 (free targeted, 100 uses, until 17 Jan 00:10/00:11 PST). Shown on the site once the November codes expire.
  { coursePath: "/course/sap-c03-practice-exams-ex-sap-c02-aws-sa-pro/", code: "START-SAPC03-JAN", kind: "free", maxUses: 100, startsAt: "2026-12-27T08:00:00Z", endsAt: "2027-01-17T08:10:00Z", lastDay: "2027-01-16" },
  { coursePath: "/course/aip-c01-practice-exams-aws-generative-ai-developer/", code: "START-AIPC01-JAN", kind: "free", maxUses: 100, startsAt: "2026-12-27T08:00:00Z", endsAt: "2027-01-17T08:11:00Z", lastDay: "2027-01-16" },
  { coursePath: "/course/sc-300-practice-exams-identity-and-access-admin/", code: "START-SC300", ...FREE_DEC_2026 },
  { coursePath: "/course/ccao-f-practice-exams-claude-certified-associate/", code: "START-CCAOF", ...FREE_DEC_2026 },
  { coursePath: "/course/az-305-practice-tests-azure-solutions-architect-expert/", code: "START-AZ305", ...FREE_DEC_2026 },
  { coursePath: "/course/ccna-200-301-practice-exams-v20-cisco-ccna-mock-tests/", code: "START-CCNA2", ...FREE_DEC_2026 },
  { coursePath: "/course/itil-4-foundation-6-simulacros-de-examen-en-espanol/", code: "START-ITIL4ES", ...FREE_DEC_2026 },
  { coursePath: "/course/ab-900-praxistests-microsoft-365-copilot-admin/", code: "START-AB900DE", ...FREE_DEC_2026 },
  { coursePath: "/course/itsm-foundation-v5-practice-exams-2026-240-questions/", code: "START-ITSM5", ...FREE_DEC_2026 },
  { coursePath: "/course/sc-500-practice-exams-2026-cloud-ai-security-engineer/", code: "START-SC500", ...FREE_DEC_2026 },
  { coursePath: "/course/isc2-cc-certified-in-cybersecurity-practice-exams-2026/", code: "START-ISC2CC", ...FREE_DEC_2026 },
  // Added 2026-12-21: new MD-102 course (7518153), free targeted, 100 uses, 21 Dec 05:58 PST until 21 Jan 05:58 PST.
  { coursePath: "/course/md-102-practice-exams-microsoft-endpoint-administrator/", code: "START-MD102", kind: "free", maxUses: 100, startsAt: "2026-12-21T13:58:00Z", endsAt: "2027-01-21T13:58:00Z", lastDay: "2027-01-20" },
];

/**
 * Site-wide discount coupons for every course in best-price-courses.json, uploaded with the bulk coupon tool.
 * The first coupon active at build time is used; a course-specific coupon above (e.g. a free code) takes precedence.
 * - CERTRAMP-DEC26: type best_price ($9.99 / €9.99), Udemy runs these for 5 days only.
 * - CERTRAMP-WINTER: type custom_price 12.99, 31 days (not on the new DP-700 course, which had no coupon slot left in December).
 * The site is static: rebuild after a switch date so the new code appears.
 */
export const siteWideCoupons: Omit<CourseCoupon, "coursePath">[] = [
  { code: "CERTRAMP-DEC26", kind: "discount", startsAt: "2026-12-14T11:00:00Z", endsAt: "2026-12-19T11:00:00Z", lastDay: "2026-12-18" },
  { code: "CERTRAMP-WINTER", kind: "discount", startsAt: "2026-12-19T11:00:00Z", endsAt: "2027-01-19T11:00:00Z", lastDay: "2027-01-18" },
];
