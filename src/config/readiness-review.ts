import type { IconName } from "@/components/ui/Icon";
import { siteConfig } from "./site";

/**
 * Personal Readiness Review — a paid, written exam-readiness analysis by email.
 *
 * Launch mode: "request". The buttons open an email to the contact address;
 * you reply with an invoice / payment link by hand. No checkout, no forms,
 * nothing is stored on this website.
 *
 * Edit prices, capacity and turnaround here — both pages read from this file.
 */
export const readinessReview = {
  /** Regular price in EUR. */
  price: 49,
  /** Introductory price in EUR, or null once it ends. */
  introPrice: 39 as number | null,
  /** How many introductory reviews are offered. */
  introSlots: 20,
  /** Reviews accepted per week. */
  weeklyCapacity: 10,
  /** Working days until the written review arrives. */
  turnaroundDays: 2,
  email: siteConfig.contact.email,
};

export const readinessReviewPath = (locale: "en" | "de" = "en") =>
  locale === "de" ? "/de/readiness-auswertung" : "/readiness-review";

/** Pre-filled email. Contains only a template, never personal data. */
export function readinessReviewMailto(locale: "en" | "de") {
  const c = readinessReviewCopy[locale];
  return `mailto:${readinessReview.email}?subject=${encodeURIComponent(c.mail.subject)}&body=${encodeURIComponent(c.mail.body)}`;
}

const r = readinessReview;
const priceLabel = (p: number) => `€${p}`;
const priceLabelDe = (p: number) => `${p} €`;

