"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";

import styles from "./Contact.module.css";

/* ---------- Content: edit these ---------- */
/* Same details as the Footer. Replace with your real ones. */

const contact = {
  email: "care@proexbd.com",
  phone: "+88 01771585899",
  address: "Police Plaza, Gulshan-01, Dhaka-Bangladesh",
  hours: "Sun – Thu, 9:00 AM to 6:00 PM",
};

const services = [
  "Web Development",
  "Mobile App Development",
  "Custom Software",
  "UI/UX Design",
  "Cloud & DevOps",
  "Maintenance & Support",
  "Something else",
];

type Info = { title: string; detail: string; note: string; href?: string; icon: ReactNode };

const info: Info[] = [
  {
    title: "Email us",
    detail: contact.email,
    note: "We reply within one business day",
    href: `mailto:${contact.email}`,
    icon: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
  },
  {
    title: "Call us",
    detail: contact.phone,
    note: contact.hours,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
    icon: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
  },
  {
    title: "Visit us",
    detail: contact.address,
    note: "By appointment",
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const HERO_IMAGE = "/img/page-hero.jpeg"; // put your image in public/img/

const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-700";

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

/* ---------- Contact ---------- */

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      // TODO: send `data` to your backend, e.g.
      // const res = await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // });
      // if (!res.ok) throw new Error("Request failed");
      void data;
      await new Promise((r) => setTimeout(r, 700)); // placeholder delay
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <HeroSection
        title="Contact Us"
        description="Tell us about your project. We're here to answer your questions and help you get started."
      />

      <section className="bg-white py-16 text-gray-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Info cards */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {info.map((item, i) => (
              <li key={item.title} className={styles.rise} style={idx(i)}>
                <div className={`${styles.card} p-6 text-center`}>
                  <span className={`${styles.icon} mx-auto`}>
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
                      {item.icon}
                    </svg>
                  </span>
                  <h2 className="mt-4 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h2>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block break-all rounded-sm font-medium text-purple-700 hover:text-purple-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    <address className="mt-1 font-medium not-italic text-gray-800">
                      {item.detail}
                    </address>
                  )}
                  <p className="mt-1 text-sm text-gray-500">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Form + map */}
          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-6 shadow-sm sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight text-purple-950">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Fill in the form and we&apos;ll get back to you within one
                business day.
              </p>

              {status === "sent" ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-purple-200 bg-white p-6 text-center"
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-purple-700 text-white">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    Thanks, your message is on its way!
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    We&apos;ll reply as soon as we can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-sm text-sm font-semibold text-purple-700 underline underline-offset-4 hover:text-purple-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Your name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className={styles.field}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className={labelCls}>
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@example.com"
                        className={styles.field}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelCls}>
                        Phone <span className="font-normal normal-case text-gray-500">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+00 ..."
                        className={styles.field}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className={labelCls}>
                      What do you need?
                    </label>
                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      required
                      className={styles.field}
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelCls}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us a bit about your project..."
                      className={styles.field}
                    />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      Something went wrong. Please try again, or email us
                      directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={styles.button}
                  >
                    {status === "sending" ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send message
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="m22 2-7 20-4-9-9-4 20-7z" />
                          <path d="M22 2 11 13" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
              <div className="p-6 pb-4">
                <h2 className="text-xl font-bold tracking-tight text-purple-950">
                  Find us on the map
                </h2>
                <address className="mt-1 text-sm not-italic text-gray-600">
                  {contact.address}
                </address>
              </div>
              <div className="relative min-h-80 flex-1">
                <iframe
                  title={`Map showing ${contact.address}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    contact.address
                  )}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
