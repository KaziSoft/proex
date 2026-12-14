import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./UiUxDesign.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder copy and claims. Replace with what's true for your team. */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/
const SIDE_IMAGE = "/img/uiux.jpeg"; // public/images/services/

const overview = {
  eyebrow: "UI/UX design",
  title: "Interfaces people understand at a glance",
  paragraphs: [
    "Good design is invisible: people just get things done. We study how your users think and behave, then design screens that feel clear, friendly, and effortless to use.",
    "From research to polished, developer-ready designs, we shape the whole experience, not just how it looks.",
  ],
  points: [
    "Designed around real user needs",
    "Tested with real people before build",
    "Handed off ready for developers",
  ],
};

type Offering = { title: string; text: string; icon: ReactNode };

const offerings: Offering[] = [
  {
    title: "User research",
    text: "Interviews and analysis that show what your users really need.",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    title: "Wireframes & prototypes",
    text: "Clickable flows you can try early, so problems are cheap to fix.",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
  },
  {
    title: "Visual UI design",
    text: "Clean, on-brand screens with careful type, color, and spacing.",
    icon: (
      <>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z" />
        <path d="M2 2l7.6 7.6" />
      </>
    ),
  },
  {
    title: "Design systems",
    text: "Reusable components and rules that keep every screen consistent.",
    icon: (
      <>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </>
    ),
  },
  {
    title: "Usability testing",
    text: "We watch real people use your product and turn what we learn into fixes.",
    icon: (
      <>
        <path d="M20 6 9 17l-5-5" />
      </>
    ),
  },
  {
    title: "Redesigns & audits",
    text: "Fresh eyes on an existing product to find friction and fix it.",
    icon: (
      <>
        <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
        <path d="M21 3v5h-5" />
      </>
    ),
  },
];

const compare = [
  {
    title: "UX design",
    tagline: "How it works",
    best: [
      "User research and journey mapping",
      "Information structure and navigation",
      "Flows, wireframes, and usability testing",
    ],
  },
  {
    title: "UI design",
    tagline: "How it looks and feels",
    best: [
      "Color, typography, and layout",
      "Components, icons, and a design system",
      "Motion, states, and polished details",
    ],
  },
];

const tech = [
  "Figma",
  "FigJam",
  "Storybook",
  "Maze",
  "Lottie",
  "Miro",
  "Notion",
  "Framer",
];

const benefits = [
  { value: "Clear", label: "Screens people understand without instructions" },
  { value: "Accessible", label: "Good contrast, keyboard use, and screen readers" },
  { value: "Consistent", label: "One design system across every screen" },
  { value: "Tested", label: "Validated with real users before development" },
];

const steps = [
  { title: "Research", text: "We learn about your users, goals, and what's getting in the way." },
  { title: "Wireframe", text: "Simple layouts and flows to agree the structure early." },
  { title: "Design", text: "Polished screens and prototypes in your brand's look and feel." },
  { title: "Test & hand off", text: "We test with users, refine, and deliver files developers can build from." },
];

const faqs = [
  {
    q: "What's the difference between UI and UX?",
    a: "UX is how a product works: the flows, structure, and ease of use. UI is how it looks: color, type, and layout. Great products need both, and we do both.",
  },
  {
    q: "How long does a design project take?",
    a: "A typical app or website design takes 3 to 6 weeks. We agree on a clear scope and timeline after the discovery step.",
  },
  {
    q: "How much does design cost?",
    a: "It depends on the number of screens and how much research is needed. After a short call we send a fixed quote, so you know the price before we start.",
  },
  {
    q: "Can you redesign our existing product?",
    a: "Yes. We start with an audit to find where users struggle, then improve it step by step or all at once, whichever suits you.",
  },
  {
    q: "Will you also build what you design?",
    a: "If you like. Our designers and developers work side by side, so what we design is what gets built. You can also take the files to your own team.",
  },
  {
    q: "Do you design for accessibility?",
    a: "Yes. We design for good contrast, readable text, and keyboard and screen reader use from the start, not as an afterthought.",
  },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-purple-700">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-balance text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  );
}

/* ---------- Hero ---------- */

