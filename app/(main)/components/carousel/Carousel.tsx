"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  FocusEvent,
  KeyboardEvent,
  PointerEvent,
} from "react";

import styles from "./Carousel.module.css";

const INTERVAL_MS = 6000; // time each slide stays
const TRANSITION_MS = 1000; // a little over --reveal (0.95s) in Carousel.module.css

/* ---------- Content: edit these ---------- */

type Slide = {
  id: string;
  label: string; // short name shown inside the progress tab
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  visual: "web" | "mobile" | "cloud";
};

const slides: Slide[] = [
  {
    id: "web",
    label: "Web Development",
    title: "Websites and web apps built to perform",
    text: "From marketing sites to full platforms, we build fast, accessible products on modern stacks.",
    linkLabel: "Explore web development",
    href: "/web-development",
    visual: "web",
  },
  {
    id: "mobile",
    label: "Mobile App",
    title: "Mobile apps your users keep coming back to",
    text: "iOS and Android apps, cross-platform or fully native, whichever fits your product.",
    linkLabel: "Explore mobile apps",
    href: "/mobile-apps",
    visual: "mobile",
  },
  {
    id: "cloud",
    label: "Cloud DevOps",
    title: "Software and infrastructure that scale with you",
    text: "Custom software, cloud setup, and CI/CD so your team can ship every day without breaking things.",
    linkLabel: "Explore cloud and DevOps",
    href: "/cloud-devops",
    visual: "cloud",
  },
];

/* ---------- Helpers ---------- */

// Passes the stagger index to the CSS module as --i
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const ctrlBtn =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-white hover:bg-white hover:text-purple-700 sm:h-11 sm:w-11 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-4 w-4 sm:h-5 sm:w-5",
};

/* ---------- Slide visuals (pure CSS/HTML, no images needed) ---------- */

function WebVisual() {
  const lines = [
    "w-2/5 bg-purple-200",
    "ml-6 w-4/5 bg-white/80",
    "ml-6 w-3/5 bg-white/60",
    "ml-6 w-1/2 bg-purple-300",
    "ml-6 w-4/5 bg-white/80",
    "w-2/5 bg-purple-200",
    "w-1/3 bg-white/50",
  ];
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl bg-white/10 shadow-2xl ring-1 ring-white/25">
      <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
      </div>
      <div className="space-y-3 p-5">
        {lines.map((cls, i) => (
          <div
            key={i}
            className={`${styles.grow} h-2.5 rounded-full ${cls}`}
            style={idx(i)}
          />
        ))}
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="w-52 rounded-[2.25rem] bg-white/10 p-3 shadow-2xl ring-1 ring-white/25">
      <div className="rounded-[1.6rem] bg-purple-950/70 p-4">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/30" />
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`${styles.rise} flex items-center gap-3 rounded-xl bg-white/10 p-3`}
              style={idx(i)}
            >
              <span className="h-8 w-8 shrink-0 rounded-full bg-purple-300" />
              <span className="flex-1 space-y-1.5">
                <span className="block h-2 w-4/5 rounded-full bg-white/80" />
                <span className="block h-2 w-1/2 rounded-full bg-white/40" />
              </span>
            </div>
          ))}
        </div>
        <div
          className={`${styles.rise} mt-4 h-9 rounded-full bg-white`}
          style={idx(3)}
        />
      </div>
    </div>
  );
}

function CloudVisual() {
  const steps = [
    { name: "Build", status: "Passed" },
    { name: "Test", status: "Passed" },
    { name: "Deploy", status: "Live" },
  ];
  return (
    <div className="w-full max-w-xs space-y-3">
      {steps.map((s, i) => (
        <div
          key={s.name}
          className={`${styles.rise} flex items-center justify-between rounded-xl bg-white/10 px-4 py-3.5 ring-1 ring-white/25`}
          style={idx(i)}
        >
          <span className="flex items-center gap-3">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-purple-700">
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
            <span className="font-medium">{s.name}</span>
          </span>
          <span className="text-sm text-purple-100">{s.status}</span>
        </div>
      ))}
    </div>
  );
}

const visuals = { web: WebVisual, mobile: MobileVisual, cloud: CloudVisual };

