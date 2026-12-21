/**
 * Legal pages: Imprint, Privacy Policy, Cookies (and Terms, once CertRamp sells directly).
 *
 * The Privacy Policy and Cookie texts describe what this website actually does today:
 *   - static website hosted by IONOS (server log files)
 *   - cookieless visitor statistics by IONOS Deploy Now, created from the server logs
 *     with IP addresses anonymised immediately (enabled in the Deploy Now project settings)
 *   - self-hosted fonts, no third-party scripts, no analytics, no cookies, no local storage
 *   - plain links to Udemy (nothing embedded)
 *   - contact by email
 *   - optional: cookieless web analytics with Umami Cloud — the texts below switch
 *     automatically when NEXT_PUBLIC_ANALYTICS_PROVIDER=umami and a website ID are set
 * They were drafted with AI assistance and are not legal advice. UPDATE THEM whenever the
 * website changes — especially before enabling analytics, a newsletter, ClassMarker
 * embeds or direct sales (then Terms incl. withdrawal policy are required as well).
 *
 * `reviewed: false` → page shows a "LEGAL REVIEW REQUIRED" banner and is noindex.
 * `listed: false`   → page is not linked in the footer.
 */

import { umamiEnabled } from "@/lib/analytics";
import { newsletterEnabled } from "@/config/newsletter";

export interface LegalPageConfig {
  slug: "imprint" | "privacy" | "terms" | "cookies";
  title: string;
  description: string;
  reviewed: boolean;
  listed: boolean;
  /** Page content as HTML. `null` renders the preparation checklist instead. */
  html: string | null;
  /** What still needs to be prepared — shown only while `html` is null. */
  checklist: string[];
  /** ISO date of the last content update, shown on the page. */
  updated?: string;
}

/** Provider identification (§ 5 DDG). Fields set to null are not shown. */
export const legalEntity = {
  name: "Joshua Ravnjak",
  tradingName: "CertRamp Learning",
  address: "Hansastr. 49, 81373 München, Germany",
  email: "hello@certramplearning.com",
  vatId: "DE295182475",
};