function HeroSection({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    // bg-purple-950 shows through if the image is missing, so the text stays readable
    <div className="relative h-[40vh] min-h-65 w-full overflow-hidden bg-purple-950">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="" // decorative: the title already says what this page is
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-2xl font-bold tracking-tight text-gray-50 sm:text-3xl md:text-5xl">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ---------- UI/UX Design ---------- */

export default function UiUxDesign() {
  return (
    <>
      <HeroSection
        title="UI/UX Design"
        description="Interfaces people understand at a glance, designed around the people who use them."
      />

      {/* Overview */}
      <section
        aria-labelledby="overview-heading"
        className="bg-white py-16 text-gray-900 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-700">
              {overview.eyebrow}
            </p>
            <h2
              id="overview-heading"
              className="mt-3 text-balance text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl"
            >
              {overview.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg text-gray-600">
              {overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {overview.points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-medium text-gray-800">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple-700 text-white">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                className={`${styles.button} ${styles.buttonOnLight}`}
              >
                Get a free quote
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className={`${styles.figure} mx-auto lg:max-w-md`}>
              <Image
                src={SIDE_IMAGE}
                alt="A designer sketching an app interface on a tablet, surrounded by wireframes, color swatches, and sticky notes"
                fill
                sizes="(min-width: 1024px) 448px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section
        aria-labelledby="offerings-heading"
        className="bg-purple-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="offerings-heading"
            eyebrow="What we build"
            title="Design for every step of the experience"
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o, i) => (
              <li key={o.title} className={styles.rise} style={idx(i)}>
                <div className={`${styles.card} p-6`}>
                  <span className={styles.icon}>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      {o.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{o.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* UX vs UI */}
      <section
        aria-labelledby="compare-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="compare-heading"
            eyebrow="Two sides of one job"
            title="UX and UI: what's the difference?"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            Great products need both. UX makes it work well; UI makes it feel right.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {compare.map((c, i) => (
              <div key={c.title} className={styles.rise} style={idx(i)}>
                <div className={`${styles.card} p-8`}>
                  <h3 className="text-2xl font-bold text-purple-950">{c.title}</h3>
                  <p className="mt-1 font-medium text-purple-700">{c.tagline}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    What we cover
                  </p>
                  <ul className="mt-3 space-y-3">
                    {c.best.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-gray-700">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-purple-700 text-white">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3 w-3"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + tech */}
      <section
        aria-labelledby="tech-heading"
        className="bg-purple-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="tech-heading"
            eyebrow="Our approach"
            title="Real users, measurable results"
          />

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div
                key={b.value}
                className={`${styles.rise} rounded-2xl bg-white p-6 shadow-sm`}
                style={idx(i)}
              >
                <dt className="text-2xl font-bold tracking-tight text-purple-700 sm:text-3xl">
                  {b.value}
                </dt>
                <dd className="mt-2 text-sm text-gray-600">{b.label}</dd>
              </div>
            ))}
          </dl>

          <ul
            aria-label="Tools we use"
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {tech.map((t) => (
              <li key={t} className={styles.chip}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section
        aria-labelledby="process-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="process-heading"
            eyebrow="How we work"
            title="From first question to final design"
          />
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className={`${styles.step} ${styles.rise}`} style={idx(i)}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Questions we hear a lot"
          />
          <div className="mt-12 space-y-3.5">
            {faqs.map((f, i) => (
              <details key={f.q} className={styles.faq}>
                <summary className={styles.faqSummary}>
                  <span className={styles.faqHeaderLeft}>
                    <span className={styles.faqIndex} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.faqQuestion}>{f.q}</span>
                  </span>
                  <span className={styles.faqToggle} aria-hidden="true">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      className="h-5 w-5"
                    >
                      <path d="M4.5 10h11" />
                      <path className={styles.faqVerticalBar} d="M10 4.5v11" />
                    </svg>
                  </span>
                </summary>
                <p className={styles.faqAnswer}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-purple-50 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`${styles.cta} rounded-3xl px-6 py-14 text-center text-white sm:px-12`}
          >
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to design something people love?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-purple-100">
              Tell us about your project and we&apos;ll get back to you within
              one business day.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Link href="/contact" className={styles.button}>
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