/* ---------- Carousel ---------- */

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null); // slide being covered
  const [moved, setMoved] = useState(false); // true after the first change
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusIn, setFocusIn] = useState(false);
  const startX = useRef<number | null>(null);

  const paused = userPaused || hovering || focusIn;

  const go = useCallback(
    (n: number) => {
      const target = (n + slides.length) % slides.length;
      if (target === current) return;
      setPrev(current);
      setCurrent(target);
      setMoved(true);
    },
    [current]
  );

  // Start paused for people who prefer reduced motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUserPaused(true);
    }
  }, []);

  // Drop the covered slide once the diamond has finished
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), TRANSITION_MS);
    return () => clearTimeout(t);
  }, [prev, current]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(current - 1);
    }
  };

  // Swipe
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
  };

  // Pause for keyboard users while focus is inside (not after a mouse click)
  const onFocusCapture = (e: FocusEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocusIn(true);
  };
  const onBlurCapture = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setFocusIn(false);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ProEx services"
      onKeyDown={onKeyDown}
      onFocusCapture={onFocusCapture}
      onBlurCapture={onBlurCapture}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      style={{ "--interval": `${INTERVAL_MS}ms` } as CSSProperties}
      className={`${styles.root} relative isolate h-144 overflow-hidden bg-purple-950 text-white sm:h-152 lg:h-160 ${
        moved ? styles.moved : ""
      } ${paused ? styles.paused : ""}`}
    >
      {/* Slides */}
      <div
        className={styles.viewport}
        aria-live={paused ? "polite" : "off"}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        {slides.map((s, i) => {
          const isActive = i === current;
          const Visual = visuals[s.visual];
          return (
            <div
              key={s.id}
              id={`carousel-slide-${s.id}`}
              role="tabpanel"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!isActive}
              className={`${styles.slide} ${styles[`v${i % 3}`]} ${
                isActive ? styles.active : ""
              } ${i === prev ? styles.prev : ""}`}
            >
              <div
                className={`${styles.inner} mx-auto flex h-full max-w-7xl items-center gap-12 px-4 pb-28 pt-10 sm:px-6 lg:px-8`}
              >
                <div className="max-w-xl flex-1">
                  <h2
                    className={`${styles.item} text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl`}
                    style={idx(0)}
                  >
                    {s.title}
                  </h2>
                  <p
                    className={`${styles.item} mt-5 max-w-lg text-lg text-purple-100`}
                    style={idx(1)}
                  >
                    {s.text}
                  </p>
                  <div
                    className={`${styles.item} mt-8 flex flex-wrap items-center gap-4`}
                    style={idx(2)}
                  >
                    <Link
                      href="/contact"
                      tabIndex={isActive ? undefined : -1}
                      className={styles.cta}
                    >
                      Start a project
                    </Link>
                    <Link
                      href={s.href}
                      tabIndex={isActive ? undefined : -1}
                      className={styles.secondaryCta}
                    >
                      <span>{s.linkLabel}</span>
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
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className={`${styles.visual} hidden flex-1 items-center justify-center md:flex`}
                >
                  <Visual />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-2 px-3 pb-5 sm:gap-6 sm:px-6 sm:pb-6 lg:px-8">
          {/* Slide tabs with progress */}
          <div
            role="tablist"
            aria-label="Choose a slide"
            className="pointer-events-auto flex min-w-0 items-center gap-1.5 sm:gap-3"
          >
            {slides.map((s, i) => {
              const isActive = i === current;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`carousel-tab-${s.id}`}
                  aria-selected={isActive}
                  aria-controls={`carousel-slide-${s.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => go(i)}
                  className={`${styles.tab} ${
                    isActive
                      ? `${styles.tabActive} w-24 sm:w-44`
                      : "w-12 sm:w-24"
                  } group flex shrink-0 flex-col justify-between rounded-xl px-2.5 py-2 text-left sm:px-3.5 sm:py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
                >
                  <span className="flex items-center justify-between gap-1.5">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-wider sm:text-xs ${
                        isActive
                          ? "text-purple-200"
                          : "text-purple-300/60 group-hover:text-purple-200"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-white"
                      />
                    )}
                  </span>

                  <span
                    className={`mt-1 block truncate text-xs font-medium transition-colors sm:text-sm motion-reduce:transition-none ${
                      isActive
                        ? "text-white"
                        : "text-purple-200/80 group-hover:text-white"
                    }`}
                  >
                    {s.label}
                  </span>

                  <span className={styles.track}>
                    {isActive && (
                      <span
                        key={current}
                        className={styles.fill}
                        onAnimationEnd={() => go(current + 1)}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Previous / pause / next */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(current - 1)}
              className={ctrlBtn}
            >
              <svg {...iconProps}>
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setUserPaused((v) => !v)}
              className={ctrlBtn}
            >
              {userPaused ? (
                <svg {...iconProps} fill="currentColor" stroke="none">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg {...iconProps} fill="currentColor" stroke="none">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              )}
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(current + 1)}
              className={ctrlBtn}
            >
              <svg {...iconProps}>
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
