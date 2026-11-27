/**
 * Footer.tsx — Zeus Garage Doors
 * Sitewide links to every service, city, and key page. Plain descriptive anchors only —
 * no keyword-stuffed "service + city" link lists (Google treats those as over-optimization).
 */

import { Link } from "react-router-dom";
import { BadgeCheck, BadgeDollarSign, Clock, Mail, MapPin, Phone, ShieldCheck, Wrench, Zap } from "lucide-react";

const SERVICES = [
  { label: "Emergency Repair", href: "/emergency-garage-door-repair" },
  { label: "Spring Replacement", href: "/services/spring-replacement" },
  { label: "Opener Repair & Install", href: "/services/opener-repair" },
  { label: "Off-Track Door Repair", href: "/services/off-track-repair" },
  { label: "Cable Replacement", href: "/services/cable-replacement" },
  { label: "Panel Replacement", href: "/services/panel-replacement" },
  { label: "New Door Installation", href: "/services/new-installation" },
  { label: "Roller Replacement", href: "/services/roller-replacement" },
  { label: "Sensor Repair", href: "/services/sensor-repair" },
  { label: "Tune-Up & Maintenance", href: "/services/garage-door-tune-up" },
  { label: "Weather Seal Replacement", href: "/services/weather-seal-replacement" },
  { label: "Remote & Keypad Programming", href: "/services/remote-keypad-programming" },
  { label: "Track Repair", href: "/services/track-repair" },
  { label: "Safety Inspection", href: "/services/safety-inspection" },
  { label: "Opener Installation", href: "/services/manual-to-automatic-conversion" },
  { label: "Noise Reduction", href: "/services/noise-reduction" },
  { label: "All Garage Door Services", href: "/services" },
];

const LOCATIONS = [
  { label: "Kirkland, WA", href: "/locations/kirkland-wa" },
  { label: "Bellevue, WA", href: "/locations/bellevue-wa" },
  { label: "Redmond, WA", href: "/locations/redmond-wa" },
  { label: "Mercer Island, WA", href: "/locations/mercer-island-wa" },
  { label: "Lynnwood, WA", href: "/locations/lynnwood-wa" },
  { label: "Bothell, WA", href: "/locations/bothell-wa" },
  { label: "Woodinville, WA", href: "/locations/woodinville-wa" },
  { label: "Kenmore, WA", href: "/locations/kenmore-wa" },
  { label: "Seattle, WA", href: "/locations/seattle-wa" },
  { label: "Issaquah, WA", href: "/locations/issaquah-wa" },
  { label: "Renton, WA", href: "/locations/renton-wa" },
  { label: "Shoreline, WA", href: "/locations/shoreline-wa" },
  { label: "Mill Creek, WA", href: "/locations/mill-creek-wa" },
  { label: "Mountlake Terrace, WA", href: "/locations/mountlake-terrace-wa" },
];

const NEIGHBORHOODS = [
  { label: "Juanita", href: "/locations/kirkland-wa" },
  { label: "Totem Lake", href: "/locations/kirkland-wa" },
  { label: "Finn Hill", href: "/locations/kirkland-wa" },
  { label: "Houghton", href: "/locations/kirkland-wa" },
  { label: "Bridle Trails", href: "/locations/kirkland-wa" },
  { label: "Kingsgate", href: "/locations/kirkland-wa" },
  { label: "Somerset, Bellevue", href: "/locations/bellevue-wa" },
  { label: "Crossroads, Bellevue", href: "/locations/bellevue-wa" },
  { label: "Factoria, Bellevue", href: "/locations/bellevue-wa" },
  { label: "Eastgate, Bellevue", href: "/locations/bellevue-wa" },
  { label: "Lakemont, Bellevue", href: "/locations/bellevue-wa" },
  { label: "Education Hill", href: "/locations/redmond-wa" },
  { label: "Overlake, Redmond", href: "/locations/redmond-wa" },
  { label: "Grass Lawn", href: "/locations/redmond-wa" },
  { label: "Hollywood Hill", href: "/locations/woodinville-wa" },
  { label: "Canyon Park, Bothell", href: "/locations/bothell-wa" },
  { label: "Meadowdale, Lynnwood", href: "/locations/lynnwood-wa" },
  { label: "Alderwood, Lynnwood", href: "/locations/lynnwood-wa" },
  { label: "Issaquah Highlands", href: "/locations/issaquah-wa" },
  { label: "Kennydale, Renton", href: "/locations/renton-wa" },
  { label: "Richmond Beach, Shoreline", href: "/locations/shoreline-wa" },
  { label: "Town Center, Mill Creek", href: "/locations/mill-creek-wa" },
  { label: "Lake Ballinger, Mountlake Terrace", href: "/locations/mountlake-terrace-wa" },
];

const COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service Area", href: "/service-area" },
  { label: "Blog", href: "/blog" },
  { label: "Safety Checklist", href: "/safety-checklist" },
  { label: "Local FAQ", href: "/local-faq" },
  { label: "Contact", href: "/contact" },
  { label: "Get an Estimate", href: "/contact#estimate" },
];

const BLOG_POSTS = [
  {
    label: "Why Is My Garage Door Opening by Itself?",
    href: "/blog/garage-door-opens-by-itself",
  },
  {
    label: "Spring Replacement Cost Factors",
    href: "/blog/spring-replacement-cost-factors",
  },
  {
    label: "LiftMaster vs Genie: Best Opener for PNW",
    href: "/blog/best-garage-door-opener-pnw",
  },
];

function FooterLinkList({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-white text-sm font-semibold mb-4">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.href}
              className="text-white/60 hover:text-gold-light text-sm transition-colors leading-snug"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TRUST = [
  { icon: Zap, text: "Same-Day Service Available" },
  { icon: ShieldCheck, text: "Licensed & Insured" },
  { icon: BadgeCheck, text: "5-Year Warranty on Parts & Labor" },
  { icon: BadgeDollarSign, text: "Honest Upfront Pricing" },
  { icon: Wrench, text: "LiftMaster Specialist" },
  { icon: MapPin, text: "Locally Owned — Kirkland, WA" },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="bg-navy-deep text-white"
    >
      {/* ── TRUST BAR */}
      <div className="border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-6 gap-y-4">
            {TRUST.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-2.5 text-[13px] leading-snug text-white/75"
              >
                <Icon size={18} className="text-gold shrink-0" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── MAIN FOOTER GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] gap-x-8 gap-y-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-block mb-6" aria-label="Zeus Garage Doors Home">
              <img
                src="/zeus-logo-navbar-gold.webp"
                alt="Zeus Garage Doors"
                width={397}
                height={160}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <address className="not-italic text-white/65 text-sm space-y-3 mb-6">
              <p className="text-white font-semibold">
                Zeus Garage Doors and Gate Repair LLC
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="text-gold shrink-0" aria-hidden="true" />
                Kirkland, WA 98034
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={16} className="text-gold shrink-0" aria-hidden="true" />
                <a
                  href="tel:+14254486443"
                  className="text-white hover:text-gold-light transition-colors font-semibold"
                  aria-label="Call Zeus Garage Doors"
                >
                  425-448-6443
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={16} className="text-gold shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@zeusgaragedoorswa.com"
                  className="hover:text-white transition-colors"
                >
                  info@zeusgaragedoorswa.com
                </a>
              </p>
            </address>

            <div className="rounded-2xl bg-white/[0.04] ring-1 ring-inset ring-white/10 p-4 text-[13px] text-white/65">
              <p className="flex items-center gap-2 text-white font-semibold text-sm mb-2.5">
                <Clock size={16} className="text-gold" aria-hidden="true" /> Hours
              </p>
              <dl className="space-y-1.5">
                <div className="flex justify-between gap-3"><dt>Sun – Thu</dt><dd className="text-white/85 whitespace-nowrap">6 AM – 10 PM</dd></div>
                <div className="flex justify-between gap-3"><dt>Friday</dt><dd className="text-white/85 whitespace-nowrap">6 AM – 6 PM</dd></div>
                <div className="flex justify-between gap-3"><dt>Saturday</dt><dd>Closed</dd></div>
              </dl>
              <p className="mt-3 pt-3 border-t border-white/10 leading-snug">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 mr-1.5 align-middle" aria-hidden="true" />
                Night emergency dispatch available Sun–Thu after hours. Not available Fri night or Sat. All times Pacific.
              </p>
            </div>
          </div>

          <FooterLinkList title="Our Services" links={SERVICES} />
          <FooterLinkList title="Areas We Serve" links={LOCATIONS} />
          <FooterLinkList title="Neighborhoods" links={NEIGHBORHOODS} />

          <div className="space-y-10">
            <FooterLinkList title="Company" links={COMPANY} />
            <FooterLinkList title="Recent Posts" links={BLOG_POSTS} />
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row justify-between gap-4 text-xs text-white/45 leading-relaxed">
          <p className="max-w-3xl">
            © {__BUILD_YEAR__} Zeus Garage Doors and Gate Repair LLC. All rights reserved.
            Serving Kirkland, Bellevue, Redmond, Seattle, Mercer Island, Renton, Issaquah, Shoreline, Bothell, Kenmore, Woodinville, Lynnwood, Mill Creek &amp; Mountlake Terrace.
            WA Lic. #ZEUSGGD740KN · Bonded &amp; Insured.
          </p>
          <div className="flex gap-5 shrink-0">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
