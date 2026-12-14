import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/* ---------- Content: edit these ---------- */

const contact = {
  email: "care@proexbd.com",
  phone: "+88 01771585899",
  address: "Police Plaza, Gulshan-01, Dhaka-Bangladesh",
};

/* Same logo file and size as the Navbar */
const LOGO_SRC = "/img/logo.png"; // put your logo in public/img/
const LOGO_WIDTH = 120; // the image file's real pixel size (any size with the
const LOGO_HEIGHT = 32; // same ratio works; the display height is set below)

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-apps" },
  { label: "Custom Software", href: "/services/custom-software" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
  { label: "Maintenance & Support", href: "/services/support" },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

type Social = { label: string; href: string; icon: ReactNode };

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
};

const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg {...iconProps}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg {...iconProps}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: (
      <svg {...iconProps}>
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
];

/* ---------- Shared styles ---------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const footerLink = `rounded-sm text-purple-100 underline-offset-4 transition-colors motion-reduce:transition-none ${focusRing}`;

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={footerLink}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-purple-200"
    >
      {children}
    </svg>
  );
}

/* ---------- Footer ---------- */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-purple-700 text-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="ProEx home"
              className={`inline-flex items-center rounded-md ${focusRing}`}
            >
              {/* alt="" because the link already has aria-label="ProEx home" */}
              <Image
                src={LOGO_SRC}
                alt=""
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                className="h-8 w-auto"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-purple-100">
              We design and build websites, apps, and custom software for
              businesses that want to ship with confidence.
            </p>

            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-purple-500 transition-colors hover:border-white hover:bg-white hover:text-purple-700 motion-reduce:transition-none ${focusRing}`}
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-3">
            <LinkColumn title="Services" links={services} />
          </div>

          <div className="lg:col-span-2">
            <LinkColumn title="Company" links={company} />
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">Contact us</h2>
            <ul className="mt-4 space-y-3 text-sm text-purple-100">
              <li className="flex gap-3">
                <ContactIcon>
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </ContactIcon>
                <a
                  href={`mailto:${contact.email}`}
                  className={`break-all ${footerLink}`}
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <ContactIcon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </ContactIcon>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className={footerLink}
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <ContactIcon>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </ContactIcon>
                <address className="not-italic">{contact.address}</address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-purple-600 pt-6 text-sm text-purple-100 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} ProEx. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex gap-6">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={footerLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
