import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const communities = [
  {
    name: "Kirkland",
    tag: "HQ",
    desc: "Our home base — fastest response times and priority scheduling for all Kirkland residents.",
    href: "/locations/kirkland-wa",
  },
  {
    name: "Seattle",
    tag: "New",
    desc: "Serving Queen Anne, Capitol Hill, Ballard, Fremont & Magnolia — specialists in alley garages and pre-1960 housing stock.",
    href: "/locations/seattle-wa",
  },
  {
    name: "Bellevue",
    tag: "",
    desc: "Serving Bellevue's premier neighborhoods with professional garage door repair and installation.",
    href: "/locations/bellevue-wa",
  },
  {
    name: "Redmond",
    tag: "",
    desc: "Rapid garage door service for Redmond homes, from the tech corridor to Trilogy.",
    href: "/locations/redmond-wa",
  },
  {
    name: "Bothell",
    tag: "",
    desc: "North Eastside residents count on us for reliable repairs, spring replacements, and new installations.",
    href: "/locations/bothell-wa",
  },
  {
    name: "Woodinville",
    tag: "",
    desc: "Same-day service for Woodinville homes — from cottage-style properties to large estate garages.",
    href: "/locations/woodinville-wa",
  },
  {
    name: "Mercer Island",
    tag: "",
    desc: "Island residents receive priority scheduling and white-glove service on every visit.",
    href: "/locations/mercer-island-wa",
  },
  {
    name: "Kenmore",
    tag: "",
    desc: "Same-day garage door repair and installation for Kenmore homeowners along the Lake Washington shoreline.",
    href: "/locations/kenmore-wa",
  },
];

// Entries without an href have no city page yet — rendered as plain text, never as a link to a missing route.
const secondaryCities: { label: string; href?: string }[] = [
  { label: "Lynnwood, WA",          href: "/locations/lynnwood-wa" },
  { label: "Issaquah, WA",          href: "/locations/issaquah-wa" },
  { label: "Renton, WA",            href: "/locations/renton-wa" },
  { label: "Shoreline, WA",         href: "/locations/shoreline-wa" },
  { label: "Mill Creek, WA",        href: "/locations/mill-creek-wa" },
  { label: "Mountlake Terrace, WA", href: "/locations/mountlake-terrace-wa" },
  { label: "Newcastle, WA" },
  { label: "Clyde Hill, WA" },
];

export default function CommunitiesGrid() {
  return (
    <section className="py-20 lg:py-28 bg-offwhite" aria-labelledby="communities-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-14">
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">
            Service Areas
          </p>
          <h2 id="communities-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
            Proudly Serving the Eastside
          </h2>
          <p className="mt-4 text-slate-600 text-lg max-w-xl mx-auto">
            Zeus Garage Doors provides expert repair and installation across Seattle and the entire Eastside.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {communities.map(({ name, tag, desc, href }) => (
            <Link
              key={name}
              to={href}
              className="card card-hover group p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="icon-tile h-10 w-10 transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep group-hover:ring-gold" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                {tag && (
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${tag === "HQ" ? "bg-navy text-gold" : "bg-gold/15 text-gold-ink"}`}>
                    {tag}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">
                {name}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed flex-1">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                View service area <ArrowRight size={15} className="text-gold-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm font-medium mb-4">
            Also Providing Same-Day Garage Door Service To:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {secondaryCities.map(({ label, href }) =>
              href ? (
                <Link
                  key={label}
                  to={href}
                  className="px-4 py-2 rounded-full bg-white ring-1 ring-inset ring-slate-200 text-slate-700 text-sm font-medium hover:ring-gold hover:text-navy transition"
                >
                  {label}
                </Link>
              ) : (
                <span
                  key={label}
                  className="px-4 py-2 rounded-full bg-white/60 ring-1 ring-inset ring-slate-200 text-slate-500 text-sm font-medium"
                >
                  {label}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