const termsHtml = `
<h2>1. Scope and contracting party</h2>
<p>These terms apply to all contracts for the Personal Readiness Review (“Review”) between Joshua Ravnjak, trading as CertRamp Learning, Hansastr. 49, 81373 München, Germany (“CertRamp”, “we”) and the customer (“you”). Deviating terms of the customer do not apply.</p>

<h2>2. Service</h2>
<p>The Review is a written analysis of the results you send us from CertRamp practice tests. It contains an assessment of your exam readiness (ready / almost ready / not yet ready), your weakest areas, observed error patterns, a study plan up to your exam date and exam strategy tips. One follow-up question by email is included. The Review is delivered by email, as a rule within the turnaround time stated on the offer page after we have received payment and your complete results.</p>
<p>The Review is study guidance. It is not a course, tutoring or teaching of the syllabus, and it is not a prediction or guarantee of an exam result. CertRamp is independent and has no official role in any certification; exams are set and scored solely by the respective certification body.</p>

<h2>3. Conclusion of contract</h2>
<p>The offer page is not a binding offer. By sending us a request by email you ask us to make an offer. The contract is concluded when we confirm your request by email with the price and payment details and you accept by paying.</p>

<h2>4. Prices and payment</h2>
<p>The price stated on the offer page at the time of your request applies. All prices are final prices in euros including statutory VAT. Payment is due on receipt of the invoice, using the payment method stated in it.</p>

<h2>5. Your cooperation</h2>
<p>To prepare the Review we need your results (score per test and, where available, per domain), the questions you answered wrongly or were unsure about, your exam date and your available study time. If you have not sent this information within 30 days of payment, we may remind you once; after a further 14 days without a response the service is considered offered, and you may still request it within 6 months.</p>

<h2>6. Right of withdrawal for consumers</h2>
<p>If you are a consumer, you have the following right of withdrawal.</p>
<h3>Withdrawal policy</h3>
<p><strong>Right of withdrawal.</strong> You have the right to withdraw from this contract within fourteen days without giving any reason. The withdrawal period is fourteen days from the day of the conclusion of the contract. To exercise your right of withdrawal, you must inform us (Joshua Ravnjak, CertRamp Learning, Hansastr. 49, 81373 München, Germany, hello@certramplearning.com) of your decision to withdraw from this contract by an unequivocal statement (e.g. an email). You may use the model withdrawal form below, but it is not obligatory. To meet the withdrawal deadline, it is sufficient for you to send your communication concerning your exercise of the right of withdrawal before the withdrawal period has expired.</p>
<p><strong>Effects of withdrawal.</strong> If you withdraw from this contract, we shall reimburse to you all payments received from you without undue delay and in any event not later than fourteen days from the day on which we are informed about your decision to withdraw. We will use the same means of payment as you used for the initial transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of such reimbursement. If you requested to begin the performance of services during the withdrawal period, you shall pay us an amount which is in proportion to what has been provided until you have communicated us your withdrawal, in comparison with the full coverage of the contract.</p>
<p><strong>Early expiry.</strong> Your right of withdrawal expires once the service has been fully performed, if you have expressly agreed that we begin performance before the end of the withdrawal period and have acknowledged that you lose your right of withdrawal on full performance. We ask for this agreement in our confirmation email before we start.</p>
<h3>Model withdrawal form</h3>
<p>(If you want to withdraw from the contract, please fill in this form and return it to us.)<br>
To: Joshua Ravnjak, CertRamp Learning, Hansastr. 49, 81373 München, Germany, hello@certramplearning.com<br>
I hereby give notice that I withdraw from my contract for the provision of the following service: Personal Readiness Review<br>
Ordered on: ____ / received on: ____<br>
Name of consumer: ____<br>
Address of consumer: ____<br>
Date: ____<br>
(Signature of consumer, only if this form is notified on paper)</p>

<h2>7. Liability</h2>
<p>We are liable without limitation for intent and gross negligence and for injury to life, body or health. For slight negligence we are only liable for breach of an essential contractual obligation, limited to the typical, foreseeable damage. We are not liable for the outcome of any exam.</p>

<h2>8. Data</h2>
<p>We process the information you send us only to provide the Review and for invoicing. Details are in our <a href="/legal/privacy/">Privacy Policy</a>.</p>

<h2>9. Final provisions</h2>
<p>German law applies, excluding the UN Convention on Contracts for the International Sale of Goods. For consumers, this choice of law applies only insofar as it does not deprive them of the protection of mandatory provisions of the law of the country of their habitual residence. We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>
`;

const UPDATED = "2026-11-13";

const imprintHtml = `
<h2>Information pursuant to § 5 DDG (German Digital Services Act)</h2>
<p>Joshua Ravnjak<br>CertRamp Learning<br>Hansastr. 49<br>81373 München<br>Germany</p>

<h2>Contact</h2>
<p>Email: <a href="mailto:hello@certramplearning.com">hello@certramplearning.com</a></p>

<h2>VAT identification number</h2>
<p>VAT ID pursuant to § 27a of the German VAT Act (UStG): DE295182475</p>

<h2>Responsible for content pursuant to § 18 (2) MStV</h2>
<p>Joshua Ravnjak, address as above</p>

<h2>Consumer dispute resolution</h2>
<p>We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>

<h2>Independent practice material</h2>
<p>CertRamp Learning is an independent provider of practice exams. We are not affiliated with, endorsed by or sponsored by any certification body and do not issue certifications. All certification names, exam codes and trademarks belong to their respective owners.</p>
`;

