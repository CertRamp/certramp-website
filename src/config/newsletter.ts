/**
 * CertRamp newsletter: new practice exams and discount codes.
 *
 * Separate from the exam change alerts (src/config/alerts.ts): those subscribers only
 * agreed to exam change emails, so course offers must never be sent to them.
 *
 * Requirements (same as the alerts): explicit consent with the purpose named,
 * double opt-in, unsubscribe link in every email, Brevo as processor (EU hosting, DPA).
 *
 * Brevo set-up: list "CertRamp News (Double Opt-in)" and form "CertRamp news" with
 * double opt-in. Paste the form's POST URL (Brevo → Forms → the form → Share → HTML,
 * the `action` attribute, https://….sibforms.com/serve/…) into `formUrl` and set `live: true`.
 * The sign-up stays hidden until both are set.
 *
 * Set up 14 Dec 2026: list #138 "CertRamp News (Double Opt-in)", form "CertRamp news"
 * (duplicated from "Free access codes alert"), double opt-in with the standard Brevo template.
 *
 * Every link in newsletter emails to a Udemy course should be the course's referral URL
 * from data/udemy-courses.csv (column "Referral URL"), so sales count as your own promotion.
 */
export const newsletterConfig: {
  provider: "brevo";
  live: boolean;
  /** Brevo form POST URL. */
  formUrl: string;
} = {
  provider: "brevo",
  live: true,
  formUrl:
    "https://11007e05.sibforms.com/serve/MUIFAPjqKDaAHaJ1mZGzkXzZdQw9-t9vj60DMysSEKkl8Gm0d8Sq-0cPHqoYCs5XSkrVJ3fMPCH8RPYc8ydrdbq3sJTV4jL3kc4K0w4DfDiyPHW1rTRvMlLTyObjZcPi3QYdLv1ITJwTZ0kV3Zae7eQY9guqIdyiSmEhNb0YvuEr6PYTgSK3S76l5vv9vd4f5xXFDaKdRhoDE7VteQ==",
};

export function newsletterFormUrl(): string | null {
  const { live, formUrl } = newsletterConfig;
  return live && /^https:\/\/[^/]+\.sibforms\.com\//.test(formUrl) ? formUrl : null;
}

export const newsletterEnabled = newsletterFormUrl() !== null;
