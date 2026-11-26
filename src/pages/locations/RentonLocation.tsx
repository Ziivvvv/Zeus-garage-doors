/**
 * pages/locations/RentonLocation.tsx — Zeus Garage Doors
 * Target: "Garage Door Repair Renton WA" — 1,400+ words
 * Schema: LocalBusiness + Service + FAQPage + BreadcrumbList via SEOHead
 * Strategy: Every era of housing stock · Tilt-up & extension-spring safety upgrades · Honest I-405 arrival windows
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Shield, Wrench, MapPin, AlertTriangle, CheckCircle, Zap, Home, VolumeX } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";
import QuoteForm from "@/components/QuoteForm";

// ─── Content ──────────────────────────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors provides same-day garage door repair in Renton, WA — broken spring replacement, opener repair, cable and off-track service, and new door installation for the Renton Highlands, Kennydale, Fairwood, Benson Hill, and all Renton neighborhoods. Licensed and insured, with flat-rate pricing confirmed on-site. Call 425-448-6443.";

const RENTON_FAQS = [
  {
    question: "Which Renton neighborhoods do you serve?",
    answer:
      "All of them. We serve the Renton Highlands, Kennydale, North Renton and downtown, Talbot Hill, Benson Hill, Cascade, Earlington, and Maplewood along the Cedar River, along with Fairwood and the East Renton Highlands just outside the city limits. Every address gets the same same-day standard and the same fully stocked truck, whether it's a post-war house near Sunset Boulevard or new construction on the plateau.",
  },
  {
    question: "My older Renton home has a one-piece tilt-up garage door — can you repair or replace it?",
    answer:
      "Yes. Many of Renton's older homes, particularly post-war houses in the Highlands and North Renton, still have one-piece doors that swing out and up as a single slab. We repair them when sound replacement parts are available, but the side-mounted springs on these doors hold a lot of stored energy and the hardware is getting hard to find. In most cases the better long-term answer is converting to a modern sectional door with torsion springs and an opener with safety sensors. We remove the old door and hardware, install new tracks and springs, and set up the opener as one job.",
  },
  {
    question: "How does I-405 traffic affect your arrival time in Renton?",
    answer:
      "We're based in Kirkland and reach Renton on I-405 south through Bellevue. That stretch is one of the most congested corridors in the state at rush hour, so we don't pretend otherwise. Outside peak hours the drive typically takes 25 to 35 minutes; during the afternoon commute it takes longer. When you call, we quote an arrival window based on real traffic, and for non-emergency repairs we schedule Renton visits around the worst of the backup so the technician isn't sitting in it.",
  },
  {
    question: "Does living near Lake Washington or the Cedar River affect my garage door?",
    answer:
      "It can. Kennydale homes near the lake and Maplewood homes in the Cedar River valley sit in damp, low-lying air, and fog settles into the valley on fall and winter mornings. That moisture rusts torsion springs, frays lift cables where they wrap the drum, and corrodes the bottom brackets that anchor the cables. For those addresses we use corrosion-resistant cables and high-cycle, oil-tempered springs, and we recommend lubricating the springs, rollers, and hinges twice a year.",
  },
  {
    question: "My garage is under a bedroom — can you make the door quieter?",
    answer:
      "Usually, yes. Split-level homes and townhomes with a bedroom over the garage are common across Renton, and an old chain-drive opener on worn steel rollers sends every vibration into the room above. Three changes make the biggest difference: nylon rollers with sealed bearings, a belt-drive or wall-mount jackshaft opener, and tightening and lubricating the hinges and track hardware. We can do all three in one visit.",
  },
  {
    question: "How much does garage door spring replacement cost in Renton, WA?",
    answer:
      "Spring replacement cost depends on the spring type (torsion or extension), the door's weight, and the number of springs replaced. Zeus provides flat-rate pricing confirmed after an in-person assessment. We don't give phone quotes because we can't measure your spring's wire size and length, or weigh the door, without seeing it. You get the exact price before any work begins, and we replace both springs together so the door stays balanced.",
  },
  {
    question: "Do you offer emergency garage door service after hours in Renton?",
    answer:
      "Yes. While our standard business hours are Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT) (Saturday closed), Zeus Garage Doors provides specialized emergency dispatch outside of regular business hours for urgent repairs in Renton. If a spring snaps overnight, your door is stuck open, or you have a security concern that cannot wait — call 425-448-6443 and our team will arrange emergency service. After-hours emergency dispatch is available Sunday through Thursday nights only — not Friday nights or Saturday.",
  },
];

const SERVICES = [
  {
    name: "Broken Spring Replacement",
    href: "/services/spring-replacement",
    icon: Wrench,
    desc: "Torsion and extension spring replacement for every era of Renton home. Extension-to-torsion conversions for older garages, with both springs replaced together.",
  },
  {
    name: "Opener Repair & Installation",
    href: "/services/opener-repair",
    icon: Zap,
    desc: "Repair or replacement for LiftMaster, Chamberlain, Genie, and older Craftsman units. Openers built before 1993 usually have no photo-eye safety sensors — we replace them with current, sensor-equipped models.",
  },
  {
    name: "Off-Track Door Repair",
    href: "/services/off-track-repair",
    icon: AlertTriangle,
    desc: "A door hanging crooked or stuck halfway has left its track. We re-seat the rollers, straighten or replace the damaged track, and fix whatever caused it — usually a cable.",
  },
  {
    name: "Cable Replacement",
    href: "/services/cable-replacement",
    icon: Shield,
    desc: "Both lift cables replaced together, using corrosion-resistant cable. It matters most near Lake Washington and in the Cedar River valley, where damp air frays cables early.",
  },
  {
    name: "Noise Reduction",
    href: "/services/noise-reduction",
    icon: VolumeX,
    desc: "Nylon rollers, belt-drive and wall-mount openers, and hardware tightening for split-levels and townhomes with a bedroom over the garage.",
  },
  {
    name: "New Door Installation",
    href: "/services/new-installation",
    icon: Home,
    desc: "One-piece tilt-up to sectional conversions and full replacements. Insulated steel, carriage-house, and contemporary styles, installed with new tracks and springs.",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Renton Highlands",
    blurb: "Post-war homes along the Sunset Boulevard corridor, many with single-car garages and older spring systems. Conversions and safety upgrades are the typical need.",
  },
  {
    name: "Kennydale",
    blurb: "Lake Washington moisture near Gene Coulon Park and May Creek is hard on springs and cables. Corrosion-resistant hardware is the right spec here.",
  },
  {
    name: "Fairwood",
    blurb: "Established homes around the Fairwood golf course, built from the late 1960s on. Spring replacement, quiet opener upgrades, and new doors.",
  },
  {
    name: "Benson Hill",
    blurb: "Split-levels and two-story homes along the Benson Road corridor, many with a bedroom over the garage. Belt-drive openers and nylon rollers cut the noise.",
  },
  {
    name: "Maplewood & Cedar River",
    blurb: "Valley-floor homes along the Maple Valley Highway see fog and damp air. Twice-yearly lubrication and seal checks keep hardware from rusting.",
  },
  {
    name: "North Renton & Downtown",
    blurb: "Some of Renton's oldest houses, close to downtown and The Landing. Older garages often have little headroom, so we carry low-headroom track and compact openers.",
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
  { name: "Renton, WA", url: "/locations/renton-wa" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RentonLocation() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair Renton WA | Zeus Garage Doors"
        description="Same-day garage door repair in Renton, WA. Renton Highlands, Kennydale, Fairwood & Benson Hill. Springs, openers, cables & new doors. Call 425-448-6443."
        canonical="/locations/renton-wa"
        pageType="location"
        cityName="Renton"
        serviceName="Garage Door Repair Renton WA"
        serviceDescription={DIRECT_ANSWER}
        faqs={RENTON_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          className="relative bg-navy pt-32 pb-20 lg:pt-40 lg:pb-28"
          aria-label="Garage door repair in Renton hero"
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
                  Renton Highlands · Kennydale · Fairwood · Benson Hill
                </p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-playfair leading-tight mb-5">
                  Garage Door Repair in Renton, WA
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
                      Kirkland-Based · Same-Day Service via I-405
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
                    aria-label="Call Zeus Garage Doors in Renton"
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
                  Get Your Renton Quote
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
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="intro-renton">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">

              <FadeIn className="lg:col-span-2 space-y-5">
                <h2
                  id="intro-renton"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
                >
                  Garage Door Repair for Every Era of Renton Home
                </h2>

                <p className="text-charcoal leading-relaxed text-lg">
                  Renton has grown in layers. Some houses near downtown and in North Renton date to the early 1900s. The Highlands filled in during and after World War II as Boeing expanded. Fairwood grew up around its golf course from the late 1960s on, and new subdivisions are still going in on the East Renton plateau. Each era built garages differently, and each fails differently. Zeus Garage Doors serves all of Renton from our Kirkland base with same-day repair and a truck stocked for old and new systems alike.
                </p>

                <p className="text-charcoal leading-relaxed">
                  A spring that breaks in <strong>Kennydale</strong> at 6:30 AM traps the car you need to get onto I-405. A door that jumps its track in <strong>Fairwood</strong> on a Thursday evening leaves the garage open overnight. We treat both as same-day problems. Pricing is confirmed on-site before work starts — never over the phone — and most repairs are finished in a single visit.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Our Renton work covers <a href="/services/spring-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">broken spring replacement</a>, <a href="/services/opener-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">opener repair and installation</a>, <a href="/services/cable-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">lift cable replacement</a>, <a href="/services/off-track-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">off-track door repair</a>, <a href="/services/noise-reduction" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">noise reduction</a>, panel replacement, sensor alignment, and <a href="/services/new-installation" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">new garage door installation</a>. The same crew also covers nearby <a href="/locations/bellevue-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Bellevue</a>, <a href="/locations/mercer-island-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Mercer Island</a>, and <a href="/locations/issaquah-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Issaquah</a>.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Older Renton garages tend to share a few traits: a single-car opening, limited headroom, extension springs stretched along the tracks, and sometimes a one-piece door that swings outward. Newer homes have insulated sectional doors, torsion springs, and smart openers. We carry low-headroom track, both spring types, and LiftMaster openers on the truck, so most repairs on either kind of garage are finished the same day.
                </p>

                {/* Local Environment Box */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4">
                  <h3 className="text-navy font-bold text-xl font-playfair mb-3">
                    Lake Air, River Valley Fog, and Your Garage Door
                  </h3>
                  <div className="space-y-3 text-charcoal/80 leading-relaxed">
                    <p>
                      Renton wraps around the south end of <strong>Lake Washington</strong>, and the <strong>Cedar River</strong> runs through the middle of the city on its way to the lake. Homes in Kennydale, North Renton, and Maplewood live with damp air most of the year, and fog settles into the river valley on fall and winter mornings.
                    </p>
                    <p>
                      That moisture works on garage door hardware slowly. Torsion springs rust between the coils, where you can't see it until one snaps. Lift cables fray at the drum and at the bottom bracket. Steel rollers seize. On the hills — the Highlands, Benson Hill, Talbot Hill — there is less standing damp, but many homes are older, and original hardware is often decades past its rated life.
                    </p>
                    <p>
                      For Renton calls we install <strong>high-cycle, oil-tempered torsion springs</strong> and <strong>corrosion-resistant lift cables</strong>, and we inspect the bottom brackets and rollers on every visit, because those are the parts that fail quietly.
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
                    Serving Renton &amp; South Lake Washington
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
                    Why Renton Homeowners Choose Zeus
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Serving the Highlands, Kennydale & Fairwood",
                      "One-piece to sectional door conversions",
                      "Extension spring → torsion conversions",
                      "Quiet belt-drive & wall-mount openers",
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="services-renton">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2
                id="services-renton"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
              >
                Garage Door Services in Renton, WA
              </h2>
              <p className="text-charcoal/60 mt-4 text-lg max-w-xl mx-auto">
                Springs, openers, cables, quiet-door upgrades, and full installations — all available same-day across Renton.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.href + service.name} delay={i * 0.06}>
                  <Link
                    to={service.href}
                    className="group block bg-offwhite rounded-2xl p-7 border border-transparent hover:border-forest hover:shadow-lg transition-all h-full"
                    aria-label={`${service.name} in Renton, WA`}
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

        {/* ── OLD + NEW HOUSING POSITIONING ───────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="eras-renton">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Old Garages, New Garages
                </p>
                <h2
                  id="eras-renton"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-5"
                >
                  From Tilt-Up Doors to Smart Openers — One Truck Handles Both
                </h2>
                <div className="space-y-4 text-charcoal leading-relaxed">
                  <p>
                    Garage doors in Renton's older neighborhoods were built to a different standard than the ones going into new homes today, and some of the differences are about safety, not convenience.
                  </p>
                  <p>
                    Extension springs installed without a safety cable can whip across the garage when they break. One-piece doors swing outward into the driveway and rely on side springs under heavy tension. Openers made before 1993 usually have no photo-eye sensors to stop the door when a child or pet crosses underneath. None of these is an emergency on its own, but each is worth correcting, and most can be fixed without replacing the whole door.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Safety cables added to existing extension springs",
                      "Extension-to-torsion spring conversions",
                      "One-piece (tilt-up) to sectional door conversions",
                      "Pre-1993 openers replaced with sensor-equipped LiftMaster units",
                      "Low-headroom track and wall-mount openers for tight garages",
                      "A firm, flat-rate price on-site before any work starts",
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
                    Renton Coverage
                  </p>
                  <h3 className="font-playfair font-bold text-2xl mb-5">
                    Kirkland → Renton<br />
                    <span className="text-gold">via I-405 S</span>
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    The Renton Highlands, Kennydale, North Renton, Talbot Hill, Benson Hill, Cascade, Maplewood, and Fairwood are all inside our same-day Renton service zone. We plan around I-405 traffic and give you a realistic arrival window.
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="pro-tips-renton">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Expert Advice</p>
              <h2 id="pro-tips-renton" className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-10">
                Pro Tips for Renton Homeowners
              </h2>
              <div className="space-y-6">
                <div className="bg-gold/8 border-l-4 border-gold rounded-r-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={18} className="text-gold flex-shrink-0" />
                    <h3 className="text-navy font-bold text-lg font-playfair">
                      How to Tell if Your Garage Door Opener Is Too Old to Be Safe
                    </h3>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    Look at the bottom of the door tracks, about six inches off the floor. If there are no small sensors facing each other across the opening, and no sensing strip along the door's bottom edge, your opener most likely predates the 1993 federal safety rule and can't detect a person, pet, or car in the doorway. Then test what it does have: lay a 2x4 flat on the floor under the door and close it. A working opener reverses the moment the door touches the board. If yours keeps pushing, stop using the automatic close and have the opener replaced.
                  </p>
                  <a href="tel:+14254486443" className="inline-flex items-center gap-2 mt-4 text-forest font-semibold text-sm hover:underline">
                    📞 Call 425-448-6443 for an opener safety check in Renton →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Add Safety Cables to Extension Springs</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      If your springs run along the horizontal tracks instead of sitting on a bar above the door, look for a steel cable threaded through the middle of each one. That cable keeps a broken spring from flying across the garage. If it's missing, adding one is a quick fix.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Lubricate Twice a Year Near the Water</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      In Kennydale, North Renton, and the Cedar River valley, put white lithium grease on the springs and hinges and silicone spray on the roller stems every spring and fall. Skip WD-40 — it strips the lubricant that's already there.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">One Side Lower Than the Other? Stop.</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      A door that hangs crooked or closes unevenly usually has a frayed or slipped cable. Don't run the opener and don't try to level it by hand. Leave the door where it is and call. When a cable lets go, that side of the door drops.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Schedule Around I-405 When You Can</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      If the repair isn't urgent, ask for a mid-morning or early-afternoon visit. We reach Renton fastest outside commute hours, which means a tighter arrival window for you.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── NEIGHBORHOODS ───────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="neighborhoods-renton">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="neighborhoods-renton"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Garage Door Repair in Every Renton Neighborhood
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl">
                From Kennydale to Fairwood, every Renton address gets a licensed technician and a truck stocked for both old and new door systems.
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
        <section className="py-12 bg-navy" aria-label="About Zeus serving Renton">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Who We Are
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold text-white font-playfair mb-4">
                  Kirkland-Based. Renton-Ready.
                </h2>
                <p className="text-white/70 leading-relaxed text-base mb-4">
                  Zeus Garage Doors is locally owned and run out of Kirkland. We aren't a franchise and we don't hand jobs to subcontractors: whoever answers 425-448-6443 is the same team that books your visit and knows where the truck is.
                </p>
                <p className="text-white/70 leading-relaxed text-base">
                  Renton is the southern end of our service area, and we're straight with customers about what that means: an honest arrival window, a truck stocked to finish the job in one trip, and the same 5-year warranty on parts and labor that every Zeus customer gets.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <FAQAccordion
          items={RENTON_FAQS}
          title="Garage Door Repair in Renton — Frequently Asked Questions"
          subtitle="Straight answers for Renton homeowners about older doors, I-405 arrival times, lake and river moisture, and pricing."
          injectSchema={false}
        />

        {/* ── BOTTOM QUOTE FORM ───────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-20 bg-offwhite"
          aria-labelledby="bottom-quote-renton"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Ready to Get Started?
                </p>
                <h2
                  id="bottom-quote-renton"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
                >
                  Request Your Free Renton Estimate
                </h2>
                <p className="text-charcoal/70 text-lg mb-6">
                  Fill out the form and our team will call you back promptly during business hours (Sun–Fri). For urgent service, call directly at{" "}
                  <a href="tel:+14254486443" className="text-forest font-semibold hover:underline">
                    425-448-6443
                  </a>.
                </p>
                <ul className="space-y-3">
                  {[
                    "Serving the Highlands, Kennydale, Fairwood & Benson Hill",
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
          aria-labelledby="cta-renton"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h2
                id="cta-renton"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Need Garage Door Repair in Renton?
              </h2>
              <p className="text-navy text-lg mb-8">
                Zeus Garage Doors covers every Renton neighborhood from Kirkland. A tilt-up door from the 1950s or a smart opener from last year — the visit is same-day, the price is flat-rate, and the work carries a 5-year warranty.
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
