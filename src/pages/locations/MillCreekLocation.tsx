/**
 * pages/locations/MillCreekLocation.tsx — Zeus Garage Doors
 * Target: "Garage Door Repair Mill Creek WA" — 1,400+ words
 * Schema: LocalBusiness + Service + FAQPage + BreadcrumbList via SEOHead
 * Strategy: Planned community · HOA-friendly replacements · Original 1980s doors · Evergreen shade & debris · SR 527 route
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Shield, Wrench, MapPin, AlertTriangle, CheckCircle, Zap, Home, Trees } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";
import QuoteForm from "@/components/QuoteForm";

// ─── Content ──────────────────────────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors provides same-day garage door repair in Mill Creek, WA — spring replacement, opener repair and quiet-drive upgrades, cable service, off-track repair, and door replacement that fits community association guidelines. We reach Mill Creek from Kirkland on I-405 and SR 527. Licensed and insured, flat-rate pricing confirmed on-site. Call 425-448-6443.";

const MILL_CREEK_FAQS = [
  {
    question: "How do you get to Mill Creek from Kirkland, and how long does it take?",
    answer:
      "We take I-405 north to the SR 527 exit at Canyon Park, then follow the Bothell-Everett Highway straight into Mill Creek. Outside of peak traffic the drive typically takes 20 to 30 minutes. If I-405 is backed up, I-5 to 164th Street is our alternate. When you call, we give you a realistic arrival window based on current traffic, and same-day service is our standard for Mill Creek calls.",
  },
  {
    question: "Do I need HOA approval to replace my garage door in Mill Creek?",
    answer:
      "Repairs never need approval — replacing springs, cables, openers, rollers, or sensors doesn't change your home's exterior. A full door replacement is different. Homes in the original Mill Creek planned community belong to the Mill Creek Community Association, whose architectural guidelines generally call for approval before a door's style or color changes, and many newer neighborhoods have their own associations with similar rules. We help you choose a replacement that fits the neighborhood's look and give you the manufacturer specifications and color details for your application. Confirm the current requirements with your association before anything is ordered.",
  },
  {
    question: "My 1980s Mill Creek home still has its original wood garage door — should I repair or replace it?",
    answer:
      "It depends on the panels. Wood and hardboard doors from that era are heavy, and decades of Northwest rain make them heavier as the bottom section absorbs water, swells, and starts to delaminate. If the panels are still solid, new springs, rollers, and a tune-up can keep the door working. If the bottom section is soft or splitting, replacement is the better investment: an insulated steel door with a wood-look finish weighs far less, needs almost no upkeep, and puts less strain on the springs and opener. We assess the door in person and tell you which situation you're in.",
  },
  {
    question: "The bonus room over my garage shakes when the door opens — can you fix that?",
    answer:
      "Yes. Many Mill Creek homes have a bonus room or bedroom above a two- or three-car garage, and a chain-drive opener bolted to the ceiling joists sends its vibration straight up. A belt-drive opener is much quieter, and a wall-mount jackshaft opener takes the motor off the ceiling entirely. Swapping worn steel rollers for nylon ones and tightening the hinges and track brackets removes most of the remaining rattle. All of it can be done in a single visit.",
  },
  {
    question: "Do Mill Creek's tall evergreens affect my garage door?",
    answer:
      "More than most people expect. Fir needles and cones collect in the door tracks and around the photo-eye sensors near the floor, and a blocked or bumped sensor makes the door reverse or refuse to close. Heavy shade also means the garage front never fully dries, so springs, cables, and hinges rust sooner and moss builds up along the bottom seal. Sweep the tracks and wipe the sensor lenses a few times a year, and have the hardware inspected and lubricated annually.",
  },
  {
    question: "How much does garage door repair cost in Mill Creek, WA?",
    answer:
      "It depends on what failed and what your door needs — the spring size, the door's weight, and the condition of the cables, rollers, and opener all change the job. Zeus provides flat-rate pricing confirmed after an in-person assessment, and you get the exact price before any work begins. We don't quote over the phone, because a description can't tell us what a five-minute inspection can.",
  },
  {
    question: "Do you offer emergency garage door service after hours in Mill Creek?",
    answer:
      "Yes. While our standard business hours are Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT) (Saturday closed), Zeus Garage Doors provides specialized emergency dispatch outside of regular business hours for urgent repairs in Mill Creek. If a spring snaps overnight, your door is stuck open, or you have a security concern that cannot wait — call 425-448-6443 and our team will arrange emergency service. After-hours emergency dispatch is available Sunday through Thursday nights only — not Friday nights or Saturday.",
  },
];

const SERVICES = [
  {
    name: "Broken Spring Replacement",
    href: "/services/spring-replacement",
    icon: Wrench,
    desc: "High-cycle, oil-tempered torsion springs sized to your door's actual weight, including the heavier springs that wood and oversized doors need. Both springs replaced together.",
  },
  {
    name: "Opener Repair & Quiet Upgrades",
    href: "/services/opener-repair",
    icon: Zap,
    desc: "We repair and replace LiftMaster, Chamberlain, and Genie openers. Belt-drive and wall-mount jackshaft models suit homes with a bonus room over the garage, and both come with myQ smart control.",
  },
  {
    name: "New Door Installation",
    href: "/services/new-installation",
    icon: Home,
    desc: "Insulated steel, carriage-house, and wood-look doors that suit community association guidelines. We provide the spec sheets and color details for your application.",
  },
  {
    name: "Panel Replacement",
    href: "/services/panel-replacement",
    icon: CheckCircle,
    desc: "One damaged section replaced with a matching panel when the manufacturer still makes it. Often the simplest way to fix a door without changing how it looks.",
  },
  {
    name: "Cable Replacement",
    href: "/services/cable-replacement",
    icon: Shield,
    desc: "New corrosion-resistant lift cables on both sides of the door. Shaded, damp garage fronts wear cables faster than open, sunny ones.",
  },
  {
    name: "Tune-Up & Maintenance",
    href: "/services/garage-door-tune-up",
    icon: Trees,
    desc: "Full inspection, lubrication, hardware tightening, track cleaning, and sensor alignment. The yearly visit that keeps needles, moss, and moisture from turning into repairs.",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Mill Creek Country Club",
    blurb: "The original planned community around the golf course. Many homes still have doors and openers from the 1980s and 90s, and replacements go through association review.",
  },
  {
    name: "Town Center",
    blurb: "Townhomes and condos near Main Street and the North Creek Trail, often with tuck-under garages. Quiet belt-drive and wall-mount openers suit shared walls.",
  },
  {
    name: "East Gateway & Mill Creek East",
    blurb: "Newer homes and townhomes along 132nd Street SE with insulated doors and smart openers. Sensor, remote, and myQ issues handled same-day.",
  },
  {
    name: "Murphy's Corner",
    blurb: "North Mill Creek near 132nd Street SE. A mix of established homes and newer infill, with full spring, cable, and opener service.",
  },
  {
    name: "Silver Firs & Seattle Hill Road",
    blurb: "Larger homes east of the city with two- and three-car garages. We carry the heavier springs these doors need.",
  },
  {
    name: "North Creek",
    blurb: "Growing neighborhoods between Mill Creek and Bothell. Builder-grade springs and rollers on newer doors are worth upgrading before they fail.",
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
  { name: "Mill Creek, WA", url: "/locations/mill-creek-wa" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MillCreekLocation() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair Mill Creek WA | Zeus Garage Doors"
        description="Same-day garage door repair in Mill Creek, WA. Springs, quiet openers, cables & HOA-friendly door replacement. Licensed & insured. Call 425-448-6443."
        canonical="/locations/mill-creek-wa"
        pageType="location"
        cityName="Mill Creek"
        serviceName="Garage Door Repair Mill Creek WA"
        serviceDescription={DIRECT_ANSWER}
        faqs={MILL_CREEK_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          className="relative bg-navy pt-32 pb-20 lg:pt-40 lg:pb-28"
          aria-label="Garage door repair in Mill Creek hero"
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
                  Mill Creek Country Club · Town Center · Silver Firs · North Creek
                </p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-playfair leading-tight mb-5">
                  Garage Door Repair in Mill Creek, WA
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
                      Kirkland-Based · Direct Route via I-405 &amp; SR 527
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
                    aria-label="Call Zeus Garage Doors in Mill Creek"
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
                  Get Your Mill Creek Quote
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
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="intro-millcreek">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">

              <FadeIn className="lg:col-span-2 space-y-5">
                <h2
                  id="intro-millcreek"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
                >
                  Same-Day Garage Door Repair, Straight Up SR 527 From Kirkland
                </h2>

                <p className="text-charcoal leading-relaxed text-lg">
                  Mill Creek was designed as a planned community, and it shows: winding streets, greenbelts, tall firs, and homes built to a consistent standard around the golf course starting in the late 1970s. Many of those homes still have the garage doors, springs, and openers they were built with. Zeus Garage Doors serves all of Mill Creek from Kirkland — a direct run up I-405 and the Bothell-Everett Highway — with same-day repair and a truck stocked to finish the job in one visit.
                </p>

                <p className="text-charcoal leading-relaxed">
                  When a spring breaks in the <strong>Mill Creek Country Club</strong> neighborhood on a school morning, or a door near <strong>Town Center</strong> stops halfway and won't close, it gets handled that day. Same-day is how we normally work, not an add-on. You get a firm price on-site before anything is touched, and we don't quote by phone.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Our Mill Creek work covers <a href="/services/spring-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">spring replacement</a>, <a href="/services/opener-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">opener repair and quiet upgrades</a>, <a href="/services/cable-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">cable replacement</a>, <a href="/services/off-track-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">off-track door repair</a>, <a href="/services/panel-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">panel replacement</a>, <a href="/services/garage-door-tune-up" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">annual tune-ups</a>, and <a href="/services/new-installation" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">new door installation</a>. We serve Mill Creek alongside nearby <a href="/locations/bothell-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Bothell</a> and <a href="/locations/lynnwood-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Lynnwood</a>, so the same crew covers the whole SR 527 corridor.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Two things make Mill Creek different from most cities we serve. First, a large share of homes sit inside community associations with architectural guidelines, so replacing a door means choosing one the neighborhood will approve. Second, the mature evergreen canopy keeps garage fronts shaded and damp for much of the year. We plan for both.
                </p>

                {/* Local Environment Box */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4">
                  <h3 className="text-navy font-bold text-xl font-playfair mb-3">
                    Shade, Fir Needles, and Snohomish County Rain
                  </h3>
                  <div className="space-y-3 text-charcoal/80 leading-relaxed">
                    <p>
                      Mill Creek's greenbelts and mature <strong>Douglas firs</strong> are a big part of why people live here. They are also hard on garage doors. A north-facing or heavily shaded garage front stays damp long after the rain stops, and that lingering moisture rusts torsion springs, lift cables, and hinges faster than their ratings assume.
                    </p>
                    <p>
                      Needles, cones, and seed debris cause a different kind of trouble. They pack into the vertical tracks, where rollers grind over them, and they pile up around the <strong>photo-eye sensors</strong> near the floor. A door that starts down and then reverses for no clear reason very often has a blocked or misaligned sensor.
                    </p>
                    <p>
                      On Mill Creek calls we install <strong>high-cycle, oil-tempered torsion springs</strong> and <strong>corrosion-resistant lift cables</strong>, clean the tracks, and realign the sensors before we leave.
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
                    Serving Mill Creek &amp; the SR 527 Corridor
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
                    Why Mill Creek Homeowners Choose Zeus
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Direct I-405 / SR 527 route from Kirkland",
                      "Spec sheets for association door approval",
                      "Matching panel replacement when available",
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="services-millcreek">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2
                id="services-millcreek"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
              >
                Garage Door Services in Mill Creek, WA
              </h2>
              <p className="text-charcoal/60 mt-4 text-lg max-w-xl mx-auto">
                Springs, quiet openers, panels, cables, tune-ups, and association-ready door replacements — all available same-day across Mill Creek.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.href + service.name} delay={i * 0.06}>
                  <Link
                    to={service.href}
                    className="group block bg-offwhite rounded-2xl p-7 border border-transparent hover:border-forest hover:shadow-lg transition-all h-full"
                    aria-label={`${service.name} in Mill Creek, WA`}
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

        {/* ── PLANNED-COMMUNITY POSITIONING ───────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="hoa-millcreek">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Built for a Planned Community
                </p>
                <h2
                  id="hoa-millcreek"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-5"
                >
                  Repairs That Need No Approval — Replacements That Earn It
                </h2>
                <div className="space-y-4 text-charcoal leading-relaxed">
                  <p>
                    Most garage door problems are repairs, and repairs are simple from an association's point of view: nothing about the outside of your home changes. Springs, cables, rollers, openers, sensors, and weather seals can all be fixed the same day without paperwork.
                  </p>
                  <p>
                    Replacing the door itself is where planning matters. Associations in Mill Creek generally want a new door to match the home's style and an approved color, and they want to see what you're installing before it goes up. We make that part easy: we measure, help you pick a door that suits the neighborhood, and give you the spec sheet and color information for your application. When only one section is damaged, a matching panel is often the fastest route, because the door's appearance doesn't change.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Same-day repairs with no exterior change and no approval needed",
                      "Matching panel replacement when the manufacturer still makes the section",
                      "Insulated steel and wood-look doors in neighborhood-appropriate styles",
                      "Spec sheets and color details supplied for your association application",
                      "Belt-drive and wall-mount openers for rooms above the garage",
                      "On-site flat-rate pricing, agreed before we begin",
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
                    Mill Creek Coverage
                  </p>
                  <h3 className="font-playfair font-bold text-2xl mb-5">
                    Kirkland → Mill Creek<br />
                    <span className="text-gold">via I-405 N &amp; SR 527</span>
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    Mill Creek Country Club, Town Center, East Gateway, Murphy's Corner, Silver Firs, and North Creek are all inside our same-day Mill Creek service zone. It's a direct route, and we give you a realistic arrival window when you call.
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="pro-tips-millcreek">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Expert Advice</p>
              <h2 id="pro-tips-millcreek" className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-10">
                Pro Tips for Mill Creek Homeowners
              </h2>
              <div className="space-y-6">
                <div className="bg-gold/8 border-l-4 border-gold rounded-r-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={18} className="text-gold flex-shrink-0" />
                    <h3 className="text-navy font-bold text-lg font-playfair">
                      Why Your Garage Door Reverses Before It Closes
                    </h3>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    If the door starts down, stops, and goes back up — often with the opener light flashing — the photo-eye sensors are almost always the cause. Under Mill Creek's evergreens, needles and debris collect in front of the lenses, and a sensor that gets bumped by a broom or a bike ends up pointing off target. Clear anything in the door's path, wipe both lenses with a dry cloth, and check that each sensor's indicator light is solid, not blinking. If one is blinking, loosen its bracket and aim it at the other until the light holds steady. Still reversing? Call us — the wiring or the opener's travel settings need a look.
                  </p>
                  <a href="tel:+14254486443" className="inline-flex items-center gap-2 mt-4 text-forest font-semibold text-sm hover:underline">
                    📞 Call 425-448-6443 for same-day sensor repair in Mill Creek →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Sweep the Tracks Each Fall</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      After the needles drop, sweep out the bottom of both vertical tracks and the floor along the door line. Rollers that grind over packed debris wear out early, and a door that can't sit flat on the slab won't seal.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Check a Wood Door's Bottom Edge</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Press a thumbnail into the bottom rail of a wood or hardboard door. If it's soft, swollen, or flaking, the section is taking on water and getting heavier, which overloads the springs. Catching it early can mean replacing one section, not the whole door.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Planning a Replacement? Read the Guidelines First</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Before you choose a style or color, look up your association's architectural guidelines and application process. We provide the spec sheets and color information, and we don't order a door until you have the approval you need.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Quiet the Door Before You Replace the Opener</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      If the door is loud, start with the simple fixes: nylon rollers, tightened hinges, and fresh lubricant. If the bonus room still shakes after that, a belt-drive or wall-mount opener takes care of the rest.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── NEIGHBORHOODS ───────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="neighborhoods-millcreek">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="neighborhoods-millcreek"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Garage Door Repair in Every Mill Creek Neighborhood
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl">
                From the country club to Silver Firs, we cover the whole city and the neighborhoods around it.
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
        <section className="py-12 bg-navy" aria-label="About Zeus serving Mill Creek">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Who We Are
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold text-white font-playfair mb-4">
                  Kirkland-Based. Mill Creek-Ready.
                </h2>
                <p className="text-white/70 leading-relaxed text-base mb-4">
                  Zeus Garage Doors is an independent, locally owned company in Kirkland. There is no franchise behind us and no national call center between you and the technician. Call 425-448-6443 and you're talking to the team that books the job and sends the truck.
                </p>
                <p className="text-white/70 leading-relaxed text-base">
                  Mill Creek sits at the north end of the SR 527 corridor we already serve through Bothell, so it's a natural part of our route. Every job here comes with an on-site price before we start and five years of coverage on parts and labor.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <FAQAccordion
          items={MILL_CREEK_FAQS}
          title="Garage Door Repair in Mill Creek — Frequently Asked Questions"
          subtitle="Straight answers for Mill Creek homeowners about HOA approval, original wood doors, quiet openers, and pricing."
          injectSchema={false}
        />

        {/* ── BOTTOM QUOTE FORM ───────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-20 bg-offwhite"
          aria-labelledby="bottom-quote-millcreek"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Ready to Get Started?
                </p>
                <h2
                  id="bottom-quote-millcreek"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
                >
                  Request Your Free Mill Creek Estimate
                </h2>
                <p className="text-charcoal/70 text-lg mb-6">
                  Fill out the form and our team will call you back promptly during business hours (Sun–Fri). For urgent service, call directly at{" "}
                  <a href="tel:+14254486443" className="text-forest font-semibold hover:underline">
                    425-448-6443
                  </a>.
                </p>
                <ul className="space-y-3">
                  {[
                    "Serving the country club, Town Center & Silver Firs",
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
          aria-labelledby="cta-millcreek"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h2
                id="cta-millcreek"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Need Garage Door Repair in Mill Creek?
              </h2>
              <p className="text-navy text-lg mb-8">
                Zeus Garage Doors reaches Mill Creek straight up I-405 and SR 527 from Kirkland. Repairs the same day, door replacements chosen to fit your association's guidelines, and a 5-year warranty on parts and labor.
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
