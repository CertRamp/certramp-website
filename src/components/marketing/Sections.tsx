import type { ReactNode } from "react";
import { coreLoop, methodology } from "@/config/methodology";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import Link from "@/components/ui/Link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

const reasons: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "layers",
    title: "Structure, not question dumps",
    body: "Six tests in a deliberate order, each harder than the last. You always know what to take next and why.",
  },
  {
    icon: "target",
    title: "Know where you stand",
    body: "A diagnostic to start and an exam-level test to confirm. Two clear signals instead of guesswork.",
  },
  {
    icon: "chart",
    title: "Built to be harder",
    body: "The final CertRamp Challenge goes beyond exam level, so the real thing feels familiar rather than frightening.",
  },
  {
    icon: "search",
    title: "Weak areas, exposed early",
    body: "Test 5 focuses on nuanced and easily confused topics: the gaps that are easy to miss in your own revision.",
  },
  {
    icon: "shield",
    title: "Independent and honest",
    body: "We make practice exams, not certifications. No borrowed logos, no implied endorsements, no pass guarantees.",
  },
  {
    icon: "book",
    title: "Every answer explained",
    body: "Each question explains why the right answer is right, and why every other option is wrong.",
  },
];

/** The three strongest reasons, shown next to the author on the home page. */
export const keyReasons = ["Every answer explained", "Built to be harder", "Independent and honest"]
  .map((t) => reasons.find((r) => r.title === t))
  .filter((r): r is (typeof reasons)[number] => Boolean(r));

export function WhyCertRamp() {
  return (
    <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {reasons.map((r) => (
        <li key={r.title}>
          <span className="grid size-11 place-items-center rounded-xl bg-accent-50 text-accent-600">
            <Icon name={r.icon} className="size-5" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">{r.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
        </li>
      ))}
    </ul>
  );
}

const steps: { title: string; body: string }[] = [
  { title: "Choose your certification", body: "Find the practice exams for the certification you are preparing for." },
  { title: "Start with Test 1", body: "The diagnostic shows your baseline across the syllabus before you invest study time." },
  { title: "See where you stand", body: "Review your score and every explanation to find the gaps worth closing." },
  { title: "Climb the ramp", body: "Work through Tests 2 to 6, each one harder, the last one beyond exam level." },
];

export function HowItWorksSteps({ invert }: { invert?: boolean }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <div className="flex items-center gap-3">
            <span
              className={
                invert
                  ? "grid size-9 place-items-center rounded-full bg-white/10 font-display text-sm font-semibold text-white ring-1 ring-white/20"
                  : "grid size-9 place-items-center rounded-full bg-navy-900 font-display text-sm font-semibold text-white"
              }
            >
              {i + 1}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`hidden h-px flex-1 lg:block ${invert ? "bg-white/15" : "bg-line-strong"}`}
              />
            )}
          </div>
          <h3 className={`mt-5 text-lg font-semibold ${invert ? "text-white" : ""}`}>{s.title}</h3>
          <p className={`mt-2 leading-relaxed ${invert ? "text-white/65" : "text-muted"}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function CoreLoop({ invert }: { invert?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-lg font-semibold ${invert ? "text-white" : "text-ink"}`}>
      {coreLoop.map((word, i) => (
        <span key={word} className="inline-flex items-center gap-3">
          {word}.
          {i < coreLoop.length - 1 && <Icon name="arrow-right" className={`size-4 ${invert ? "text-accent-300" : "text-accent-500"}`} />}
        </span>
      ))}
    </p>
  );
}

/** Short three-step version of HowItWorksSteps, for the merged home-page section. */
const homeSteps: { title: string; body: string }[] = [
  { title: "Start with Test 1.", body: "The diagnostic shows your baseline across the syllabus before you invest study time." },
  { title: "Review every answer.", body: "Each explanation shows why one option is right and why every other option is wrong." },
  { title: "Climb past Test 4.", body: "Tests 5 and 6 go beyond exam level and give you a buffer." },
];

