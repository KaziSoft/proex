import Image from "next/image";

export type ClientLogo = {
  name: string;
  /** Path in /public, e.g. "/logos/agno.png". The name shows if omitted. */
  logo?: string;
  /** Optional link, e.g. to the project page */
  href?: string;
};

type RecentProjectsProps = {
  clients?: ClientLogo[];
  title?: string;
  subtitle?: string;
  /** Seconds each card takes to pass. Lower is faster. */
  secondsPerLogo?: number;
};

// Replace the logo paths with your own files in /public/logos
const defaultClients: ClientLogo[] = [
  { name: "SR Telecom Limited", logo: "/logos/sr-telecom.png" },
  { name: "Agno", logo: "/logos/agno.png" },
  { name: "Mango ICT Services Ltd", logo: "/logos/mango-ict.png" },
  { name: "Jibondhara Solutions", logo: "/logos/jibondhara.png" },
  { name: "Cosmopolitan Communications Limited", logo: "/logos/cosmopolitan.png" },
  { name: "Brilliant Connect", logo: "/logos/brilliant-connect.png" },
  { name: "BTRC", logo: "/logos/btrc.png" },
  { name: "Summit Communications Limited", logo: "/logos/summit.png" },
  { name: "Bangla Telecom", logo: "/logos/bangla-telecom.png" },
  { name: "Mir Telecom", logo: "/logos/mir-telecom.png" },
];

function LogoCard({ client }: { client: ClientLogo }) {
  const content = client.logo ? (
    <Image
      src={client.logo}
      alt={client.name}
      width={160}
      height={64}
      className="h-16 w-auto max-w-[160px] object-contain"
    />
  ) : (
    <span className="px-4 text-center text-base font-semibold text-gray-800">
      {client.name}
    </span>
  );

  const className =
    "flex h-[110px] w-[220px] shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)]";

  return client.href ? (
    <a href={client.href} className={className} aria-label={client.name}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export default function RecentProjects({
  clients = defaultClients,
  title = "Our Recent Projects",
  subtitle = "Trusted by leading companies",
  secondsPerLogo = 8,
}: RecentProjectsProps) {
  if (clients.length === 0) return null;

  const duration = `${clients.length * secondsPerLogo}s`;

  return (
    <section className="w-full bg-white py-16">
      <style>{`
        @keyframes rp-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .rp-track { animation: rp-marquee var(--rp-duration) linear infinite; }
        .rp-marquee:hover .rp-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .rp-track { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
      </div>

      {/* Edges fade out; padding leaves room for the hover lift and shadow */}
      <div
        className="rp-marquee mt-10 overflow-hidden py-6"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div
          className="rp-track flex w-max gap-6 pr-6"
          style={{ "--rp-duration": duration } as React.CSSProperties}
        >
          {clients.map((client) => (
            <LogoCard key={client.name} client={client} />
          ))}
          {/* Second copy makes the loop seamless */}
          {clients.map((client) => (
            <div key={`${client.name}-copy`} aria-hidden="true">
              <LogoCard client={{ ...client, href: undefined }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}