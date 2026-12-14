import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./CloudDevops.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder copy and claims. Replace with what's true for your team. */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/
const SIDE_IMAGE = "/img/devops.jpeg"; // public/images/services/

const overview = {
  eyebrow: "Cloud & DevOps",
  title: "Reliable hosting, CI/CD, and monitoring",
  paragraphs: [
    "Great software needs a solid foundation. We set up cloud infrastructure and automated pipelines so your team can ship every day without breaking things.",
    "We build it, document it, and stay on to monitor it, so you always know how your systems are doing.",
  ],
  points: [
    "Deploy in minutes, not hours",
    "Costs and uptime you can see",
    "Secure by default",
  ],
};

type Offering = { title: string; text: string; icon: ReactNode };

const offerings: Offering[] = [
  {
    title: "Cloud setup & migration",
    text: "Design and move your systems to the cloud with minimal downtime.",
    icon: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />,
  },
  {
    title: "CI/CD pipelines",
    text: "Automated build, test, and deploy so every change ships safely.",
    icon: (
      <>
        <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
        <path d="M21 3v5h-5" />
      </>
    ),
  },
  {
    title: "Infrastructure as code",
    text: "Your servers and networks defined in code, so they're repeatable and reviewable.",
    icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  },
  {
    title: "Containers & Kubernetes",
    text: "Package your apps once and run them the same way everywhere.",
    icon: (
      <>
        <path d="m21 16-9 5-9-5V8l9-5 9 5z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </>
    ),
  },
  {
    title: "Monitoring & alerts",
    text: "Dashboards and alerts that tell you about problems before your users do.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 4 5-6" />
      </>
    ),
  },
  {
    title: "Security & backups",
    text: "Access controls, encryption, and tested backups to keep data safe.",
    icon: (
      <>
        <rect width="18" height="11" x="3" y="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  },
];

const compare = [
  {
    negative: true, // shows an "x" instead of a tick
    title: "Without DevOps",
    tagline: "Manual, slow, and risky",
    best: [
      "Releases are rare, stressful, and done by hand",
      "Bugs are found by users instead of tests",
      "Outages go unnoticed until someone complains",
    ],
  },
  {
    title: "With DevOps",
    tagline: "Automated, fast, and calm",
    best: [
      "Every change is tested and deployed automatically",
      "Small, frequent releases that are easy to roll back",
      "Alerts catch issues before they affect anyone",
    ],
  },
];

const tech = [
  "AWS",
  "Google Cloud",
  "Azure",
  "Docker",
  "Kubernetes",
  "Terraform",
  "GitHub Actions",
  "Grafana",
];

const benefits = [
  { value: "Fast", label: "Ship changes in minutes with automated pipelines" },
  { value: "Reliable", label: "Built for high uptime and quick recovery" },
  { value: "Visible", label: "Clear dashboards for performance and cost" },
  { value: "Secure", label: "Least-privilege access and encrypted data" },
];

const steps = [
  { title: "Assess", text: "We review your systems, risks, and how you release today." },
  { title: "Plan", text: "A clear target setup, with costs and a safe migration path." },
  { title: "Build", text: "Infrastructure and pipelines set up as code, tested step by step." },
  { title: "Run & improve", text: "We monitor, tune costs, and keep improving with you." },
];

const faqs = [
  {
    q: "Which cloud do you work with?",
    a: "We work with AWS, Google Cloud, and Azure. We recommend the one that fits your needs and budget, and avoid lock-in where we can.",
  },
  {
    q: "Can you move our existing app to the cloud?",
    a: "Yes. We plan the migration in stages, test each one, and switch over with minimal or no downtime.",
  },
  {
    q: "How long does a setup take?",
    a: "A standard hosting and CI/CD setup usually takes 2 to 4 weeks. Larger migrations take longer, and we agree a timeline after the assessment.",
  },
  {
    q: "Will this help us control cloud costs?",
    a: "Yes. We right-size resources, set budgets and alerts, and give you clear cost dashboards so there are no surprise bills.",
  },
  {
    q: "How do you keep our data secure?",
    a: "We use least-privilege access, encryption, regular patching, and backups we actually test by restoring them.",
  },
  {
    q: "Do you offer ongoing monitoring and support?",
    a: "Yes. We offer plans that cover monitoring, incident response, updates, and regular reviews of your setup.",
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

/* ---------- Cloud & DevOps ---------- */

export default function CloudDevops() {
  return (
    <>
      <HeroSection
        title="Cloud & DevOps"
        description="Reliable hosting, CI/CD, and monitoring, so your team can ship with confidence."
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
                alt="A DevOps engineer at a desk with monitoring dashboards, surrounded by cloud servers, containers, and a continuous delivery loop"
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
            title="Everything your software runs on"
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

      {/* Without vs with DevOps */}
      <section
        aria-labelledby="compare-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="compare-heading"
            eyebrow="Why it matters"
            title="What changes with DevOps?"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            The difference shows up in how often you ship, how often things break, and how calm your team feels.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {compare.map((c, i) => (
              <div key={c.title} className={styles.rise} style={idx(i)}>
                <div className={`${styles.card} p-8`}>
                  <h3 className="text-2xl font-bold text-purple-950">{c.title}</h3>
                  <p className="mt-1 font-medium text-purple-700">{c.tagline}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-gray-500">
                    What it looks like
                  </p>
                  <ul className="mt-3 space-y-3">
                    {c.best.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-gray-700">
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${
                            c.negative ? "bg-gray-400" : "bg-purple-700"
                          }`}
                        >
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
                            <path d={c.negative ? "M18 6 6 18M6 6l12 12" : "M20 6 9 17l-5-5"} />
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
            title="Proven tools, measurable reliability"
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
            title="From assessment to steady operations"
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
              Ready to ship with confidence?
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
