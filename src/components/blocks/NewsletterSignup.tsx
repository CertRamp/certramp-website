import { newsletterFormUrl } from "@/config/newsletter";
import Link from "@/components/ui/Link";
import { cn } from "@/lib/cn";

const copy = {
  en: {
    title: "New practice exams and discount codes",
    body: "Be the first to hear about new CertRamp practice exams and get our discount codes. At most two emails a month.",
    email: "Email address",
    consent:
      "I agree that CertRamp Learning emails me about new practice exams and discount codes (at most two emails a month). I can unsubscribe at any time with the link in every email. Details in the",
    privacy: "privacy policy",
    submit: "Subscribe",
    doi: "You will receive an email to confirm your address. No confirmation, no emails.",
    ok: "Almost done: please click the confirmation link we just sent you.",
    err: "That did not work. Please check the address and try again.",
  },
  de: {
    title: "Neue Prüfungsfragen und Rabattcodes",
    body: "Erfahre als Erste:r von neuen CertRamp-Praxistests und erhalte unsere Rabattcodes. Höchstens zwei E-Mails im Monat.",
    email: "E-Mail-Adresse",
    consent:
      "Ich willige ein, dass CertRamp Learning mich per E-Mail über neue Praxistests und Rabattcodes informiert (höchstens zwei E-Mails im Monat). Ich kann mich jederzeit über den Link in jeder E-Mail abmelden. Einzelheiten in der",
    privacy: "Datenschutzerklärung",
    submit: "Anmelden",
    doi: "Du erhältst eine E-Mail, um deine Adresse zu bestätigen. Ohne Bestätigung keine E-Mails.",
    ok: "Fast geschafft: Bitte klick auf den Bestätigungslink, den wir dir gerade geschickt haben.",
    err: "Das hat nicht geklappt. Bitte prüf die Adresse und versuch es erneut.",
  },
} as const;

/**
 * Double-opt-in newsletter sign-up posting to the Brevo hosted form.
 * Renders nothing until the form is configured in src/config/newsletter.ts.
 * `tone="dark"` is for the navy footer.
 */
export function NewsletterSignup({
  locale = "en",
  tone = "light",
  location,
  className,
  split,
}: {
  locale?: "en" | "de";
  tone?: "light" | "dark";
  /** Where the form sits, for analytics (e.g. "footer", "guide"). */
  location: string;
  className?: string;
  /** Two columns from lg up: heading and text left, the form right (footer). */
  split?: boolean;
}) {
  const action = newsletterFormUrl();
  if (!action) return null;
  const l = copy[locale];
  const id = `newsletter-${location}`;
  const dark = tone === "dark";
  return (
    <form
      action={action}
      method="post"
      target="_blank"
      rel="noopener"
      data-alert-form
      data-event="newsletter_signup"
      data-location={location}
      data-ok={l.ok}
      data-err={l.err}
      className={cn(
        className ?? (dark ? "" : "rounded-[var(--radius-card)] border border-line bg-white p-6"),
        split && "grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-start",
      )}
    >
      <div>
        <p className={`font-display text-lg font-semibold ${dark ? "text-white" : "text-ink"}`}>{l.title}</p>
        <p className={`mt-1 text-sm ${dark ? "text-white/65" : "text-muted"}`}>{l.body}</p>
      </div>
      <div>
      {/* Brevo form fields: honeypot must stay empty; locale sets the language of Brevo's own pages. */}
      <input type="text" name="email_address_check" defaultValue="" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="locale" value={locale} />
      <label htmlFor={`${id}-email`} className={cn("block text-sm font-semibold", !split && "mt-4", dark ? "text-white" : "text-ink")}>
        {l.email}
      </label>
      <div className={cn("mt-1", split && "flex flex-col gap-2 sm:flex-row")}>
        <input
          id={`${id}-email`}
          name="EMAIL"
          type="email"
          required
          autoComplete="email"
          className={`w-full rounded-lg border px-3 py-2 ${dark ? "border-white/20 bg-white text-ink" : "border-line"}`}
        />
        {split && (
          <button
            type="submit"
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold ${dark ? "bg-white text-navy-900" : "bg-navy-900 text-white"}`}
          >
            {l.submit}
          </button>
        )}
      </div>
      <label className={`mt-3 flex items-start gap-2 text-sm ${dark ? "text-white/75" : "text-body"}`}>
        <input type="checkbox" required className="mt-1" />
        <span>
          {l.consent}{" "}
          <Link href="/legal/privacy" className="underline">
            {l.privacy}
          </Link>
          .
        </span>
      </label>
      {!split && (
        <button
          type="submit"
          className={`mt-4 rounded-full px-5 py-2 text-sm font-semibold ${dark ? "bg-white text-navy-900" : "bg-navy-900 text-white"}`}
        >
          {l.submit}
        </button>
      )}
      <p className={`mt-2 text-xs ${dark ? "text-white/55" : "text-muted"}`}>{l.doi}</p>
      <p data-alert-status role="status" aria-live="polite" className={`mt-2 text-sm font-semibold ${dark ? "text-white" : "text-ink"}`} />
      </div>
    </form>
  );
}
