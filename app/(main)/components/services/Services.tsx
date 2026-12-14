import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import styles from "./Services.module.css";

/* ---------- Content: edit these ---------- */
/* Titles, descriptions and links match the Navbar and Footer. */

type Service = {
  title: string;
  description: string;
  href: string;
  image: string; // card background, in public/images/services/
};

const services: Service[] = [
  {
    title: "Web Development",
    description: "Fast, scalable websites and web apps.",
    href: "/web-development",
    image: "/img/web.jpeg",
  },
  {
    title: "Mobile App Development",
    description: "iOS and Android apps built to last.",
    href: "/mobile-apps",
    image: "/img/app.jpeg",
  },
  {
    title: "Custom Software",
    description: "Tools built around how your team works.",
    href: "/custom-software",
    image: "/img/software.jpeg",
  },
  {
    title: "UI/UX Design",
    description: "Interfaces people understand at a glance.",
    href: "/ui-ux-design",
    image: "/img/uiux.jpeg",
  },
  {
    title: "Cloud & DevOps",
    description: "Reliable hosting, CI/CD, and monitoring.",
    href: "/cloud-devops",
    image: "/img/devops.jpeg",
  },
  {
    title: "Maintenance & Support",
    description: "Updates, fixes, and help when you need it.",
    href: "/support",
    image: "/img/support.jpeg",
  },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/* ---------- Services ---------- */

export default function Services() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-purple-50 py-20 text-gray-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-700">
            What we do
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-balance text-4xl font-bold tracking-tight text-purple-950 sm:text-5xl"
          >
            Everything you need to ship with confidence
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            From the first sketch to long-term support, one team covers the
            whole product.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.href} className={styles.rise} style={idx(i)}>
              <article className={styles.card}>
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className={styles.image}
                />

                <div className={styles.body}>
                  <h3 className="text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-purple-100">{s.description}</p>

                  <Link
                    href={s.href}
                    aria-label={`Learn more about ${s.title}`}
                    className={`${styles.button} mt-6`}
                  >
                    Learn more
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
      </div>
    </section>
  );
}
