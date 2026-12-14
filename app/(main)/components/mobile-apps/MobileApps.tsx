import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./MobileApps.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder copy and claims. Replace with what's true for your team. */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/
const SIDE_IMAGE = "/img/mobile-app.png"; // public/images/services/

const overview = {
  eyebrow: "Mobile app development",
  title: "Mobile apps your users keep coming back to",
  paragraphs: [
    "iOS and Android apps, cross-platform or fully native, whichever fits your product. We design for how people actually use their phones: one hand, short sessions, and patchy connections.",
    "We take your app from first idea to the App Store and Google Play, and stay on to keep it running well.",
  ],
  points: [
    "Smooth, native-feeling experience",
    "Works offline when it needs to",
    "Published and maintained for you",
  ],
};

type Offering = { title: string; text: string; icon: ReactNode };

const offerings: Offering[] = [
  {
    title: "iOS apps",
    text: "Polished apps for iPhone and iPad that follow Apple's design guidelines.",
    icon: (
      <>
        <rect width="12" height="20" x="6" y="2" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
  },
  {
    title: "Android apps",
    text: "Fast, reliable apps for the full range of Android phones and tablets.",
    icon: (
      <>
        <rect width="14" height="20" x="5" y="2" rx="2" />
        <path d="M12 18h.01" />
      </>
    ),
  },
  {
    title: "Cross-platform apps",
    text: "One codebase for both platforms, to launch sooner and spend less.",
    icon: (
      <>
        <path d="m12 2 10 5-10 5L2 7z" />
        <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
      </>
    ),
  },
  {
    title: "App design",
    text: "Interfaces that feel natural on a small screen and easy to learn.",
    icon: (
      <>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z" />
        <path d="M2 2l7.6 7.6" />
      </>
    ),
  },
  {
    title: "Backends & APIs",
    text: "The servers, databases, and logins behind your app, built to scale.",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
      </>
    ),
  },
  {
    title: "Store launch",
    text: "We handle submissions, reviews, and release so you can go live smoothly.",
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
    title: "Native",
    tagline: "Swift for iOS, Kotlin for Android",
    best: [
      "You need the very best performance and animation",
      "You rely on the latest device features",
      "Your app will run for many years",
    ],
  },
  {
    title: "Cross-platform",
    tagline: "React Native or Flutter, one codebase",
    best: [
      "You want to launch on both platforms quickly",
      "You want one team and one codebase to maintain",
      "Your budget or timeline is tight",
    ],
  },
];

const tech = [
  "Swift",
  "Kotlin",
  "React Native",
  "Flutter",
  "TypeScript",
  "Firebase",
  "Node.js",
  "AWS",
];

const benefits = [
  { value: "Smooth", label: "Fluid screens and animations at 60 fps" },
  { value: "Offline-ready", label: "Keeps working when the signal drops" },
  { value: "Store-ready", label: "Built to pass App Store and Play review" },
  { value: "Secure", label: "Safe data storage and sign-in" },
];

const steps = [
  { title: "Discover", text: "We learn your users, goals, and what the app must do first." },
  { title: "Design", text: "Clickable prototypes you can try on your own phone." },
  { title: "Build", text: "Short cycles with test builds you can install and review." },
  { title: "Launch & support", text: "We publish to the stores, then monitor and improve." },
];

const faqs = [
  {
    q: "Should I build iOS, Android, or both?",
    a: "It depends on where your users are. We look at your audience and budget and recommend a plan, often starting on one platform or with a cross-platform app that covers both.",
  },
  {
    q: "How long does it take to build an app?",
    a: "A focused first version usually takes 2 to 4 months. We agree on a clear scope and timeline after the discovery step.",
  },
  {
    q: "How much does an app cost?",
    a: "It depends on features and platforms. After a short call we send a fixed quote, so you know the price before we start.",
  },
  {
    q: "Will you publish the app to the stores for us?",
    a: "Yes. We prepare the listings, handle the submissions and reviews, and release the app under your own developer accounts.",
  },
  {
    q: "Do you maintain the app after launch?",
    a: "Yes. New phones and OS versions come out every year, so we offer plans for updates, bug fixes, and monitoring.",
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

/* ---------- Mobile Apps ---------- */

export default function MobileApps() {
  return (
    <>
      <HeroSection
        title="Mobile App Development"
        description="iOS and Android apps built to last, from first idea to the app stores and beyond."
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
                alt="A developer testing a mobile app surrounded by phone screens, maps, charts, and app store icons"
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
            title="Everything you need to launch an app"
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

      {/* Native vs cross-platform */}
      <section
        aria-labelledby="compare-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="compare-heading"
            eyebrow="Choosing your approach"
            title="Native or cross-platform?"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            Both are great options. We help you pick the one that fits your
            product, team, and budget.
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
              Ready to build your app?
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