const analyticsSection = umamiEnabled
  ? `
<h2>4. Web analytics with Umami</h2>
<p>To understand how visitors use this website, for example which pages are visited and which links to our courses on Udemy are clicked, we use the web analytics service Umami Cloud, provided by Umami Software, Inc. Umami works <strong>without cookies</strong> and without comparable technologies such as local storage, and does not create user profiles across websites. When you open a page, a small script sends the following information to Umami: the page visited, the referring page (referrer), the time of the visit, browser, operating system, device type, screen size, language, the country derived from your IP address, and clicks on the links mentioned above. Your IP address is not stored in the analytics data. The statistics are evaluated only in aggregated form; we cannot identify individual visitors.</p>
<p>The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in the needs-based design and improvement of our website and in measuring which content is useful to visitors. Umami processes the data on our behalf under a data processing agreement pursuant to Art. 28 GDPR. We have chosen data storage in the EU; however, Umami Software, Inc. is based in the USA, so access to data from the USA cannot be ruled out. Analytics data is retained for a maximum of six months. If your browser sends a "Do Not Track" signal, no data is collected. You can object to the processing at any time (Art. 21 GDPR) by contacting us.</p>

<h2>5. No cookies, no other tracking tools</h2>
<p>This website does not set cookies and does not use comparable technologies such as local storage. Apart from the visitor statistics described in sections 3 and 4, we do not use web analytics, advertising, social media plugins or other tracking tools. Fonts are hosted on our own server, so no connection to third-party font services (such as Google Fonts) is made. See also our <a href="/legal/cookies/">cookie information</a>.</p>
`
  : `
<h2>4. No cookies, no tracking tools</h2>
<p>This website does not set cookies and does not use comparable technologies such as local storage. Apart from the cookieless visitor statistics described in section 3, we do not use web analytics, advertising, social media plugins or other tracking tools. Fonts are hosted on our own server, so no connection to third-party font services (such as Google Fonts) is made. See also our <a href="/legal/cookies/">cookie information</a>.</p>
`;
const n = umamiEnabled ? 1 : 0; // section numbers shift by one when the Umami section is shown
const m = n + (newsletterEnabled ? 1 : 0); // sections after the alerts shift by one more when the newsletter section is shown
const recipients = umamiEnabled
  ? `<p>We do not sell personal data. Data is only passed to our processors: IONOS (hosting, visitor statistics and email, see section 2), Umami Software, Inc. (web analytics, see section 4) and Brevo (exam change alerts${newsletterEnabled ? " and newsletter, see sections 7 and 8" : ", see section 7"}). Analytics data is stored in the EU; access from the USA by Umami Software, Inc. cannot be ruled out (see section 4).</p>`
  : `<p>We do not sell personal data. Data is only passed to our processors IONOS (hosting, visitor statistics and email, see section 2) and Brevo (exam change alerts${newsletterEnabled ? " and newsletter, see sections 6 and 7" : ", see section 6"}). Personal data is not transferred to countries outside the EU/EEA.</p>`;

