"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import styles from "./Navbar.module.css";

type Service = { title: string; description: string; href: string };

const services: Service[] = [
  {
    title: "Web Development",
    description: "Fast, scalable websites and web apps.",
    href: "/web-development",
  },
  {
    title: "Mobile App Development",
    description: "iOS and Android apps built to last.",
    href: "/mobile-apps",
  },
  {
    title: "Custom Software",
    description: "Tools built around how your team works.",
    href: "/custom-software",
  },
  {
    title: "UI/UX Design",
    description: "Interfaces people understand at a glance.",
    href: "/ui-ux-design",
  },
  {
    title: "Cloud & DevOps",
    description: "Reliable hosting, CI/CD, and monitoring.",
    href: "/cloud-devops",
  },
  {
    title: "Maintenance & Support",
    description: "Updates, fixes, and help when you need it.",
    href: "/support",
  },
];

const mobileLinks = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

const linkBase =
  "rounded-md px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const DRAWER_MS = 300;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        fillRule="evenodd"
        d="M5.22 7.22a.75.75 0 0 1 1.06 0L10 10.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.28a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M7.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L10.94 10 7.22 6.28a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M12.78 5.22a.75.75 0 0 1 0 1.06L9.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ---------- Logo: edit these ---------- */
const LOGO_SRC = "/img/logo.png"; // put your logo in public/img/
const LOGO_WIDTH = 120; // the image file's real pixel size (any size with the
const LOGO_HEIGHT = 32; // same ratio works; the display height is set below)

