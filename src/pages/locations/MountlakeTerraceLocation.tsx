/**
 * pages/locations/MountlakeTerraceLocation.tsx — Zeus Garage Doors
 * Target: "Garage Door Repair Mountlake Terrace WA" — 1,400+ words
 * Schema: LocalBusiness + Service + FAQPage + BreadcrumbList via SEOHead
 * Strategy: 1950s housing stock · Low-headroom & single-car garages · Extension-spring safety · Light-rail-era townhomes
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Shield, Wrench, MapPin, AlertTriangle, CheckCircle, Zap, Home, Ruler, Droplets } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";
import QuoteForm from "@/components/QuoteForm";

// ─── Content ──────────────────────────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors provides same-day garage door repair in Mountlake Terrace, WA — spring replacement, opener repair, cable service, and new door installation, including the low-headroom and single-car garages common in the city's 1950s and 60s homes. Licensed and insured, with flat-rate pricing confirmed on-site. Call 425-448-6443.";

const MOUNTLAKE_TERRACE_FAQS = [
  {
    question: "My Mountlake Terrace garage has very little space above the door — can you still install a new door or opener?",
    answer:
      "Yes. A standard sectional door needs about a foot of headroom above the opening for its springs and track curve, and many of Mountlake Terrace's post-war homes have far less than that. Low-headroom track kits cut the space required roughly in half, and there are compact opener options for ceilings too low for a standard rail. We measure the opening first and tell you exactly which combination fits your garage.",
  },
  {
    question: "Can you convert an old one-piece garage door to a modern sectional door?",
    answer:
      "Yes, and it's one of the most worthwhile upgrades for a 1950s or 60s garage. A one-piece door swings outward as a single slab, which means you can't park close to it, it catches the wind, and its side springs sit exposed under high tension. A sectional door rolls straight up on tracks, seals better against rain, and works with a modern opener that has safety sensors and auto-reverse. We remove the old door and hardware and install the new door, springs, tracks, and opener as one job.",
  },
  {
    question: "Do you serve the Lake Ballinger area and the neighborhoods near the light rail station?",
    answer:
      "Yes. We serve all of Mountlake Terrace: the Lake Ballinger neighborhood, Town Center and the blocks around the transit center and light rail station, Melody Hill, Cedar Terrace, the homes around Terrace Creek Park, and the east side toward Brier. Newer townhomes near the station usually have tuck-under garages with living space directly above, so quiet belt-drive openers and nylon rollers make a real difference there.",
  },
  {
    question: "Are the old extension springs in my garage dangerous?",
    answer:
      "They can be. Extension springs stretch along the horizontal tracks on each side of the door, and when one breaks it releases its tension all at once. Without a safety cable running through the middle of the spring, the broken end can whip across the garage. Many older Mountlake Terrace garages were built before safety cables were standard. We can add safety cables to springs that are still sound, or convert the door to a torsion spring system, which stays on its shaft when it breaks and balances the door more precisely.",
  },
  {
    question: "How do you get to Mountlake Terrace from Kirkland?",
    answer:
      "We take I-405 north to I-5 south and exit at 220th Street SW, or at SR 104 (244th Street SW) for the south end of the city. When the interchange is backed up, we come through Kenmore and Lake Forest Park on SR 522 and up Ballinger Way. Outside of peak traffic the drive typically takes 20 to 30 minutes, and we give you a realistic arrival window when you call.",
  },
  {
    question: "How much does garage door repair cost in Mountlake Terrace, WA?",
    answer:
      "The price depends on the repair and on the door: a single-car door with extension springs is a different job than a double door with torsion springs, and older garages sometimes need hardware that newer ones don't. Zeus provides flat-rate pricing confirmed after an in-person assessment. We don't quote over the phone, and you get the exact price before any work begins.",
  },
  {
    question: "Do you offer emergency garage door service after hours in Mountlake Terrace?",
    answer:
      "Yes. While our standard business hours are Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT) (Saturday closed), Zeus Garage Doors provides specialized emergency dispatch outside of regular business hours for urgent repairs in Mountlake Terrace. If a spring snaps overnight, your door is stuck open, or you have a security concern that cannot wait — call 425-448-6443 and our team will arrange emergency service. After-hours emergency dispatch is available Sunday through Thursday nights only — not Friday nights or Saturday.",
  },
];

const SERVICES = [
  {
    name: "Spring Replacement & Conversions",
    href: "/services/spring-replacement",
    icon: Wrench,
    desc: "Extension and torsion spring replacement, safety cables for existing extension springs, and extension-to-torsion conversions for older garages.",
  },
  {
    name: "Opener Repair & Installation",
    href: "/services/opener-repair",
    icon: Zap,
    desc: "LiftMaster, Chamberlain, and Genie repair or replacement, including compact options for low ceilings. Pre-1993 openers replaced with sensor-equipped units.",
  },
  {
    name: "Manual-to-Automatic Conversion",
    href: "/services/manual-to-automatic-conversion",
    icon: Home,
    desc: "An opener added to a door that has always been lifted by hand: opener selection, mounting, a spring check, and safety sensors in one visit.",
  },
  {
    name: "Low-Headroom Door Installation",
    href: "/services/new-installation",
    icon: Ruler,
    desc: "New sectional doors for single-car and low-headroom openings, including one-piece to sectional conversions with low-headroom track.",
  },
  {
    name: "Cable Replacement",
    href: "/services/cable-replacement",
    icon: Shield,
    desc: "Lift cables and extension-spring safety cables replaced with corrosion-resistant cable. Frayed strands mean it's time.",
  },
  {
    name: "Weather Seal Replacement",
    href: "/services/weather-seal-replacement",
    icon: Droplets,
    desc: "New bottom seals and side weatherstripping for older garages with settled slabs, where wind-driven rain gets in under the door.",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Lake Ballinger",
    blurb: "Homes around the lake and Ballinger Park sit in damp, low-lying air. Corrosion-resistant springs and cables are the right spec here.",
  },
  {
    name: "Town Center & Light Rail Station",
    blurb: "Newer townhomes with tuck-under garages near the transit center. Quiet belt-drive openers and nylon rollers for living space above the door.",
  },
  {
    name: "Melody Hill",
    blurb: "Established homes in the northwest corner of the city, west of I-5. Older garages here often need a spring conversion or a new opener.",
  },
  {
    name: "Cedar Terrace",
    blurb: "Ramblers and split-levels on the city's east side. Low-headroom openings are common in garages of this age, and we carry the track and hardware to fit them.",
  },
  {
    name: "Terrace Creek Park Area",
    blurb: "Wooded lots along the creek ravine keep garage fronts shaded and damp. Regular lubrication and seal checks keep rust from taking hold.",
  },
  {
    name: "East Side & Brier Border",
    blurb: "Larger lots toward Brier, with a mix of attached and detached garages. Full spring, cable, opener, and door service.",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const BREADCRUMBS = [
  { name: "Home", url: "/" },
  { name: "Service Areas", url: "/service-area" },
  { name: "Mountlake Terrace, WA", url: "/locations/mountlake-terrace-wa" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MountlakeTerraceLocation() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair Mountlake Terrace WA | Zeus Garage Doors"
        description="Same-day garage door repair in Mountlake Terrace, WA. Low-headroom garages, spring & opener repair, new doors. Licensed & insured. Call 425-448-6443."
        canonical="/locations/mountlake-terrace-wa"
        pageType="location"
        cityName="Mountlake Terrace"
        serviceName="Garage Door Repair Mountlake Terrace WA"
        serviceDescription={DIRECT_ANSWER}
        faqs={MOUNTLAKE_TERRACE_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          className="relative bg-navy pt-32 pb-20 lg:pt-40 lg:pb-28"
          aria-label="Garage door repair in Mountlake Terrace hero"
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy/90"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(43 90% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(43 90% 50%) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-white/50">
                {BREADCRUMBS.map((crumb, i) => (
                  <li key={crumb.url} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">›</span>}
                    {i === BREADCRUMBS.length - 1 ? (
                      <span className="text-white/90">{crumb.name}</span>
                    ) : (
                      <Link to={crumb.url} className="hover:text-white transition-colors">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Lake Ballinger · Town Center · Melody Hill · Cedar Terrace
                </p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-playfair leading-tight mb-5">
                  Garage Door Repair in Mountlake Terrace, WA
                </h1>

                <div
                  className="bg-white/10 border border-white/20 rounded-2xl px-6 py-5 mb-7 backdrop-blur-sm"
                  role="note"
                  aria-label="Quick answer"
                >
                  <p className="text-gold text-xs font-bold uppercase tracking-wide mb-2">
                    Quick Answer
                  </p>
                  <p className="text-white leading-relaxed text-base">
                    {DIRECT_ANSWER}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-7">
                  <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/40 rounded-full px-4 py-2">
                    <MapPin size={14} className="text-gold flex-shrink-0" />
                    <span className="text-gold text-xs font-bold uppercase tracking-wide">
                      Kirkland-Based · Same-Day Service via I-405 &amp; I-5
                    </span>
                  </div>
                  <Link to="/emergency-garage-door-repair" className="inline-flex items-center gap-2 bg-red-500/15 border border-red-400/30 rounded-full px-4 py-2 hover:bg-red-500/25 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse flex-shrink-0" aria-hidden="true" />
                    <span className="text-red-300 text-xs font-bold uppercase tracking-wide">
                      Night Emergency Service — Sun–Thur
                    </span>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="tel:+14254486443"
                    className="bg-gold hover:bg-gold-dark text-navy font-bold px-7 py-4 rounded-xl text-lg transition-colors shadow-lg"
                    aria-label="Call Zeus Garage Doors in Mountlake Terrace"
                  >
                    📞 Call for Same-Day Service
                  </a>
                  <Link
                    to="/contact#estimate"
                    className="border-2 border-gold text-gold hover:bg-gold hover:text-navy font-bold px-7 py-4 rounded-xl text-lg transition-all"
                  >
                    Free Estimate
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-white rounded-2xl shadow-2xl p-7"
              >
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">
                  Free Estimate — No Obligation
                </p>
                <h2 className="font-playfair text-xl font-bold text-navy mb-1">
                  Get Your Mountlake Terrace Quote
                </h2>
                <p className="text-charcoal/60 text-sm mb-5">
                  We'll call you back promptly during business hours (Sun–Fri).
                </p>
                <QuoteForm />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── INTRO ───────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="intro-mlt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">

              <FadeIn className="lg:col-span-2 space-y-5">
                <h2
                  id="intro-mlt"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
                >
                  Garage Door Repair for Mountlake Terrace's Post-War Homes — and Its New Ones
                </h2>

                <p className="text-charcoal leading-relaxed text-lg">
                  Mountlake Terrace grew fast. Most of the city was built in a single generation after World War II — compact, affordable homes for young families — and it incorporated in 1954. About seventy years later, many of those houses still have their original single-car garages: low ceilings, narrow openings, and door hardware from another era. Zeus Garage Doors serves all of Mountlake Terrace from Kirkland with same-day repair and a truck that carries what these garages actually need.
                </p>

                <p className="text-charcoal leading-relaxed">
                  When an extension spring lets go in a <strong>Melody Hill</strong> rambler, or a townhome door near the <strong>light rail station</strong> won't open before the morning train, it gets fixed that day. A technician inspects the door, gives you the price in person, and starts only when you say so.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Our Mountlake Terrace work covers <a href="/services/spring-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">spring replacement and conversions</a>, <a href="/services/opener-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">opener repair and installation</a>, <a href="/services/manual-to-automatic-conversion" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">manual-to-automatic conversions</a>, <a href="/services/cable-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">cable replacement</a>, <a href="/services/weather-seal-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">weather seal replacement</a>, <a href="/services/off-track-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">off-track repair</a>, and <a href="/services/new-installation" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">new door installation</a>. We serve the city alongside neighboring <a href="/locations/lynnwood-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Lynnwood</a> and <a href="/locations/shoreline-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Shoreline</a>, so the same crew covers the I-5 corridor on both sides of the county line.
                </p>

                <p className="text-charcoal leading-relaxed">
                  The city is changing, too. Since light rail arrived in 2024, new townhomes and mixed-use buildings have been going up around Town Center, and they bring a different kind of garage: tight tuck-under bays with living space directly overhead. We're equipped for both ends of that range.
                </p>

                {/* Local Environment Box */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4">
                  <h3 className="text-navy font-bold text-xl font-playfair mb-3">
                    Small Garages, Settled Slabs, and Northwest Rain
                  </h3>
                  <div className="space-y-3 text-charcoal/80 leading-relaxed">
                    <p>
                      Mountlake Terrace gets the same long, wet winters as the rest of South Snohomish County, and older garages handle that rain worse than new ones. Decades of settling leave the slab uneven, so the bottom seal no longer meets the floor all the way across, and wind-driven rain gets in.
                    </p>
                    <p>
                      Once water is inside, it sits. A single-car garage with one small window dries slowly, and the damp goes to work on bare steel: springs rust between the coils, cables fray at the bottom bracket, and hinges seize. Homes near <strong>Lake Ballinger</strong> and along the Terrace Creek ravine get the worst of it.
                    </p>
                    <p>
                      On Mountlake Terrace calls we install <strong>oil-tempered springs</strong> and <strong>corrosion-resistant cables</strong>, and we check the bottom seal against the slab on every visit. Keeping water out costs less than replacing what it ruins.
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Sidebar */}
              <FadeIn delay={0.1} className="space-y-5">
                <div className="bg-navy rounded-2xl p-6 text-white">
                  <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                    Zeus Garage Doors
                  </p>
                  <h3 className="font-bold text-lg font-playfair mb-1">
                    Serving Mountlake Terrace &amp; South Snohomish
                  </h3>
                  <p className="text-white/60 text-sm mb-4">
                    Same-day service · Sun–Fri
                  </p>
                  <a
                    href="tel:+14254486443"
                    className="block w-full text-center bg-gold hover:bg-gold-dark text-navy font-bold py-3 rounded-xl transition-colors mb-3"
                  >
                    📞 425-448-6443
                  </a>
                  <a
                    href="sms:+14254486443"
                    className="block w-full text-center bg-gold text-navy hover:bg-gold-dark font-bold py-3 rounded-xl transition-colors"
                  >
                    💬 Text Us
                  </a>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-navy font-bold text-base mb-4">
                    Why Mountlake Terrace Homeowners Choose Zeus
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Low-headroom & single-car garage hardware",
                      "One-piece to sectional door conversions",
                      "Safety cables & torsion spring conversions",
                      "Openers added to manual doors",
                      "Licensed Washington state contractor",
                      "Full liability insurance on every job",
                      "Parts stocked for same-day service",
                      "Satisfaction guaranteed — we make it right",
                      "5-year warranty on all parts & labor",
                      "No upselling, no manufactured urgency",
                      "🎁 10% off for first-time customers",
                      "🎖️ 12.5% off — veterans & seniors",
                    ].map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-charcoal">
                        <span className="text-forest mt-0.5" aria-hidden="true">✓</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gold/10 border border-gold/30 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={16} className="text-gold flex-shrink-0" />
                    <p className="text-navy font-bold text-sm">Business Hours</p>
                  </div>
                  <ul className="text-charcoal/70 text-sm space-y-1">
                    <li>Sunday – Thursday: 6:00 AM – 10:00 PM (PT)</li>
                    <li>Friday: 6:00 AM – 6:00 PM (PT)</li>
                    <li className="text-charcoal/50">Saturday: Closed</li>
                    <li className="text-red-500/70 text-xs font-medium pt-1">
                      * Night emergency dispatch available Sun–Thur after hours. Not available Fri night or Sat.
                    </li>
                  </ul>
                </div>

                {/* Special Offers */}
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-300/60 rounded-2xl p-5">
                  <p className="text-navy font-bold text-sm mb-3 flex items-center gap-2">
                    <span aria-hidden="true">🏷️</span> Special Offers
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      <span className="text-xl leading-none flex-shrink-0" aria-hidden="true">🎁</span>
                      <p className="text-charcoal text-sm leading-snug">
                        <strong className="text-navy text-base">10% Off</strong>{" "}
                        for first-time customers
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="text-xl leading-none flex-shrink-0" aria-hidden="true">🎖️</span>
                      <p className="text-charcoal text-sm leading-snug">
                        <strong className="text-navy text-base">12.5% Off</strong>{" "}
                        for veterans &amp; seniors
                      </p>
                    </div>
                    <p className="text-charcoal/60 text-xs leading-relaxed pt-2 border-t border-amber-200/60">
                      Zeus honors those who served. Mention discount at booking.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── SERVICES ────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="services-mlt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2
                id="services-mlt"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
              >
                Garage Door Services in Mountlake Terrace, WA
              </h2>
              <p className="text-charcoal/60 mt-4 text-lg max-w-xl mx-auto">
                Springs, openers, conversions, cables, seals, and low-headroom door installations — all available same-day across Mountlake Terrace.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.href + service.name} delay={i * 0.06}>
                  <Link
                    to={service.href}
                    className="group block bg-offwhite rounded-2xl p-7 border border-transparent hover:border-forest hover:shadow-lg transition-all h-full"
                    aria-label={`${service.name} in Mountlake Terrace, WA`}
                  >
                    <service.icon
                      size={22}
                      className="text-forest mb-3"
                      aria-hidden="true"
                    />
                    <h3 className="text-navy font-bold text-lg font-playfair mb-2 group-hover:text-forest transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-charcoal/70 text-sm leading-relaxed mb-4">
                      {service.desc}
                    </p>
                    <span className="text-forest text-sm font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Learn More →
                    </span>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── LOW-HEADROOM POSITIONING ────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="lowheadroom-mlt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Built for 1950s Garages
                </p>
                <h2
                  id="lowheadroom-mlt"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-5"
                >
                  Low Headroom, Single-Car Doors, and Carport Conversions
                </h2>
                <div className="space-y-4 text-charcoal leading-relaxed">
                  <p>
                    A garage from the 1950s was built around a smaller car and a door you lifted by hand. Fitting modern hardware into that space takes measuring, not guessing.
                  </p>
                  <p>
                    Headroom is the first thing we check: the distance from the top of the door opening to the ceiling or the lowest obstruction. A standard door track needs about a foot. With less than that, we use low-headroom track that tucks the door's top section under a second rail, and we choose a spring and opener setup that fits what's left. Side room and depth matter too, especially in garages that started life as carports and were enclosed later.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Low-headroom track for openings with limited ceiling clearance",
                      "Compact opener options where a standard ceiling rail won't fit",
                      "One-piece (tilt-up) to sectional door conversions",
                      "Safety cables and torsion conversions for old extension springs",
                      "Openers added to doors that have always been manual",
                      "Free on-site measurement and a flat-rate price before work starts",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle
                          size={18}
                          className="text-forest flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="bg-navy rounded-2xl p-8 text-white">
                  <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                    Mountlake Terrace Coverage
                  </p>
                  <h3 className="font-playfair font-bold text-2xl mb-5">
                    Kirkland → Mountlake Terrace<br />
                    <span className="text-gold">via I-405 N &amp; I-5 S</span>
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    Lake Ballinger, Town Center, Melody Hill, Cedar Terrace, the Terrace Creek area, and the east side toward Brier are all inside our same-day service zone. We know both routes in and give you a realistic arrival window when you call.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Service", value: "Same-Day" },
                      { label: "Parts & Labor Warranty", value: "5-Year" },
                      { label: "Pricing, Confirmed On-Site", value: "Flat-Rate" },
                      { label: "Days Available", value: "Sun–Fri" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-white/10 rounded-xl p-4 text-center"
                      >
                        <p className="text-gold font-bold text-xl font-playfair">
                          {stat.value}
                        </p>
                        <p className="text-white/60 text-xs mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ── PRO TIPS ────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="pro-tips-mlt">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Expert Advice</p>
              <h2 id="pro-tips-mlt" className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-10">
                Pro Tips for Mountlake Terrace Homeowners
              </h2>
              <div className="space-y-6">
                <div className="bg-gold/8 border-l-4 border-gold rounded-r-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Ruler size={18} className="text-gold flex-shrink-0" />
                    <h3 className="text-navy font-bold text-lg font-playfair">
                      How to Measure Your Garage's Headroom Before You Shop for a Door
                    </h3>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    Close the door and measure straight up from the top of the door opening to the ceiling, or to the lowest thing hanging below it — a beam, a pipe, a light fixture, a storage rack. That number is your headroom. About 12 inches or more fits standard track. Less than that calls for low-headroom hardware, and it's worth knowing before you pick out a door. Then measure the side room: the wall space on each side of the opening, where the vertical tracks mount. Write both numbers down and have them ready when you call.
                  </p>
                  <a href="tel:+14254486443" className="inline-flex items-center gap-2 mt-4 text-forest font-semibold text-sm hover:underline">
                    📞 Call 425-448-6443 for a free on-site measurement in Mountlake Terrace →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Look for Safety Cables on Extension Springs</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      If your springs stretch along the tracks on each side of the door, look for a steel cable running through the center of each one. No cable means a broken spring can fly loose. Adding them is a quick job, and it's the first thing we check in an older garage.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Don't Skip the Sensors</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Openers made before 1993 usually have no photo-eye sensors, and older ones may not reverse when they hit something. If yours has neither small sensors near the floor on each side of the door nor a sensing strip along its bottom edge, replacing it is a safety upgrade, not a luxury.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Keep Water Out at the Slab</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      With the door closed and the lights off, look along the bottom of the door from inside. Daylight at the corners means the seal isn't meeting the floor. A larger bottom seal or a threshold strip closes the gap on a settled slab.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Quiet Matters in a Tuck-Under Garage</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      In a townhome with a room right above the garage, a belt-drive opener and nylon rollers are far quieter than a chain drive on steel rollers. Your household will notice, and so will the neighbor on the other side of the wall.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── NEIGHBORHOODS ───────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="neighborhoods-mlt">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="neighborhoods-mlt"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Garage Door Repair in Every Mountlake Terrace Neighborhood
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl">
                From Lake Ballinger to the Brier border, no garage is too small or too old for us to work on.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {NEIGHBORHOODS.map((hood, i) => (
                <FadeIn key={hood.name} delay={i * 0.05}>
                  <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow h-full">
                    <h3 className="text-navy font-bold text-base mb-2">
                      Garage Door Repair — {hood.name}
                    </h3>
                    <p className="text-charcoal/70 text-sm leading-relaxed">
                      {hood.blurb}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT / TRUST ───────────────────────────────────────────────── */}
        <section className="py-12 bg-navy" aria-label="About Zeus serving Mountlake Terrace">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Who We Are
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold text-white font-playfair mb-4">
                  Kirkland-Based. Mountlake Terrace-Ready.
                </h2>
                <p className="text-white/70 leading-relaxed text-base mb-4">
                  We're a small, locally owned garage door company based in Kirkland. No franchise stands behind us and no dispatch center in another state takes your call. Ring 425-448-6443 and you reach the people who book the job and send the technician.
                </p>
                <p className="text-white/70 leading-relaxed text-base">
                  Older garages reward a company that takes the time to measure and explain. That's how we work in Mountlake Terrace: we show you what we found, agree on the price, do the job the same day, and stand behind it for five years.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <FAQAccordion
          items={MOUNTLAKE_TERRACE_FAQS}
          title="Garage Door Repair in Mountlake Terrace — Frequently Asked Questions"
          subtitle="Straight answers for Mountlake Terrace homeowners about low headroom, old springs, door conversions, and pricing."
          injectSchema={false}
        />

        {/* ── BOTTOM QUOTE FORM ───────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-20 bg-offwhite"
          aria-labelledby="bottom-quote-mlt"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Ready to Get Started?
                </p>
                <h2
                  id="bottom-quote-mlt"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
                >
                  Request Your Free Mountlake Terrace Estimate
                </h2>
                <p className="text-charcoal/70 text-lg mb-6">
                  Fill out the form and our team will call you back promptly during business hours (Sun–Fri). For urgent service, call directly at{" "}
                  <a href="tel:+14254486443" className="text-forest font-semibold hover:underline">
                    425-448-6443
                  </a>.
                </p>
                <ul className="space-y-3">
                  {[
                    "Low-headroom and single-car garage hardware on the truck",
                    "Licensed & insured WA contractor",
                    "Flat-rate pricing — confirmed on-site",
                    "Same-day availability, Sunday–Friday",
                    "5-year warranty on parts & labor",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-charcoal text-sm">
                      <CheckCircle size={16} className="text-forest flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
                  <QuoteForm />
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ── FINAL CTA ───────────────────────────────────────────────────── */}
        <section
          className="bg-gold py-16 lg:py-20"
          aria-labelledby="cta-mlt"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h2
                id="cta-mlt"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Need Garage Door Repair in Mountlake Terrace?
              </h2>
              <p className="text-navy text-lg mb-8">
                Zeus Garage Doors covers all of Mountlake Terrace from Kirkland. Whether it's a 1950s rambler or a new townhome, we measure first, quote on-site, and back the work with a 5-year warranty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+14254486443"
                  className="bg-navy text-white hover:bg-navy/90 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
                >
                  📞 425-448-6443
                </a>
                <Link
                  to="/contact#estimate"
                  className="border-2 border-navy text-navy hover:bg-navy/10 font-bold px-8 py-4 rounded-xl text-lg transition-colors"
                >
                  Request Estimate
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>
  );
}
