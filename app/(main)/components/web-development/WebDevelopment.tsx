import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./WebDevelopment.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder copy and claims. Replace with what's true for your team. */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/
const SIDE_IMAGE = "/img/web.jpeg"; // public/images/services/

const overview = {
  eyebrow: "Web development",
  title: "Websites and web apps built to perform",
  paragraphs: [
    "From marketing sites to full platforms, we build fast, accessible products on modern stacks. Every page is designed for real people on real devices, and engineered so your team can keep growing it.",
    "We handle the whole job: planning, design, development, launch, and the support that follows.",
  ],
  points: [
    "Fast on phones and slow networks",
    "Accessible to everyone",
    "Easy for your team to update",
  ],
};

type Offering = { title: string; text: string; icon: ReactNode };

const offerings: Offering[] = [
  {
    title: "Marketing websites",
    text: "Clear, fast sites that explain what you do and turn visitors into leads.",
    icon: (
      <>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    title: "Web applications",
    text: "Full products with accounts, workflows, and the features your users need.",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
  },
  {
    title: "E-commerce",
    text: "Storefronts with smooth checkout, payments, and inventory that just works.",
    icon: (
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </>
    ),
  },
  {
    title: "CMS & content sites",
    text: "Edit pages and publish posts yourself, with no developer needed.",
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </>
    ),
  },
  {
    title: "Portals & dashboards",
    text: "Secure customer and team portals with live data and clear reporting.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 4 5-6" />
      </>
    ),
  },
  {
    title: "APIs & integrations",
    text: "Connect your site to payments, CRMs, and the tools you already use.",
    icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  },
];

const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Stripe",
  "AWS",
];

const benefits = [
  { value: "Fast", label: "Built for strong Core Web Vitals scores" },
  { value: "Accessible", label: "Designed to meet WCAG 2.2 AA" },
  { value: "Findable", label: "SEO-ready structure from day one" },
  { value: "Secure", label: "Safe defaults and regular updates" },
];

const steps = [
  { title: "Discover", text: "We learn your goals, audience, and what success looks like." },
  { title: "Design", text: "Wireframes and visual designs you can react to early." },
  { title: "Build", text: "Short cycles with regular demos and real, working progress." },
  { title: "Launch & support", text: "We go live, monitor, and keep improving with you." },
];

const faqs = [
  {
    q: "How long does a website take to build?",
    a: "A typical marketing site takes 4 to 8 weeks. Larger web apps take longer, and we give you a clear timeline after the discovery step.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on scope. After a short call we send a fixed quote, so you know the price before we start.",
  },
  {
    q: "Can I update the content myself?",
    a: "Yes. We set up an editing experience that fits your team, so you can change text, images, and pages without a developer.",
  },
  {
    q: "Will my site work well on phones?",
    a: "Always. We design mobile-first and test on real devices, so it feels right on every screen size.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We offer maintenance plans that cover updates, fixes, monitoring, and help when you need it.",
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

/* ---------- Web Development ---------- */

export default function WebDevelopment() {
  return (
    <>
      <HeroSection
        title="Web Development"
        description="Fast, scalable websites and web apps, built to perform and easy to grow."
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
                alt="A developer building a website surrounded by browser windows, code, and mobile screens"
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
            title="Everything you need on the web"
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

      {/* Benefits + tech */}
      <section
        aria-labelledby="tech-heading"
        className="bg-white py-16 sm:py-20"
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
                className={`${styles.rise} rounded-2xl bg-purple-50 p-6`}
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
        className="bg-purple-50 py-16 sm:py-20"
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
      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`${styles.cta} rounded-3xl px-6 py-14 text-center text-white sm:px-12`}
          >
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to build your website?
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