function Logo() {
  return (
    // alt="" because the surrounding link already has aria-label="ProEx home"
    <Image
      src={LOGO_SRC}
      alt=""
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority
      className="h-10 w-auto"
    />
  );
}

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false); // mobile drawer: intent
  const [mobileMounted, setMobileMounted] = useState(false); // in the DOM
  const [mobileShown, setMobileShown] = useState(false); // slid in
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // mobile accordion

  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const subBackRef = useRef<HTMLButtonElement>(null);
  const mobileServicesTriggerRef = useRef<HTMLButtonElement>(null);
  const skipSubFocus = useRef(true);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close everything on route change
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Drawer: mount first, then slide in on the next frames; slide out, then unmount
  useEffect(() => {
    if (menuOpen) {
      setMobileMounted(true);
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setMobileShown(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    setMobileShown(false);
    const t = setTimeout(() => {
      setMobileMounted(false);
      setMobileServicesOpen(false);
    }, DRAWER_MS);
    return () => clearTimeout(t);
  }, [menuOpen]);

  // Keep keyboard focus sensible when the Services panel slides in or out
  useEffect(() => {
    if (skipSubFocus.current) {
      skipSubFocus.current = false;
      return;
    }
    if (!mobileMounted) return;
    (mobileServicesOpen ? subBackRef : mobileServicesTriggerRef).current?.focus({
      preventScroll: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileServicesOpen]);

  // Move focus into the drawer once it is open
  useEffect(() => {
    if (mobileShown) closeRef.current?.focus();
  }, [mobileShown]);

  // Lock page scroll while the drawer is in the DOM
  useEffect(() => {
    if (!mobileMounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMounted]);

  // Close the drawer if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close dropdown on outside click, close everything on Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen && mobileServicesOpen) {
        setMobileServicesOpen(false);
        return;
      }
      if (servicesOpen) servicesButtonRef.current?.focus();
      if (menuOpen) toggleRef.current?.focus();
      setServicesOpen(false);
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen, menuOpen, mobileServicesOpen]);

  const closeDrawer = () => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  };

  const desktopLink = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      aria-current={isActive(href) ? "page" : undefined}
      className={`${linkBase} ${
        isActive(href)
          ? "bg-purple-800 text-white"
          : "text-purple-100 hover:bg-purple-600 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-purple-700 text-white shadow-sm">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="ProEx home"
        >
          <Logo />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {desktopLink("/", "Home")}

          {/* Services dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((v) => !v)}
              className={`${linkBase} inline-flex items-center gap-1 ${
                isActive("/services") || servicesOpen
                  ? "bg-purple-800 text-white"
                  : "text-purple-100 hover:bg-purple-600 hover:text-white"
              }`}
            >
              Services
              <Chevron open={servicesOpen} />
            </button>

            {/* pt-3 bridges the gap so hover isn't lost between button and panel */}
            <div
              id="services-menu"
              className={`absolute left-1/2 top-full w-96 -translate-x-1/2 pt-3 transition duration-150 motion-reduce:transition-none ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-1 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-xl bg-white text-gray-900 shadow-xl ring-1 ring-black/5">
                <ul className="p-2">
                  {services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="group block rounded-lg px-3 py-2.5 hover:bg-purple-50 focus-visible:bg-purple-50 focus-visible:outline-2 focus-visible:outline-purple-700"
                      >
                        <span className="block text-sm font-semibold group-hover:text-purple-700">
                          {s.title}
                        </span>
                        <span className="block text-sm text-gray-500">
                          {s.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className="block border-t border-gray-100 bg-purple-50 px-5 py-3 text-sm font-medium text-purple-700 hover:bg-purple-100 focus-visible:outline-2 focus-visible:outline-purple-700"
                >
                  View all Prices
                </Link>
              </div>
            </div>
          </div>

          {desktopLink("/pricing", "Pricing")}
          {desktopLink("/about-us", "About")}
          {desktopLink("/contact", "Contact")}
        </div>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 md:block">
          <Link href="/contact" className={styles.ctaButton}>
            Start a project
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          onClick={() => {
            setMobileServicesOpen(false);
            setMenuOpen(true);
          }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-6 w-6"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile drawer: slides in from the right */}
      {mobileMounted && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-[100] md:hidden"
        >
          {/* Backdrop */}
          <div
            onClick={closeDrawer}
            className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              mobileShown ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Panel */}
          <div
            className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-hidden bg-purple-700 text-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              mobileShown ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header: logo cross-fades to "‹ Services" while the sub panel is open */}
            <div className="relative flex h-16 shrink-0 items-center justify-between border-b border-purple-600 px-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                aria-label="ProEx home"
                className={`flex items-center gap-2 rounded-md transition-[opacity,visibility] duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  mobileServicesOpen ? "invisible opacity-0" : "visible opacity-100"
                }`}
              >
                <Logo />
              </Link>

              <div
                className={`absolute inset-y-0 left-0 right-16 flex items-center pl-4 transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${
                  mobileServicesOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <button
                  ref={subBackRef}
                  type="button"
                  aria-label="Back to main menu"
                  onClick={() => setMobileServicesOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronLeft />
                </button>
                <span className="flex-1 pr-10 text-center text-base font-semibold">
                  Services
                </span>
              </div>

              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={closeDrawer}
                className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="h-6 w-6"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Two stacked views: main list <-> Services list */}
            <div className="relative flex-1 overflow-hidden">
              {/* Main list: drifts left and fades while Services slides in */}
              <ul
                className={`absolute inset-0 space-y-1 overflow-y-auto p-3 transition-[transform,opacity,visibility] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  mobileServicesOpen
                    ? "invisible -translate-x-8 opacity-0"
                    : "visible translate-x-0 opacity-100"
                }`}
              >
                <li>
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive("/") ? "page" : undefined}
                    className={`block rounded-md px-3 py-3 text-lg font-medium focus-visible:outline-2 focus-visible:outline-white ${
                      isActive("/") ? "bg-purple-800" : "hover:bg-purple-600"
                    }`}
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <button
                    ref={mobileServicesTriggerRef}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setMobileServicesOpen(true)}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-lg font-medium hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-white ${
                      isActive("/services") ? "bg-purple-800" : ""
                    }`}
                  >
                    Services
                    <ChevronRight />
                  </button>
                </li>

                {mobileLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`block rounded-md px-3 py-3 text-lg font-medium focus-visible:outline-2 focus-visible:outline-white ${
                        isActive(l.href) ? "bg-purple-800" : "hover:bg-purple-600"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Services list: slides in from the right */}
              <ul
                id="mobile-services"
                aria-label="Services"
                className={`absolute inset-0 space-y-1 overflow-y-auto p-3 transition-[transform,opacity,visibility] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  mobileServicesOpen
                    ? "visible translate-x-0 opacity-100"
                    : "invisible translate-x-full opacity-0"
                }`}
              >
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md px-3 py-3 hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span className="block text-base font-medium">{s.title}</span>
                      <span className="block text-sm text-purple-200">
                        {s.description}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/pricing"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-md px-3 py-3 text-base font-semibold hover:bg-purple-600 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    View all Prices
                  </Link>
                </li>
              </ul>
            </div>

            <div className="shrink-0 border-t border-purple-600 p-4">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className={`${styles.ctaButton} ${styles.ctaButtonFull}`}
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}