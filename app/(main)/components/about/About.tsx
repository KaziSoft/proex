import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import styles from "./About.module.css";

/* ---------- Content: edit these ---------- */
/* Everything below is placeholder copy. Replace with your real story,
   numbers, and team. */

const story = {
  eyebrow: "Our story",
  title: "A small team that builds software the careful way",
  paragraphs: [
    "ProEx started with a simple idea: businesses should get software that is fast, accessible, and built to last, without the usual surprises along the way.",
    "Today we design and build websites, mobile apps, and custom software, and we stay on after launch to keep everything running smoothly.",
  ],
};

const stats = [
  { value: "50+", label: "Projects delivered" },
  { value: "8", label: "Years of experience" },
  { value: "30+", label: "Happy clients" },
  { value: "24h", label: "Average reply time" },
];

type Value = { title: string; text: string; icon: ReactNode };

const values: Value[] = [
  {
    title: "Quality first",
    text: "Clean code, careful testing, and details that hold up long after launch.",
    icon: <path d="M20 6 9 17l-5-5" />,
  },
  {
    title: "Clear communication",
    text: "Plain language, honest timelines, and no surprises in the invoice.",
    icon: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    ),
  },
  {
    title: "Built to last",
    text: "Modern, maintainable stacks that your team can own and grow.",
    icon: (
      <>
        <rect width="18" height="11" x="3" y="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  },
  {
    title: "People before pixels",
    text: "We design around the people using the product, not around trends.",
    icon: (
      <>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </>
    ),
  },
];

const steps = [
  { title: "Discover", text: "We learn your goals, users, and constraints." },
  { title: "Design", text: "Wireframes and prototypes you can react to early." },
  { title: "Build", text: "Short cycles with regular demos and real progress." },
  { title: "Support", text: "Launch, monitor, and keep improving together." },
];

const team = [
  { name: "Alex Morgan", role: "Founder & Lead Engineer" },
  { name: "Sam Rahman", role: "Head of Design" },
  { name: "Jordan Lee", role: "Mobile Engineer" },
  { name: "Taylor Chen", role: "Cloud & DevOps" },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/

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

/* ---------- About ---------- */

export default function About() {
  return (
    <>
      <HeroSection
        title="About Us"
        description="We design and build websites, apps, and custom software for businesses that want to ship with confidence."
      />

      {/* Story + stats */}
      <section
        aria-labelledby="story-heading"
        className="bg-white py-16 text-gray-900 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-700">
              {story.eyebrow}
            </p>
            <h2
              id="story-heading"
              className="mt-3 text-balance text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl"
            >
              {story.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg text-gray-600">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`${styles.stat} ${styles.rise}`} style={idx(i)}>
                <dd className="text-4xl font-bold tracking-tight text-purple-700 sm:text-5xl">
                  {s.value}
                </dd>
                <dt className="mt-2 text-sm font-medium text-gray-600">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section
        aria-labelledby="values-heading"
        className="bg-purple-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="values-heading"
            eyebrow="What we believe"
            title="The principles behind every project"
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className={styles.rise} style={idx(i)}>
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
                      {v.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{v.text}</p>
                </div>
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
            title="A simple process from idea to launch"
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

      {/* Team */}
      {/* <section
        aria-labelledby="team-heading"
        className="bg-purple-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="team-heading"
            eyebrow="The team"
            title="The people behind ProEx"
          />
          <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.name} className={styles.rise} style={idx(i)}>
                <div className={`${styles.avatar} ${styles[`a${i % 4}`]}`} aria-hidden="true">
                  {initials(m.name)}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {m.name}
                </h3>
                <p className="text-sm text-gray-600">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      {/* CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`${styles.cta} rounded-3xl px-6 py-14 text-center text-white sm:px-12`}
          >
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s build something great together.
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
