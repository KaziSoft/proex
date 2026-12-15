"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Project = {
  id: string;
  client: string;
  /** Path in /public, e.g. "/logos/acme.svg". The client name shows if omitted. */
  logo?: string;
  title: string;
  summary: string;
  /** Path in /public, e.g. "/projects/acme.jpg" */
  image?: string;
  tags: string[];
  year: number;
  href: string;
};

type RecentProjectsProps = {
  projects?: Project[];
  heading?: string;
};

// Sample data: replace with your own projects
const sampleProjects: Project[] = [
  {
    id: "northwind",
    client: "Northwind",
    title: "E-commerce redesign",
    summary: "A faster storefront with a simpler checkout flow.",
    tags: ["Next.js", "Stripe", "Tailwind"],
    year: 2026,
    href: "/projects/northwind",
  },
  {
    id: "lumen",
    client: "Lumen Labs",
    title: "Analytics dashboard",
    summary: "Real-time reporting for product and marketing teams.",
    tags: ["TypeScript", "Charts", "API"],
    year: 2026,
    href: "/projects/lumen",
  },
  {
    id: "harbor",
    client: "Harbor",
    title: "Booking platform",
    summary: "Online reservations with calendar sync and reminders.",
    tags: ["React", "PostgreSQL"],
    year: 2025,
    href: "/projects/harbor",
  },
  {
    id: "vertex",
    client: "Vertex",
    title: "Corporate website",
    summary: "A content-managed site the client's team can update themselves.",
    tags: ["Next.js", "CMS"],
    year: 2025,
    href: "/projects/vertex",
  },
];

export default function RecentProjects({
  projects = sampleProjects,
  heading = "Recent Projects",
}: RecentProjectsProps) {
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const active = projects.find((p) => p.id === activeId) ?? projects[0];

  if (!active) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
        {heading}
      </h2>
      <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
        Select a client to view the project.
      </p>

      {/* Client logo selector */}
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {projects.map((project) => {
          const isActive = project.id === active.id;

          return (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setActiveId(project.id)}
                aria-pressed={isActive}
                aria-controls="project-preview"
                className={`flex h-20 w-full items-center justify-center rounded-xl border px-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  isActive
                    ? "border-indigo-600 bg-white shadow-md ring-1 ring-indigo-600"
                    : "border-gray-200 bg-gray-50 opacity-70 grayscale hover:opacity-100 hover:grayscale-0"
                }`}
              >
                {project.logo ? (
                  <Image
                    src={project.logo}
                    alt={project.client}
                    width={120}
                    height={40}
                    className="h-10 w-auto max-w-full object-contain"
                  />
                ) : (
                  <span className="text-lg font-semibold text-gray-800">
                    {project.client}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Selected project */}
      <article
        id="project-preview"
        aria-live="polite"
        className="mt-8 grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2 dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="relative aspect-video bg-gradient-to-br from-indigo-100 to-sky-100 md:aspect-auto md:min-h-80">
          {active.image && (
            <Image
              key={active.id}
              src={active.image}
              alt={`${active.title} for ${active.client}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            {active.client} · {active.year}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">
            {active.title}
          </h3>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {active.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          <Link
            href={active.href}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            View project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </section>
  );
}
