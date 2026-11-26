/**
 * pages/locations/IssaquahLocation.tsx — Zeus Garage Doors
 * Target: "Garage Door Repair Issaquah WA" — 1,400+ words
 * Schema: LocalBusiness + Service + FAQPage + BreadcrumbList via SEOHead
 * Strategy: Hillside communities · Steep driveways · HOA architectural review · Foothills weather
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Shield, Wrench, MapPin, AlertTriangle, CheckCircle, Zap, Home } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";
import QuoteForm from "@/components/QuoteForm";

// ─── Content ──────────────────────────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors provides same-day garage door repair in Issaquah, WA — spring replacement, opener repair, cable service, off-track repair, and new door installation for Issaquah Highlands, Talus, Squak Mountain, Olde Town, and every Issaquah neighborhood. Kirkland-based, licensed and insured, with flat-rate pricing confirmed on-site. Call 425-448-6443.";

const ISSAQUAH_FAQS = [
  {
    question: "Do you serve Issaquah Highlands and Talus, or only the valley floor?",
    answer:
      "We cover all of Issaquah. That includes the hillside communities of Issaquah Highlands and Talus, the Squak Mountain and Montreux neighborhoods, Olde Town and the Front Street corridor, South Cove along Lake Sammamish, and Providence Point. Hillside addresses get the same same-day standard as the valley floor. Our trucks carry the springs, cables, rollers, and opener parts needed to finish most repairs in one visit, so a long climb up Highlands Drive or SR 900 doesn't turn into a second trip.",
  },
  {
    question: "My Issaquah Highlands HOA has rules about garage doors — can you work within them?",
    answer:
      "Yes. Issaquah Highlands and Talus both have community associations that review exterior changes; in the Highlands, changing a garage door's style or color needs committee approval. Repairs to springs, cables, openers, and rollers don't change your home's exterior, so they don't need approval. For a full door replacement, we help you pick a door that fits your community's look and give you the manufacturer specifications and color details to include with your architectural review application before anything is ordered. Requirements change, so confirm the current guidelines with your association first.",
  },
  {
    question: "Does Issaquah's weather wear out garage door springs faster?",
    answer:
      "It does. Issaquah sits at the foot of Tiger, Squak, and Cougar Mountains, and the foothills pull extra rain out of incoming Pacific storms — the city gets noticeably more rainfall than Seattle or Bellevue. That steady moisture rusts spring coils and lift cables sooner than their rated cycle life suggests. Homes at elevation in the Highlands, in Talus, and on Squak Mountain also see more frost, snow, and ice than the valley floor. On Issaquah service calls we install high-cycle, oil-tempered torsion springs and corrosion-resistant cables built for those conditions.",
  },
  {
    question: "Does a steep or sloped driveway cause garage door problems?",
    answer:
      "A sloped driveway doesn't damage the door itself, but it changes what the door has to handle. A driveway that slopes toward the garage sends rainwater straight at the bottom seal, and a slab that has settled unevenly leaves gaps a standard seal can't close. In winter, meltwater can refreeze along the threshold and freeze the seal to the concrete. Running the opener against a frozen seal is a common way to strip opener gears or break a spring. We fit oversized bottom seals and threshold seals, then set the opener's travel limits and force so the door closes fully without straining.",
  },
  {
    question: "How quickly can you get to Issaquah from Kirkland?",
    answer:
      "We're based in Kirkland and reach Issaquah by taking I-405 south to I-90 east. East Lake Sammamish Parkway is our alternate when the freeway is backed up. Outside of peak traffic the drive typically takes 25 to 35 minutes. When you call, we give you a realistic arrival window based on current traffic instead of an optimistic promise, and same-day service is our standard for Issaquah calls.",
  },
  {
    question: "How much does garage door repair cost in Issaquah, WA?",
    answer:
      "The cost depends on what failed, the door's size and weight, and the hardware it needs — a torsion spring on a heavy insulated double door is a different job than a sensor realignment. Zeus provides flat-rate pricing confirmed after an in-person assessment. We don't quote over the phone because we can't see your spring size, cable condition, or track alignment from a description. You get the exact price before any work begins.",
  },
  {
    question: "Do you offer emergency garage door service after hours in Issaquah?",
    answer:
      "Yes. While our standard business hours are Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT) (Saturday closed), Zeus Garage Doors provides specialized emergency dispatch outside of regular business hours for urgent repairs in Issaquah. If a spring snaps overnight, your door is stuck open, or you have a security concern that cannot wait — call 425-448-6443 and our team will arrange emergency service. After-hours emergency dispatch is available Sunday through Thursday nights only — not Friday nights or Saturday.",
  },
];

const SERVICES = [
  {
    name: "Broken Spring Replacement",
    href: "/services/spring-replacement",
    icon: Wrench,
    desc: "High-cycle, oil-tempered torsion and extension springs sized to your door's actual weight. Both springs replaced together, with a full balance test before we leave.",
  },
  {
    name: "Opener Repair & Installation",
    href: "/services/opener-repair",
    icon: Zap,
    desc: "LiftMaster, Chamberlain, and Genie repair or replacement. Belt-drive and wall-mount options with battery backup, so the door still opens when a windstorm takes out the power.",
  },
  {
    name: "Weather Seal Replacement",
    href: "/services/weather-seal-replacement",
    icon: Shield,
    desc: "Oversized bottom seals, threshold seals, and side weatherstripping for sloped driveways and uneven slabs. Keeps foothills rain and meltwater out of the garage.",
  },
  {
    name: "Off-Track Door Repair",
    href: "/services/off-track-repair",
    icon: AlertTriangle,
    desc: "Same-day realignment for doors that have jumped a roller or bent a track. Leave the door where it is, don't run the opener, and call us.",
  },
  {
    name: "Cable Replacement",
    href: "/services/cable-replacement",
    icon: CheckCircle,
    desc: "Lift cables replaced in pairs with corrosion-resistant cable. Frayed strands, or a door hanging lower on one side, mean it's time.",
  },
  {
    name: "New Door Installation",
    href: "/services/new-installation",
    icon: Home,
    desc: "Insulated steel, carriage-house, and wood-look doors chosen to fit Issaquah Highlands and Talus architectural standards. We supply the spec sheets for your HOA application.",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Issaquah Highlands",
    blurb: "Master-planned hillside community above I-90. Many homes have alley-loaded garages with tight approach clearances, plus more frost and snow than the valley floor.",
  },
  {
    name: "Talus",
    blurb: "Cougar Mountain community off SR 900 with steep driveways and newer insulated doors. Seal, sensor, and opener service, plus HOA-ready door replacements.",
  },
  {
    name: "Squak Mountain",
    blurb: "Custom homes on steep, wooded lots. Shade and tree cover keep hardware damp, so spring and cable inspections matter more here.",
  },
  {
    name: "Olde Town & Front Street",
    blurb: "Issaquah's historic core near the salmon hatchery. Older and detached garages, low-headroom openings, and vintage doors are all serviceable.",
  },
  {
    name: "South Cove & Lake Sammamish",
    blurb: "Homes near the lake and Lake Sammamish State Park see added moisture. We spec corrosion-resistant springs and cables for these addresses.",
  },
  {
    name: "Montreux & Providence Point",
    blurb: "From Montreux's view homes on Cougar Mountain to the 55+ community at Providence Point. Same-day repairs, with senior discounts available.",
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
  { name: "Issaquah, WA", url: "/locations/issaquah-wa" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function IssaquahLocation() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair Issaquah WA | Zeus Garage Doors"
        description="Same-day garage door repair in Issaquah, WA. Issaquah Highlands, Talus, Squak Mountain & Olde Town. Springs, openers & new doors. Call 425-448-6443."
        canonical="/locations/issaquah-wa"
        pageType="location"
        cityName="Issaquah"
        serviceName="Garage Door Repair Issaquah WA"
        serviceDescription={DIRECT_ANSWER}
        faqs={ISSAQUAH_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          className="relative bg-navy pt-32 pb-20 lg:pt-40 lg:pb-28"
          aria-label="Garage door repair in Issaquah hero"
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
                  Issaquah Highlands · Talus · Squak Mountain · Olde Town
                </p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-playfair leading-tight mb-5">
                  Garage Door Repair in Issaquah, WA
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
                      Kirkland-Based · Same-Day Service via I-405 &amp; I-90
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
                    aria-label="Call Zeus Garage Doors in Issaquah"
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
                  Get Your Issaquah Quote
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
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="intro-issaquah">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">

              <FadeIn className="lg:col-span-2 space-y-5">
                <h2
                  id="intro-issaquah"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
                >
                  Garage Door Service Built for Issaquah's Hillsides
                </h2>

                <p className="text-charcoal leading-relaxed text-lg">
                  Issaquah is not a flat town. Between the valley floor along Issaquah Creek and the homes climbing Cougar Mountain, Squak Mountain, and Grand Ridge, a garage door here deals with steeper driveways, more rain, and more winter ice than almost anywhere else on the Eastside. Zeus Garage Doors is based in Kirkland and serves all of Issaquah with same-day repair, a fully stocked truck, and technicians who set doors up for the conditions they actually face.
                </p>

                <p className="text-charcoal leading-relaxed">
                  When a torsion spring snaps in <strong>Issaquah Highlands</strong> before the morning commute, or a door freezes to the slab in <strong>Talus</strong> after a cold night, you need it fixed that day. Same-day service is our standard, not a premium. We confirm the price on-site before any work starts, and we don't quote over the phone because we can't see your springs, cables, or track from a description.
                </p>

                <p className="text-charcoal leading-relaxed">
                  We handle the full range of residential garage door work in Issaquah: <a href="/services/spring-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">broken spring replacement</a>, <a href="/services/opener-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">opener repair and installation</a>, <a href="/services/cable-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">lift cable replacement</a>, <a href="/services/off-track-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">off-track door repair</a>, <a href="/services/weather-seal-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">weather seal replacement</a>, roller and hinge service, sensor alignment, and <a href="/services/new-installation" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">new garage door installation</a>. The same crew also covers nearby <a href="/locations/bellevue-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Bellevue</a>, <a href="/locations/redmond-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Redmond</a>, and <a href="/locations/renton-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Renton</a>.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Issaquah's housing spans more than a century: early-1900s homes in Olde Town, custom houses from the 1970s and 80s on Squak Mountain, and master-planned neighborhoods built since the late 1990s in the Highlands and Talus. Older garages often have low headroom and aging extension springs. Newer homes have tall insulated doors, alley-loaded garages, and smart openers. Our trucks are stocked for both.
                </p>

                {/* Local Environment Box */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4">
                  <h3 className="text-navy font-bold text-xl font-playfair mb-3">
                    How Issaquah's Foothills Weather Affects Your Garage Door
                  </h3>
                  <div className="space-y-3 text-charcoal/80 leading-relaxed">
                    <p>
                      Issaquah sits where the lowlands meet the Cascade foothills. Tiger, Squak, and Cougar Mountains — the <strong>Issaquah Alps</strong> — force incoming storms upward, and the city gets noticeably more rain than Seattle or Bellevue as a result. That moisture settles on springs, cables, and bottom brackets and starts the rust that shortens their life.
                    </p>
                    <p>
                      Elevation adds a second problem. Homes in the Highlands, in Talus, and on Squak Mountain sit hundreds of feet above the valley, where frost, snow, and ice arrive earlier and stay longer. Cold thickens old grease, stiffens rollers, and can freeze a bottom seal to the concrete. An opener that keeps pulling against a frozen door is how gears strip and springs break.
                    </p>
                    <p>
                      For Issaquah service calls we default to <strong>high-cycle, oil-tempered torsion springs</strong> and <strong>corrosion-resistant lift cables</strong>, and we check the bottom seal and the opener's force settings on every visit. Those are the two things hillside weather punishes first.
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
                    Serving Issaquah &amp; the I-90 Corridor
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
                    Why Issaquah Homeowners Choose Zeus
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Serving the Highlands, Talus & Squak Mountain",
                      "Seals and settings for steep, sloped driveways",
                      "Spec sheets for HOA door-replacement review",
                      "Battery-backup openers for storm outages",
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="services-issaquah">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2
                id="services-issaquah"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
              >
                Garage Door Services in Issaquah, WA
              </h2>
              <p className="text-charcoal/60 mt-4 text-lg max-w-xl mx-auto">
                Springs, openers, weather seals, cables, and full door installations — all available same-day across Issaquah.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.href + service.name} delay={i * 0.06}>
                  <Link
                    to={service.href}
                    className="group block bg-offwhite rounded-2xl p-7 border border-transparent hover:border-forest hover:shadow-lg transition-all h-full"
                    aria-label={`${service.name} in Issaquah, WA`}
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

        {/* ── HILLSIDE POSITIONING ────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="hillside-issaquah">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Built for Issaquah's Terrain
                </p>
                <h2
                  id="hillside-issaquah"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-5"
                >
                  Steep Driveways, Hillside Weather, and HOA Standards — Handled
                </h2>
                <div className="space-y-4 text-charcoal leading-relaxed">
                  <p>
                    Three things come up on Issaquah calls that rarely matter on flat lots elsewhere: the slope of the driveway, the weather at elevation, and the community association's rules about what a garage door can look like. We plan for all three.
                  </p>
                  <p>
                    On a sloped approach, the bottom seal and the opener's close settings do more work than the springs. If water is getting under the door, or the door reverses before it seals, the fix is usually a larger seal, a threshold, and a careful limit adjustment — not a new door. When a door does need replacing in Issaquah Highlands or Talus, we help you choose one that fits the community's architectural standards and hand you the spec sheets for the review application.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Oversized bottom seals and threshold seals for sloped or uneven slabs",
                      "Opener travel and force set so the door seals without straining",
                      "Low-temperature lubricant that won't stiffen in hillside cold",
                      "Battery-backup openers for windstorm power outages",
                      "Manufacturer spec sheets and color details for HOA review",
                      "Flat-rate pricing confirmed on-site before work begins",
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
                    Issaquah Coverage
                  </p>
                  <h3 className="font-playfair font-bold text-2xl mb-5">
                    Kirkland → Issaquah<br />
                    <span className="text-gold">via I-405 S &amp; I-90 E</span>
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    Issaquah Highlands, Talus, Squak Mountain, Montreux, Olde Town, South Cove, and Providence Point are all inside our same-day Issaquah service zone. We plan the route around traffic and give you a realistic arrival window.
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="pro-tips-issaquah">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Expert Advice</p>
              <h2 id="pro-tips-issaquah" className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-10">
                Pro Tips for Issaquah Homeowners
              </h2>
              <div className="space-y-6">
                <div className="bg-gold/8 border-l-4 border-gold rounded-r-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={18} className="text-gold flex-shrink-0" />
                    <h3 className="text-navy font-bold text-lg font-playfair">
                      What to Do When Your Garage Door Is Frozen Shut
                    </h3>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    If the door won't lift after a freezing night and the opener hums or strains, stop pressing the button. The bottom seal is probably frozen to the concrete, and forcing it can strip the opener's drive gear or break a spring. Pull the red emergency release, then free the seal by hand: pour lukewarm water along the threshold or work a plastic scraper under the rubber. Once the door lifts, dry the seal and the slab so it doesn't refreeze. If the door still feels heavy or sits crooked after it's free, call us — something else is wrong.
                  </p>
                  <a href="tel:+14254486443" className="inline-flex items-center gap-2 mt-4 text-forest font-semibold text-sm hover:underline">
                    📞 Call 425-448-6443 for same-day service in Issaquah →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Check the Bottom Seal Before the Fall Rains</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Issaquah's wet season starts in earnest in October. A cracked or flattened bottom seal lets water under the door with every storm, and a driveway that slopes toward the garage sends a lot of it. Look at the seal in September. If you can see daylight under the closed door, replace it.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Battery Backup Is Worth It in the Foothills</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Winter windstorms bring branches down onto power lines around Squak and Tiger Mountain. An opener with battery backup keeps working when the power is out, so your car isn't trapped. If your opener doesn't have one, learn where the red emergency release cord is and how to use it.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Planning a New Door? Start With Your HOA</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      In Issaquah Highlands and Talus, read your association's architectural guidelines before you settle on a style or color. We provide spec sheets and color information for your application, and we don't order a door until you have the approval you need.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Test the Door's Balance Twice a Year</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      With the door closed, pull the release cord and lift the door by hand to waist height. It should stay put. If it drops or shoots up, the springs are out of balance, and in Issaquah moisture-weakened springs are the usual reason. Call before one breaks.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── NEIGHBORHOODS ───────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="neighborhoods-issaquah">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="neighborhoods-issaquah"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Garage Door Repair in Every Issaquah Neighborhood
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl">
                From the Highlands to Olde Town — the same licensed technician, the same stocked truck, the same same-day standard.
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
        <section className="py-12 bg-navy" aria-label="About Zeus serving Issaquah">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Who We Are
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold text-white font-playfair mb-4">
                  Kirkland-Based. Issaquah-Ready.
                </h2>
                <p className="text-white/70 leading-relaxed text-base mb-4">
                  Zeus Garage Doors is a locally owned business based in Kirkland, WA. We're not a franchise, and there's no national call center routing your job to whoever happens to be available. When you call 425-448-6443, you reach the people who run the schedule and send the truck.
                </p>
                <p className="text-white/70 leading-relaxed text-base">
                  Issaquah homeowners get the same standard as every city we serve: same-day service, a price confirmed on-site before work begins, and a 5-year warranty on parts and labor. If a door we repaired isn't right, we come back and make it right.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <FAQAccordion
          items={ISSAQUAH_FAQS}
          title="Garage Door Repair in Issaquah — Frequently Asked Questions"
          subtitle="Straight answers for Issaquah homeowners about hillside weather, steep driveways, HOA rules, and what to expect."
          injectSchema={false}
        />

        {/* ── BOTTOM QUOTE FORM ───────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-20 bg-offwhite"
          aria-labelledby="bottom-quote-issaquah"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Ready to Get Started?
                </p>
                <h2
                  id="bottom-quote-issaquah"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
                >
                  Request Your Free Issaquah Estimate
                </h2>
                <p className="text-charcoal/70 text-lg mb-6">
                  Fill out the form and our team will call you back promptly during business hours (Sun–Fri). For urgent service, call directly at{" "}
                  <a href="tel:+14254486443" className="text-forest font-semibold hover:underline">
                    425-448-6443
                  </a>.
                </p>
                <ul className="space-y-3">
                  {[
                    "Serving the Highlands, Talus, Squak Mountain & Olde Town",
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
          aria-labelledby="cta-issaquah"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h2
                id="cta-issaquah"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Need Garage Door Repair in Issaquah?
              </h2>
              <p className="text-navy text-lg mb-8">
                Zeus Garage Doors serves every Issaquah neighborhood from our Kirkland base — hillside or valley floor. Same-day service, honest flat-rate pricing, and a 5-year warranty.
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