const rampBar = ["bg-white", "bg-ramp-2", "bg-ramp-3", "bg-ramp-4", "bg-ramp-5", "bg-ramp-6"];

/**
 * Home page: methodology and "how it works" in one navy section. The six tests as a list
 * (the ramp chart itself is already in the hero), three steps, and a link to the full page.
 */
export function HomeMethod() {
  return (
    <section aria-labelledby="method-title" className="bg-navy-950 py-20 sm:py-24 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-6">
          <p className="eyebrow text-accent-300">How it works</p>
          <h2 id="method-title" className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[2.75rem]">
            From first attempt to exam day
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Difficulty rises with every test. You find your level, reach real exam level at Test 4, then go beyond it,
            so exam day is not the hardest test you take.
          </p>
          <ol className="mt-9 space-y-5">
            {homeSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-semibold text-white ring-1 ring-white/25">
                  {i + 1}
                </span>
                <p className="leading-relaxed text-white/70">
                  <span className="font-semibold text-white">{s.title}</span> {s.body}
                </p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-9 inline-flex items-center gap-1.5 font-display font-semibold text-accent-300 hover:text-white">
            See the full methodology <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>
        <ol className="min-w-0 self-center border-t border-white/10 lg:col-span-6" aria-label="The six CertRamp tests">
          {methodology.map((m) => {
            const pass = m.number === 4;
            return (
              <li key={m.number} className="flex items-center gap-4 border-b border-white/10 py-3.5 sm:py-4">
                <span
                  aria-hidden="true"
                  className={cn("h-7 w-2.5 shrink-0 rounded-[3px]", rampBar[m.number - 1], pass && "ring-2 ring-white ring-offset-2 ring-offset-navy-950")}
                />
                <span className={cn("w-7 shrink-0 font-mono text-sm", pass ? "text-white" : "text-accent-300")}>T{m.number}</span>
                <span className="font-display font-semibold text-white sm:text-lg">{m.name}</span>
                <span className={cn("ml-auto hidden text-right text-sm sm:block", pass ? "text-white" : "text-white/60")}>{m.goal}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta({
  title = (
    <>
      Practice harder.
      <br />
      Enter confident.
    </>
  ),
  body = "Find your starting point with a free practice test, then climb the full six-test ramp to exam day.",
  primary = { label: "Explore Practice Exams", href: "/practice-exams" },
  secondary = { label: "How CertRamp Works", href: "/how-it-works" },
  search,
}: {
  title?: ReactNode;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Replaces the two buttons with the catalogue search (home page). */
  search?: { allLabel: string };
}) {
  return (
    <section aria-labelledby="final-cta" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-900 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
          <div className="relative">
            <h2 id="final-cta" className="text-3xl font-semibold leading-[1.1] text-white sm:text-5xl">
              {title}
            </h2>
            {body && <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{body}</p>}
            {search ? (
              <>
                <form action="/practice-exams/" method="get" role="search" className="mx-auto mt-9 max-w-xl">
                  <label className="flex h-14 items-center gap-3 rounded-2xl bg-white pl-5 pr-2 text-left focus-within:ring-4 focus-within:ring-accent-500/40">
                    <Icon name="search" className="size-5 shrink-0 text-muted" />
                    <span className="sr-only">Which exam are you preparing for?</span>
                    <input
                      type="search"
                      name="q"
                      placeholder="e.g. SC-200, CISSP"
                      className="h-full min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
                    />
                    <button type="submit" className={buttonClasses("primary", "md", "shrink-0")}>
                      Find exam
                    </button>
                  </label>
                </form>
                <Link href={primary.href} className="mt-6 inline-flex items-center gap-1.5 font-display font-semibold text-white underline-offset-4 hover:underline">
                  {search.allLabel} <Icon name="arrow-right" className="size-4" />
                </Link>
              </>
            ) : (
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={primary.href} size="lg" icon="arrow-right">
                  {primary.label}
                </ButtonLink>
                <ButtonLink href={secondary.href} size="lg" variant="inverse-outline">
                  {secondary.label}
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