export const readinessReviewCopy = {
  en: {
    seoTitle: "Personal Readiness Review: written exam-readiness analysis",
    description: `A personal, written analysis of your CertRamp practice test results: a clear ready / almost ready / not yet verdict, your three weakest areas, your error patterns and a study plan to exam day. By email within ${r.turnaroundDays} working days.`,
    crumb: "Readiness Review",
    eyebrow: "Personal Readiness Review",
    title: "Ready for the exam, or does it just feel that way?",
    intro: `Send me your CertRamp practice test results. Within ${r.turnaroundDays} working days you get a written analysis of where you stand, why you lose points and what to do with the time you have left.`,
    cta: "Request your review",
    ctaNote: "Opens an email. I reply with payment details and next steps.",
    other: "Auf Deutsch",
    price: {
      label: "Price",
      regular: priceLabel(r.price),
      intro: r.introPrice ? `${priceLabel(r.introPrice)} introductory price for the first ${r.introSlots} reviews` : null,
      capacity: `Limited to ${r.weeklyCapacity} reviews per week, so every review stays personal.`,
    },
    vsFree: {
      title: "Free check vs. personal review",
      intro: "The free readiness check reads your scores automatically. The review is a person reading your answers.",
      rows: [
        { label: "Reads your overall and domain scores", free: true, review: true },
        { label: "Study plan to your exam date", free: true, review: true },
        { label: "Looks at the questions you got wrong or guessed", free: false, review: true },
        { label: "Names your error patterns (misreading, overthinking, time)", free: false, review: true },
        { label: "Concrete exam-day strategy for you", free: false, review: true },
        { label: "One follow-up question answered by email", free: false, review: true },
      ],
      freeLabel: "Free check",
      reviewLabel: "Review",
    },
    stepsTitle: "How it works",
    steps: [
      { title: "Request", body: "Send the pre-filled email. I reply with payment details." },
      { title: "Take the test", body: "Take Test 4 (exam level) under real conditions: timed, no notes. Earlier tests help too." },
      { title: "Send your results", body: "Your score per test and per domain, the questions you got wrong or guessed, your exam date and weekly study time." },
      { title: "Get your review", body: `Your written analysis arrives by email within ${r.turnaroundDays} working days. One follow-up question is included.` },
    ],
    getTitle: "What you get",
    get: [
      { icon: "target", title: "A clear verdict", body: "Ready, almost ready or not yet, with the reasons behind it." },
      { icon: "chart", title: "Your three weakest areas", body: "Where you lose the most points and what exactly to revise there." },
      { icon: "search", title: "Your error patterns", body: "Missing knowledge, misread questions, overthinking scenarios or running out of time." },
      { icon: "list", title: "A study plan", body: "Week by week to your exam date, sized to the time you actually have." },
      { icon: "clock", title: "Exam strategy", body: "Time management and how to handle the question types that cost you points." },
    ] as { icon: IconName; title: string; body: string }[],
    notTitle: "What the review is not",
    not: "It is not a course or tutoring. I don't teach the syllabus from scratch. I analyse where you stand and tell you where to focus. Everything happens in writing by email: no calls, no appointments.",
    faqTitle: "Questions about the review",
    faq: [
      { question: "Who is the review for?", answer: "For anyone taking a certification exam in the next 2 to 8 weeks who wants to know whether their preparation is enough. You need results from CertRamp practice tests, ideally including Test 4." },
      { question: "Which certifications are covered?", answer: "Every certification with CertRamp practice exams. Tell me yours in the email." },
      { question: "I failed the exam once. Does this help?", answer: "Yes. Send your score report from the exam provider as well and I will include it in the analysis." },
      { question: "Is this an official offer of the certification body?", answer: "No. CertRamp Learning is independent and has no official role in any certification." },
      { question: "Does a good review mean I will pass?", answer: "No. The review is study guidance, not a prediction or a guarantee. The exam provider scores the real exam." },
      { question: "What if I'm not ready yet?", answer: "Then you know in time. You get a realistic plan and can decide whether to keep your date or move it." },
    ],
    mail: {
      subject: "Readiness Review request",
      body: [
        "Hi,",
        "",
        "I'd like a Personal Readiness Review.",
        "",
        "Certification:",
        "Exam date (or \"not booked yet\"):",
        "Language for the review (English / German):",
        "",
        "Thanks!",
      ].join("\n"),
    },
  },
  de: {
    seoTitle: "Persönliche Readiness-Auswertung: schriftliche Prüfungsanalyse",
    description: `Eine persönliche, schriftliche Analyse deiner CertRamp-Testergebnisse: klare Einschätzung (bereit / fast bereit / noch nicht), deine drei größten Baustellen, deine Fehlermuster und ein Lernplan bis zur Prüfung. Per E-Mail innerhalb von ${r.turnaroundDays} Werktagen.`,
    crumb: "Readiness-Auswertung",
    eyebrow: "Persönliche Readiness-Auswertung",
    title: "Bist du bereit für die Prüfung – oder fühlt es sich nur so an?",
    intro: `Schick mir deine Ergebnisse aus den CertRamp-Übungstests. Innerhalb von ${r.turnaroundDays} Werktagen bekommst du eine schriftliche Analyse: wo du stehst, warum du Punkte verlierst und was du in der verbleibenden Zeit tun solltest.`,
    cta: "Auswertung anfragen",
    ctaNote: "Öffnet eine E-Mail. Ich antworte mit Zahlungsinfos und den nächsten Schritten.",
    other: "In English",
    price: {
      label: "Preis",
      regular: priceLabelDe(r.price),
      intro: r.introPrice ? `${priceLabelDe(r.introPrice)} Einführungspreis für die ersten ${r.introSlots} Auswertungen` : null,
      capacity: `Begrenzt auf ${r.weeklyCapacity} Auswertungen pro Woche, damit jede persönlich bleibt.`,
    },
    vsFree: {
      title: "Kostenloser Check vs. persönliche Auswertung",
      intro: "Der kostenlose Readiness-Check liest deine Ergebnisse automatisch. Bei der Auswertung liest ein Mensch deine Antworten.",
      rows: [
        { label: "Wertet Gesamt- und Domain-Ergebnisse aus", free: true, review: true },
        { label: "Lernplan bis zum Prüfungstermin", free: true, review: true },
        { label: "Schaut sich falsche und geratene Fragen an", free: false, review: true },
        { label: "Benennt deine Fehlermuster (falsch gelesen, überinterpretiert, Zeit)", free: false, review: true },
        { label: "Konkrete Prüfungsstrategie für dich", free: false, review: true },
        { label: "Eine Rückfrage per E-Mail inklusive", free: false, review: true },
      ],
      freeLabel: "Gratis-Check",
      reviewLabel: "Auswertung",
    },
    stepsTitle: "So funktioniert's",
    steps: [
      { title: "Anfragen", body: "Schick die vorausgefüllte E-Mail. Ich antworte mit den Zahlungsinfos." },
      { title: "Test schreiben", body: "Schreib Test 4 (Prüfungsniveau) unter echten Bedingungen: mit Zeitlimit, ohne Unterlagen. Frühere Tests helfen zusätzlich." },
      { title: "Ergebnisse schicken", body: "Dein Ergebnis pro Test und Domain, die falsch beantworteten oder geratenen Fragen, dein Prüfungstermin und deine Lernzeit pro Woche." },
      { title: "Auswertung erhalten", body: `Deine schriftliche Analyse kommt innerhalb von ${r.turnaroundDays} Werktagen per E-Mail. Eine Rückfrage ist inklusive.` },
    ],
    getTitle: "Das bekommst du",
    get: [
      { icon: "target", title: "Klare Einschätzung", body: "Bereit, fast bereit oder noch nicht bereit, mit Begründung." },
      { icon: "chart", title: "Deine drei größten Baustellen", body: "Wo du die meisten Punkte verlierst und was du dort konkret wiederholen solltest." },
      { icon: "search", title: "Deine Fehlermuster", body: "Fehlendes Wissen, falsch gelesene Fragen, überinterpretierte Szenarien oder Zeitnot." },
      { icon: "list", title: "Dein Lernplan", body: "Woche für Woche bis zum Prüfungstermin, passend zu deiner verfügbaren Zeit." },
      { icon: "clock", title: "Prüfungsstrategie", body: "Zeiteinteilung und Umgang mit den Fragetypen, die dich Punkte kosten." },
    ] as { icon: IconName; title: string; body: string }[],
    notTitle: "Was die Auswertung nicht ist",
    not: "Kein Kurs und keine Nachhilfe. Ich erkläre dir nicht den Prüfungsstoff von Grund auf. Ich analysiere, wo du stehst, und sage dir, worauf du dich konzentrieren solltest. Alles läuft schriftlich per E-Mail: keine Calls, keine Termine.",
    faqTitle: "Fragen zur Auswertung",
    faq: [
      { question: "Für wen ist die Auswertung?", answer: "Für alle, die in den nächsten 2 bis 8 Wochen eine Zertifizierungsprüfung schreiben und wissen wollen, ob ihre Vorbereitung reicht. Du brauchst Ergebnisse aus CertRamp-Übungstests, am besten inklusive Test 4." },
      { question: "Für welche Zertifizierungen gibt es die Auswertung?", answer: "Für alle Zertifizierungen mit CertRamp-Übungsprüfungen. Nenn mir deine in der E-Mail." },
      { question: "Ich bin schon einmal durchgefallen. Hilft mir das?", answer: "Ja. Schick mir zusätzlich deinen Ergebnisbericht des Prüfungsanbieters, dann berücksichtige ich ihn in der Analyse." },
      { question: "Ist das ein offizielles Angebot der Zertifizierungsstelle?", answer: "Nein. CertRamp Learning ist unabhängig und hat keine offizielle Rolle bei irgendeiner Zertifizierung." },
      { question: "Heißt eine gute Auswertung, dass ich bestehe?", answer: "Nein. Die Auswertung ist eine Lernhilfe, keine Vorhersage und keine Garantie. Die echte Prüfung bewertet der Prüfungsanbieter." },
      { question: "Was, wenn ich noch nicht bereit bin?", answer: "Dann weißt du es rechtzeitig. Du bekommst einen realistischen Plan und kannst entscheiden, ob du den Termin hältst oder verschiebst." },
    ],
    mail: {
      subject: "Anfrage Readiness-Auswertung",
      body: [
        "Hallo,",
        "",
        "ich möchte eine persönliche Readiness-Auswertung.",
        "",
        "Zertifizierung:",
        "Prüfungstermin (oder \"noch nicht gebucht\"):",
        "Sprache der Auswertung (Deutsch / Englisch):",
        "",
        "Danke!",
      ].join("\n"),
    },
  },
} as const;