const privacyHtml = `
<p>This privacy policy explains what personal data is processed when you visit this website and when you contact us. We keep data processing to the minimum needed to run the website.</p>

<h2>1. Controller</h2>
<p>Joshua Ravnjak, CertRamp Learning<br>Hansastr. 49, 81373 München, Germany<br>Email: <a href="mailto:hello@certramplearning.com">hello@certramplearning.com</a></p>

<h2>2. Hosting and server log files</h2>
<p>This website is hosted by IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Germany. When you open a page, your browser automatically sends information that the server records in log files: IP address, date and time of the request, the page requested, the referring page (referrer), and browser and operating system information.</p>
<p>This data is required to deliver the website and to keep it secure and stable, for example to detect and defend against attacks. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest is the secure and reliable operation of the website. The log data is stored only as long as necessary for these purposes and is then deleted or anonymised. We have concluded a data processing agreement with IONOS pursuant to Art. 28 GDPR.</p>

<h2>3. Visitor statistics</h2>
<p>Our host IONOS creates anonymous visitor statistics for us from the server log files (IONOS Deploy Now visitor statistics). The following data is evaluated: the referring page (referrer), the page or file requested, browser type and version, operating system, device type, time of access and the IP address in anonymised form. According to IONOS, the IP address is anonymised immediately after transmission, so the statistics are processed without reference to any person. No cookies are set or read, and no script is loaded in your browser for this purpose.</p>
<p>We use these statistics to understand which pages are used and to improve the website. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in the needs-based design and improvement of our website. The processing is carried out by IONOS on our behalf under the data processing agreement mentioned in section 2.</p>

${analyticsSection}
<h2>${5+n}. Contact by email</h2>
<p>If you contact us by email, we process the data you send us (usually your email address, your name and the content of your message) to answer your enquiry. The legal basis is Art. 6(1)(b) GDPR where your enquiry relates to a contract or pre-contractual measures, and Art. 6(1)(f) GDPR otherwise; our legitimate interest is responding to enquiries. We delete the data once your enquiry has been dealt with, unless statutory retention obligations (for example under German commercial or tax law) require us to keep it longer.</p>
<p><strong>Personal Readiness Review.</strong> If you request a Readiness Review, we additionally process the information you send us for it: the certification, your exam date and available study time, your practice test results, the questions you answered wrongly or were unsure about and, if you choose to send it, your official score report. We use this data only to prepare the Review, answer your follow-up question and invoice the service (Art. 6(1)(b) GDPR, and Art. 6(1)(c) GDPR for invoicing). We delete your results and correspondence six months after the Review has been delivered; invoices are kept for the statutory retention periods under German commercial and tax law.</p>

<h2>${6+n}. Exam change alerts (email)</h2>
<p>On some practice exam pages you can subscribe to an email alert for one certification exam. If you subscribe, we process your email address, the certification you chose, the page language, the time of sign-up and confirmation, and the IP address used for confirmation. Purpose: to email you when the official exam you chose changes (for example a new exam version, a new outline or a retirement), and to be able to prove your consent. The legal basis is your consent (Art. 6(1)(a) GDPR).</p>
<p>We use a double opt-in procedure: you only receive alerts after you confirm your address with the link in our confirmation email. You can withdraw your consent at any time with the unsubscribe link in every email or by writing to <a href="mailto:hello@certramplearning.com">hello@certramplearning.com</a>; this does not affect the lawfulness of processing before the withdrawal. We delete your data when you unsubscribe and keep a record of the consent and the withdrawal for up to three years to be able to prove that we acted lawfully.</p>
<p>We send the emails with Brevo (Brevo GmbH, Köpenicker Str. 126, 10179 Berlin, Germany, part of Brevo SAS, Paris, France), which processes the data on our behalf under a data processing agreement pursuant to Art. 28 GDPR. The data is stored on servers in the European Union.</p>

${newsletterEnabled ? `
<h2>${7+n}. Newsletter: new practice exams and discount codes</h2>
<p>On our website you can subscribe to our newsletter. If you subscribe, we process your email address, the page language, the time of sign-up and confirmation, and the IP address used for confirmation. Purpose: to email you about new CertRamp practice exams and discount codes for our courses (at most two emails a month), and to be able to prove your consent. The legal basis is your consent (Art. 6(1)(a) GDPR). The newsletter is separate from the exam change alerts in section ${6+n}: subscribing to one does not subscribe you to the other.</p>
<p>We use a double opt-in procedure: you only receive the newsletter after you confirm your address with the link in our confirmation email. You can withdraw your consent at any time with the unsubscribe link in every email or by writing to <a href="mailto:hello@certramplearning.com">hello@certramplearning.com</a>; this does not affect the lawfulness of processing before the withdrawal. We delete your data when you unsubscribe and keep a record of the consent and the withdrawal for up to three years to be able to prove that we acted lawfully.</p>
<p>We send the newsletter with Brevo (see section ${6+n}), which processes the data on our behalf under a data processing agreement pursuant to Art. 28 GDPR. The data is stored on servers in the European Union. Links in the newsletter to our courses on Udemy are plain links, see section ${8+m}.</p>
` : ""}
<h2>${7+m}. Readiness check (storage in your browser)</h2>
<p>The readiness check on our tool pages saves your entries and notes only in your own browser (local storage), so they are still there when you come back. This data is not transmitted to us or to anyone else. Storing it is necessary to provide the function you use (§ 25(2) no. 2 TDDDG). You can delete the data at any time with the "Clear my entries" button or by clearing your browser data.</p>

<h2>${8+m}. Links to Udemy and other websites</h2>
<p>This website contains links to our courses on Udemy and to other external websites, such as official certification bodies. These are plain links: no data is transmitted to these providers until you click a link. After you follow a link, the privacy policy of the respective provider applies, for Udemy, see <a href="https://www.udemy.com/terms/privacy/" rel="noopener nofollow">udemy.com/terms/privacy</a>.</p>
<p><strong>Buying an Exam Simulator.</strong> The "Get Full Exam Simulator" buttons are plain links to the checkout of Polar Software, Inc. (polar.sh), which sells the simulator files as merchant of record and is your contracting party for the purchase. Polar processes the data you enter at checkout (such as email address, country and payment details) under its own privacy policy, see <a href="https://polar.sh/legal/privacy" rel="noopener nofollow">polar.sh/legal/privacy</a>. To deliver the download and handle support or refund requests, Polar shares the order details with us (product, date, amount, your email address and country); we never receive your payment details. We keep this order information for as long as tax and commercial law requires (Art. 6(1)(b) and (c) GDPR). The simulator itself is a file that runs in your browser; it saves your test results only in your browser's local storage on your device and does not send them to us.</p>

<h2>${9+m}. Recipients and transfers to third countries</h2>
${recipients}

<h2>${10+m}. Your rights</h2>
<p>You have the right to access your personal data (Art. 15 GDPR), to rectification (Art. 16), to erasure (Art. 17), to restriction of processing (Art. 18), to data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21). To exercise these rights, send an email to <a href="mailto:hello@certramplearning.com">hello@certramplearning.com</a>.</p>
<p>You also have the right to lodge a complaint with a data protection supervisory authority. The authority responsible for us is the Bavarian Data Protection Authority (Bayerisches Landesamt für Datenschutzaufsicht, BayLDA), Promenade 18, 91522 Ansbach, Germany.</p>

<h2>${11+m}. No automated decision-making</h2>
<p>We do not use automated decision-making or profiling within the meaning of Art. 22 GDPR.</p>

<h2>${12+m}. Changes to this policy</h2>
<p>We update this privacy policy when the website or the legal requirements change. The current version is always available on this page.</p>
`;

