"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import styles from "./Price.module.css";

/* ---------- Content: edit these (prices are placeholders) ---------- */

const CURRENCY = "৳";

type Category = "websites" | "apps";

const categories: { id: Category; label: string }[] = [
  { id: "websites", label: "Websites & e-commerce" },
  { id: "apps", label: "Custom web & software" },
];

type Plan = {
  slug: string; // also used for ?plan= on the contact link, keep unique
  name: string;
  description: string;
  price: number | null; // null = "Custom"
  priceNote: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

const plans: Record<Category, Plan[]> = {
  websites: [
    {
      slug: "landing-page",
      name: "Landing Page",
      description: "High-converting page for campaigns, launches, or lead generation.",
      price: 7500,
      priceNote: "one-time project",
      features: [
        "Custom landing page design",
        "Mobile-responsive layout",
        "Lead capture & WhatsApp/form setup",
        "On-page SEO & speed optimization",
        "2 rounds of revisions",
      ],
      cta: "Get started",
    },
    {
      slug: "ecommerce-store",
      name: "E-Commerce",
      description: "Complete online store built to showcase products and take orders.",
      price: 20000,
      priceNote: "one-time project",
      features: [
        "Product catalog, cart & checkout",
        "Local payment & order management",
        "Inventory & customer dashboard",
        "SEO & performance tuning",
        "Analytics integration",
        "3 months of support",
      ],
      cta: "Get started",
      popular: true,
    },
    {
      slug: "custom-website-enterprise",
      name: "Custom & Enterprise",
      description: "Tailored multi-page websites, portals, and complex integrations.",
      price: null,
      priceNote: "scoped to your needs",
      features: [
        "Custom architecture & multi-page UX",
        "Third-party APIs & ERP/CRM sync",
        "Role-based access & security review",
        "Dedicated project manager",
        "Priority support SLA",
      ],
      cta: "Talk to us",
    },
  ],
  apps: [
    {
      slug: "software-mvp",
      name: "MVP & Web App",
      description: "Launch core workflows or validate a product idea quickly.",
      price: 25000,
      priceNote: "one-time project",
      features: [
        "Core custom workflows & web app",
        "Clean, tested UI components",
        "Authentication & database setup",
        "Cloud deployment",
        "30 days of support",
      ],
      cta: "Get started",
    },
    {
      slug: "business-software",
      name: "Business Software",
      description: "Full-featured web/mobile software tailored to operations.",
      price: 75000,
      priceNote: "one-time project",
      features: [
        "Web app, admin portal, or mobile app",
        "Custom backend, APIs & reporting",
        "Billing, roles & notifications",
        "Automated testing & deployment",
        "3 months of support",
      ],
      cta: "Get started",
      popular: true,
    },
    {
      slug: "software-enterprise",
      name: "Enterprise Systems",
      description: "Scalable platforms built for multi-team organizations.",
      price: null,
      priceNote: "scoped to your needs",
      features: [
        "Multi-team delivery & architecture",
        "High-availability & scaling plan",
        "Security & compliance review",
        "Dedicated project manager",
        "Priority support SLA",
      ],
      cta: "Talk to us",
    },
  ],
};

/* ---------- Helpers ---------- */

const idx = (n: number) => ({ "--i": n }) as CSSProperties;
const card = (n: number) => ({ "--c": n }) as CSSProperties;

// en-US on purpose so the server and browser always format the same way
const formatPrice = (n: number) => `${CURRENCY}${n.toLocaleString("en-US")}`;

function Check() {
  return (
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
  );
}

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

/* ---------- Price ---------- */

export default function Price() {
  const [category, setCategory] = useState<Category>("websites");
  const [toggled, setToggled] = useState(false);
  const [reveal, setReveal] = useState<"off" | "armed" | "shown">("off");
  const gridRef = useRef<HTMLDivElement>(null);

  // Reveal the cards when the grid scrolls into view. If it is already on
  // screen (or the person prefers reduced motion) nothing is hidden at all.
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    setReveal("armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReveal("shown");
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (next: Category) => {
    if (next === category) return;
    setCategory(next);
    setToggled(true);
    if (reveal === "armed") setReveal("shown"); // never leave cards hidden
  };

  const animate = reveal === "shown" || toggled;

  return (
    <>
      <HeroSection
        title="Pricing"
        description="Transparent starting packages in BDT for landing pages, e-commerce, custom websites, and software."
      />

      <section
        id="price"
        aria-labelledby="pricing-heading"
        className={`${styles.root} bg-gray-50 py-20 sm:py-24`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="pricing-heading"
              className="text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              Straightforward pricing, no surprises
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Pick a starting package. We finalize exact scope and milestones
              with you before development starts.
            </p>
          </div>

          {/* Type toggle */}
          <div className="mt-10 flex justify-center">
            <div
              role="group"
              aria-label="Project type"
              className={`${
                category === "apps" ? styles.toggleApps : ""
              } relative grid grid-cols-2 rounded-full bg-white p-1 shadow-sm ring-1 ring-gray-200`}
            >
              <span aria-hidden="true" className={styles.thumb} />
              {categories.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => pick(c.id)}
                    className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none sm:px-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 ${
                      active ? "text-white" : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plans */}
          <div
            ref={gridRef}
            className={`${reveal === "armed" ? styles.armed : ""} mt-14 grid gap-8 lg:grid-cols-3 lg:items-stretch`}
          >
            {plans[category].map((p, i) => (
              <article
                key={p.slug}
                style={card(i)}
                className={`${styles.card} ${animate ? styles.enter : ""} ${
                  p.popular ? styles.popular : ""
                } relative flex flex-col rounded-2xl p-8 ${
                  p.popular
                    ? "bg-purple-700 text-white shadow-xl ring-1 ring-purple-700"
                    : "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-purple-700 ring-1 ring-purple-200">
                    Most popular
                  </span>
                )}

                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p
                  className={`mt-2 text-sm ${
                    p.popular ? "text-purple-100" : "text-gray-600"
                  }`}
                >
                  {p.description}
                </p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  {p.price === null ? (
                    <span className="text-4xl font-bold tracking-tight">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span
                        className={`text-sm ${
                          p.popular ? "text-purple-100" : "text-gray-600"
                        }`}
                      >
                        From
                      </span>
                      <span className="text-5xl font-bold tracking-tight">
                        {formatPrice(p.price)}
                      </span>
                    </>
                  )}
                </p>
                <p
                  className={`mt-1 text-sm ${
                    p.popular ? "text-purple-100" : "text-gray-500"
                  }`}
                >
                  {p.priceNote}
                </p>

                <ul className="mt-8 space-y-3 text-sm">
                  {p.features.map((f, j) => (
                    <li key={f} className="flex gap-3" style={idx(j)}>
                      <span
                        className={`${styles.check} mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          p.popular
                            ? "bg-white/20 text-white"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        <Check />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={`/contact?plan=${p.slug}`}
                    className={`${styles.cta} ${
                      p.popular ? styles.ctaLight : styles.ctaSolid
                    }`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div
            className={`${styles.ctaPanel} mt-16 rounded-3xl px-6 py-14 text-center text-white sm:px-12`}
          >
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Have a project in mind? Let&apos;s build it together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-purple-100">
              Tell us what you need and we&apos;ll get back to you within one
              business day.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Link
                href="/contact"
                className={`${styles.cta} ${styles.ctaLight} ${styles.ctaLg}`}
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}