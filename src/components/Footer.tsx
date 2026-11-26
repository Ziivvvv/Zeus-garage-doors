/**
 * Footer.tsx — Zeus Garage Doors
 * Internal linking engine: every city × every service
 * Semantic HTML5 footer with schema-friendly markup
 * Link equity flows from footer → city pages → service pages (bidirectional)
 */

import { Link } from "react-router-dom";

const SERVICES = [
  { label: "🚨 Emergency Repair", href: "/emergency-garage-door-repair" },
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
      <h3 className="text-gold text-xs font-bold uppercase tracking-widest mb-4">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.href}
              className="text-white/70 hover:text-white text-sm transition-colors leading-relaxed"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="bg-navy text-white"
    >
      {/* ── TRUST BAR */}
      <div className="border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              { icon: "⚡", text: "Same-Day Service Available" },
              { icon: "🏆", text: "Licensed & Insured" },
              { icon: "🛡️", text: "5-Year Warranty on Parts & Labor" },
              { icon: "💯", text: "Honest Upfront Pricing" },
              { icon: "🔧", text: "LiftMaster Specialist" },
              { icon: "📍", text: "Locally Owned — Kirkland, WA" },
            ].map((trust) => (
              <div
                key={trust.text}
                className="flex items-center gap-2 text-sm text-white/80"
              >
                <span aria-hidden="true">{trust.icon}</span>
                <span>{trust.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN FOOTER GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-center md:items-start">
            <Link to="/" className="inline-block mb-5" aria-label="Zeus Garage Doors Home">
              <img
                src="/zeus-logo-footer.webp"
                alt="Zeus Garage Doors"
                loading="lazy"
                decoding="async"
                className="w-48 mx-auto md:mx-0 md:w-auto md:h-16 lg:h-20 object-contain"
              />
            </Link>

            <address className="not-italic text-white/70 text-sm space-y-2 mb-5 text-center md:text-left">
              <p>
                <strong className="text-white">
                  Zeus Garage Doors and Gate Repair LLC
                </strong>
              </p>
              <p>Kirkland, WA 98034</p>
              <p>
                <a
                  href="tel:+14254486443"
                  className="text-gold hover:text-white transition-colors font-semibold"
                  aria-label="Call Zeus Garage Doors"
                >
                  425-448-6443
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@zeusgaragedoorswa.com"
                  className="text-white/60 hover:text-white transition-colors text-xs"
                >
                  info@zeusgaragedoorswa.com
                </a>
              </p>
            </address>

            <div className="text-white/60 text-xs text-center md:text-left">
              <p className="text-white/90 font-semibold text-sm mb-1">Hours</p>
              <p>Sunday – Thursday: 6:00 AM – 10:00 PM (PT)</p>
              <p>Friday: 6:00 AM – 6:00 PM (PT)</p>
              <p>Saturday: Closed</p>
              <p className="text-red-400/80 mt-2 leading-snug">
                * Night emergency dispatch available Sun–Thur after hours. Not available Fri night or Sat.
              </p>
            </div>
          </div>

          <FooterLinkList title="Our Services" links={SERVICES} />
          <FooterLinkList title="Areas We Serve" links={LOCATIONS} />
          <FooterLinkList title="Neighborhoods" links={NEIGHBORHOODS} />

          <div className="space-y-8">
            <FooterLinkList title="Company" links={COMPANY} />
            <FooterLinkList title="Recent Posts" links={BLOG_POSTS} />
          </div>
        </div>

        {/* ── CITY × SERVICE MATRIX */}
        <div className="mt-12 pt-10 border-t border-white/10">
          <p className="text-gold text-xs font-bold uppercase tracking-widest mb-5">
            Garage Door Repair by City
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {[
              { text: "Garage Door Repair Kirkland WA", href: "/locations/kirkland-wa" },
              { text: "Garage Door Repair Bellevue WA", href: "/locations/bellevue-wa" },
              { text: "Garage Door Repair Redmond WA", href: "/locations/redmond-wa" },
              { text: "Garage Door Repair Lynnwood WA", href: "/locations/lynnwood-wa" },
              { text: "Garage Door Repair Bothell WA", href: "/locations/bothell-wa" },
              { text: "Garage Door Repair Mercer Island", href: "/locations/mercer-island-wa" },
              { text: "Garage Door Repair Woodinville WA", href: "/locations/woodinville-wa" },
              { text: "Garage Door Repair Kenmore WA", href: "/locations/kenmore-wa" },
              { text: "Garage Door Repair Issaquah WA", href: "/locations/issaquah-wa" },
              { text: "Garage Door Repair Renton WA", href: "/locations/renton-wa" },
              { text: "Garage Door Repair Shoreline WA", href: "/locations/shoreline-wa" },
              { text: "Garage Door Repair Mill Creek WA", href: "/locations/mill-creek-wa" },
              { text: "Garage Door Repair Mountlake Terrace WA", href: "/locations/mountlake-terrace-wa" },
              { text: "Spring Replacement Kirkland", href: "/services/spring-replacement" },
              { text: "Smart Opener Install Bothell WA", href: "/services/opener-repair" },
              { text: "Opener Repair Bellevue WA", href: "/services/opener-repair" },
              { text: "Emergency Garage Door Eastside WA", href: "/emergency-garage-door-repair" },
              { text: "LiftMaster Repair Kirkland WA", href: "/services/opener-repair" },
              { text: "Off-Track Repair Kirkland", href: "/services/off-track-repair" },
              { text: "Cable Repair Bellevue WA", href: "/services/cable-replacement" },
              { text: "Luxury Door Repair Mercer Island", href: "/locations/mercer-island-wa" },
              { text: "Spring Replacement Lynnwood WA", href: "/services/spring-replacement" },
              { text: "New Garage Door Installation Kirkland", href: "/services/new-installation" },
              { text: "Garage Door Repair Seattle WA", href: "/locations/seattle-wa" },
              { text: "Emergency Garage Door Repair Seattle", href: "/emergency-garage-door-repair" },
              { text: "Garage Door Spring Replacement Seattle", href: "/services/spring-replacement" },
              { text: "Alley Garage Door Repair Seattle", href: "/locations/seattle-wa" },
              { text: "Garage Door Repair Queen Anne Seattle", href: "/locations/seattle-wa" },
              { text: "Garage Door Repair Capitol Hill Seattle", href: "/locations/seattle-wa" },
              { text: "Garage Door Repair Ballard Seattle", href: "/locations/seattle-wa" },
              { text: "Garage Door Roller Replacement Kirkland", href: "/services/roller-replacement" },
              { text: "Garage Door Sensor Repair Bellevue WA", href: "/services/sensor-repair" },
              { text: "Garage Door Tune-Up Kirkland WA", href: "/services/garage-door-tune-up" },
              { text: "Garage Door Maintenance Redmond WA", href: "/services/garage-door-tune-up" },
              { text: "Weather Seal Replacement Kirkland", href: "/services/weather-seal-replacement" },
              { text: "Garage Door Remote Programming Bellevue", href: "/services/remote-keypad-programming" },
              { text: "Garage Door Track Repair Kirkland WA", href: "/services/track-repair" },
              { text: "Garage Door Safety Inspection Kirkland", href: "/services/safety-inspection" },
              { text: "Garage Door Opener Installation Bellevue", href: "/services/manual-to-automatic-conversion" },
              { text: "Noisy Garage Door Repair Kirkland WA", href: "/services/noise-reduction" },
              { text: "Quiet Garage Door Upgrade Redmond WA", href: "/services/noise-reduction" },
              { text: "Garage Door Roller Replacement Seattle", href: "/services/roller-replacement" },
              { text: "Garage Door Track Repair Bellevue WA", href: "/services/track-repair" },
            ].map((link) => (
              <Link
                key={link.href + link.text}
                to={link.href}
                className="text-white/40 hover:text-white/70 text-xs transition-colors"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <p>
            © {currentYear} Zeus Garage Doors and Gate Repair LLC. All rights reserved.
            Serving Kirkland, Bellevue, Redmond, Seattle, Mercer Island, Renton, Issaquah, Shoreline, Bothell, Kenmore, Woodinville, Lynnwood, Mill Creek &amp; Mountlake Terrace.
            WA Lic. #ZEUSGGD740KN · Bonded &amp; Insured.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white/70 transition-colors">
              Terms
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