const cookiesHtml = `
<p><strong>This website does not use cookies.</strong></p>
<p>We do not store any information on your device and do not read any information from it: neither with cookies nor with comparable technologies such as local storage or tracking pixels. For this reason, no cookie banner is shown and no consent is required.</p>
${
  umamiEnabled
    ? `<p>We do not use advertising or social media tools. For visitor statistics we use our host's server log statistics and the cookieless web analytics service Umami, which stores nothing on your device: see sections 3 and 4 of our <a href="/legal/privacy/">privacy policy</a>. Fonts are served from our own server.</p>`
    : `<p>We do not use advertising, social media tools or analytics tools that run in your browser. Our host creates anonymous visitor statistics from the server log files without cookies: see section 3 of our <a href="/legal/privacy/">privacy policy</a>. Fonts are served from our own server.</p>`
}
<p>The readiness check stores your entries and notes in your browser's local storage so they are still there next time. This is necessary for the function you use, nothing is sent to us, and you can delete it with "Clear my entries": see our <a href="/legal/privacy/">privacy policy</a>.</p>
<p>If you follow a link to another website, such as Udemy, that website may use cookies under its own cookie and privacy policy.</p>
<p>Should we introduce cookies or similar technologies in the future, we will update this page and ask for your consent where the law requires it. More details: <a href="/legal/privacy/">privacy policy</a>.</p>
`;

export const legalPages: Record<LegalPageConfig["slug"], LegalPageConfig> = {
  imprint: {
    slug: "imprint",
    title: "Imprint / Legal Notice",
    description: "Legal notice (Impressum) for CertRamp Learning.",
    reviewed: true,
    listed: true,
    html: imprintHtml,
    checklist: [],
    updated: UPDATED,
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How CertRamp Learning processes personal data on this website.",
    reviewed: true,
    listed: true,
    html: privacyHtml,
    checklist: [],
    updated: UPDATED,
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Information",
    description: "This website does not use cookies or similar technologies.",
    reviewed: true,
    listed: true,
    html: cookiesHtml,
    checklist: [],
    updated: UPDATED,
  },
  terms: {
    slug: "terms",
    title: "Terms & Conditions",
    description: "Terms for the Personal Readiness Review, a written exam-readiness analysis by CertRamp Learning.",
    // Readiness Review (request by email, manual invoice). Reviewed 2026-12-01.
    // The Exam Simulator is sold by Polar Software, Inc. as merchant of record (Polar Buyer Terms apply); these terms cover only the Readiness Review.
    reviewed: true,
    listed: true,
    html: termsHtml,
    checklist: [],
    updated: "2026-12-01",
  },

};
