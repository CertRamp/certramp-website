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
  live: false,
  formUrl: "",
};

export function newsletterFormUrl(): string | null {
  const { live, formUrl } = newsletterConfig;
  return live && /^https:\/\/[^/]+\.sibforms\.com\//.test(formUrl) ? formUrl : null;
}

export const newsletterEnabled = newsletterFormUrl() !== null;
