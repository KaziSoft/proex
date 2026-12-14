import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./CustomSoftware.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder copy and claims. Replace with what's true for your team. */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/
const SIDE_IMAGE = "/img/software.jpeg"; // public/images/services/

const overview = {
  eyebrow: "Custom software",
  title: "Software built around how your team works",
  paragraphs: [
    "Off-the-shelf tools make you change how you work. We do the opposite: we build tools that fit your processes, so your team spends less time on busywork and more on what matters.",
    "From a first prototype to a system your whole company relies on, we design, build, and look after it with you.",
  ],
  points: [
    "Designed around your real workflows",
    "Connects to the tools you already use",
    "You own the code",
  ],
};

type Offering = { title: string; text: string; icon: ReactNode };

const offerings: Offering[] = [
  {
    title: "Internal tools",
    text: "Admin panels and team tools that replace spreadsheets and manual steps.",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
  },
  {
    title: "Workflow automation",
    text: "Automate approvals, reminders, and repeat tasks so nothing gets missed.",
    icon: (
      <>
        <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
        <path d="M21 3v5h-5" />
      </>
    ),
  },
  {
    title: "Customer portals",
    text: "Secure places for customers to log in, track orders, and get help.",
    icon: (
      <>
        <rect width="18" height="11" x="3" y="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  },
  {
    title: "Integrations",
    text: "Connect your payments, CRM, accounting, and other systems into one flow.",
    icon: (
      <>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </>
    ),
  },
  {
    title: "Data & reporting",
    text: "Dashboards and reports that turn your data into clear decisions.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 4 5-6" />
      </>
    ),
  },
  {
    title: "Legacy modernization",
    text: "Move old, fragile systems to a modern stack without stopping the business.",
    icon: (
      <>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </>
    ),
  },
];

const compare = [
  {
    title: "Off-the-shelf",
    tagline: "Ready-made software you subscribe to",
    best: [
      "Your needs are common and well covered",
      "You need to start using something today",
      "Your budget is small and the process is simple",
    ],
  },
  {
    title: "Custom software",
    tagline: "Built for your business, owned by you",
    best: [
      "Your workflows are unique to how you work",
      "You have outgrown spreadsheets or stitched-together tools",
      "You need many systems to work together",
    ],
  },
];

const tech = [
  "TypeScript",
  "Node.js",
  "Python",
  "React",
  "PostgreSQL",
  "Docker",
  "REST & GraphQL",
  "AWS",
];

const benefits = [
  { value: "Tailored", label: "Fits your processes, not the other way round" },
  { value: "Scalable", label: "Grows as your team and data grow" },
  { value: "Connected", label: "Works with the tools you already use" },
  { value: "Yours", label: "You own the code and the data" },
];

const steps = [
  { title: "Discover", text: "We map how your team works today and where time is lost." },
  { title: "Design", text: "Clickable prototypes so you can try the tool before it's built." },
  { title: "Build", text: "Short cycles with regular demos, so you see real progress." },
  { title: "Launch & support", text: "We roll it out, train your team, and keep improving." },
];

const faqs = [
  {
    q: "How do I know if I need custom software?",
    a: "If your team works around its tools, copies data between systems by hand, or has outgrown spreadsheets, custom software is usually worth a look. We'll tell you honestly if an existing product would serve you better.",
  },
  {
    q: "How long does it take?",
    a: "A focused first version usually takes 6 to 12 weeks. We agree on scope and timeline after the discovery step, and ship in stages so you can start using it early.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on scope. After a short call we send a fixed quote, so you know the price before we start.",
  },
  {
    q: "Will I own the code?",
    a: "Yes. You own the code and your data, and we hand over clear documentation so you are never locked in.",
  },
  {
    q: "Can it work with our existing systems?",
    a: "Yes. We connect to the tools you already use, such as your CRM, accounting, and payment systems, so data flows without manual entry.",
  },
  {
    q: "What happens after launch?",
    a: "We offer maintenance plans that cover updates, fixes, monitoring, and new features as your needs change.",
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

/* ---------- Custom Software ---------- */

export default function CustomSoftware() {
  return (
    <>
      <HeroSection
        title="Custom Software"
        description="Tools built around how your team works, designed to save time and grow with you."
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
                alt="A developer building software at a desk, surrounded by code windows, flowcharts, and connected systems"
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
            title="Software for every part of your business"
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

      {/* Off-the-shelf vs custom */}
      <section
        aria-labelledby="compare-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="compare-heading"
            eyebrow="Choosing your approach"
            title="Off-the-shelf or custom?"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            Both can be the right call. We help you pick the one that fits your
            business, team, and budget.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {compare.map((c, i) => (
              <div key={c.title} className={styles.rise} style={idx(i)}>
                <div className={`${styles.card} p-8`}>
                  <h3 className="text-2xl font-bold text-purple-950">{c.title}</h3>
                  <p className="mt-1 font-medium text-purple-700">{c.tagline}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    Best when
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
            title="Modern tools, measurable quality"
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
            aria-label="Technologies we use"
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
            title="From idea to launch in four steps"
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
              Ready to build your software?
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
