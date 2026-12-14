"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CSSProperties } from "react";

import styles from "./Portfolio.module.css";

/* ---------- Content: edit these ---------- */
/* Placeholder projects. Replace with real ones.
   `image` is optional: put a file in public/images/portfolio/ and set
   image: "/images/portfolio/your-file.jpg". Without it, a generated purple
   cover with the project's initials is shown. */

const categories = ["Web", "Mobile", "Design", "Cloud"] as const;
type Category = (typeof categories)[number];

type Project = {
  slug: string;
  title: string;
  category: Category;
  description: string;
  tech: string[];
  image?: string;
};

const projects: Project[] = [
  {
    slug: "orbit-analytics",
    title: "Orbit Analytics",
    category: "Web",
    description: "A real-time reporting dashboard that replaced six spreadsheets.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    slug: "fieldpilot",
    title: "FieldPilot",
    category: "Mobile",
    description: "An offline-first app for field teams to log jobs and sync later.",
    tech: ["React Native", "Node.js"],
  },
  {
    slug: "lumen-health",
    title: "Lumen Health",
    category: "Design",
    description: "A booking and records experience redesigned around patients.",
    tech: ["Research", "Figma", "Design system"],
  },
  {
    slug: "shiplane",
    title: "Shiplane",
    category: "Cloud",
    description: "CI/CD and monitoring that cut deploy time from hours to minutes.",
    tech: ["AWS", "Docker", "Terraform"],
  },
  {
    slug: "greenleaf-market",
    title: "Greenleaf Market",
    category: "Web",
    description: "A fast, accessible storefront with a custom ordering flow.",
    tech: ["Next.js", "Stripe", "CMS"],
  },
  {
    slug: "pulse-fit",
    title: "Pulse Fit",
    category: "Mobile",
    description: "A fitness companion app for iOS and Android with live progress rings.",
    tech: ["Swift", "Kotlin", "Firebase"],
  },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const initials = (title: string) =>
  title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/* ---------- Hero ---------- */

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/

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

/* ---------- Portfolio ---------- */

export default function Portfolio() {
  const [active, setActive] = useState<"All" | Category>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <HeroSection
        title="Our Portfolio"
        description="A selection of websites, apps, and software we've built for businesses that want to ship with confidence."
      />

      <section
        aria-label="Projects"
        className="bg-white py-16 text-gray-900 sm:py-20"
      >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2"
        >
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={styles.pill}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Projects: remounted on filter change so the entrance replays */}
        <ul
          key={active}
          aria-live="polite"
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((p, i) => (
            <li key={p.slug} className={styles.rise} style={idx(i)}>
              <article className={styles.card}>
                <div className={styles.cover}>
                  <div
                    className={`${styles.coverInner} ${
                      p.image ? "" : `${styles.generated} ${styles[`g${i % 3}`]}`
                    }`}
                  >
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 grid place-items-center text-6xl font-bold tracking-tight text-white/90"
                      >
                        {initials(p.title)}
                      </span>
                    )}
                  </div>
                  <span className={styles.tag}>{p.category}</span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{p.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/portfolio/${p.slug}`}
                    aria-label={`View ${p.title} case study`}
                    className={`${styles.more} mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700`}
                  >
                    View case study
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`${styles.arrow} h-4 w-4`}
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div
          className={`${styles.cta} mt-16 rounded-3xl px-6 py-14 text-center text-white sm:px-12`}
        >
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Like what you see? Let&apos;s talk about yours.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-purple-100">
            Tell us about your project and we&apos;ll get back to you within
            one business day.
          </p>
          <div className="mt-8">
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
