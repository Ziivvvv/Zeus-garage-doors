/**
 * pages/locations/ShorelineLocation.tsx — Zeus Garage Doors
 * Target: "Garage Door Repair Shoreline WA" — 1,400+ words
 * Schema: LocalBusiness + Service + FAQPage + BreadcrumbList via SEOHead
 * Strategy: Puget Sound salt air · Mid-century housing stock · Windstorm outages & battery backup · SR 522 route
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Shield, Wrench, MapPin, AlertTriangle, CheckCircle, Zap, Home } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";
import QuoteForm from "@/components/QuoteForm";

// ─── Content ──────────────────────────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors provides same-day garage door repair in Shoreline, WA — spring replacement, opener repair, cable service, off-track repair, and new door installation from Richmond Beach and Innis Arden to Echo Lake, North City, and Ridgecrest. Corrosion-resistant hardware for Puget Sound salt air. Licensed and insured. Call 425-448-6443.";

const SHORELINE_FAQS = [
  {
    question: "Does salt air from Puget Sound damage garage doors in Richmond Beach and Innis Arden?",
    answer:
      "Yes. Homes west of Aurora, and especially those on the bluffs and near the beach in Richmond Beach and Innis Arden, take onshore wind off Puget Sound, and that air carries salt. Salt speeds up corrosion on every bare steel part of a garage door: torsion springs, lift cables, bottom brackets, hinges, and the track itself. You'll usually see it first as rust at the bottom corners of the door and on the cables. For these addresses we install corrosion-resistant cables and high-cycle springs, and we recommend having the hardware inspected and lubricated twice a year.",
  },
  {
    question: "Which Shoreline neighborhoods do you serve?",
    answer:
      "All fourteen. Shoreline's recognized neighborhoods are Richmond Beach, Richmond Highlands, Innis Arden, The Highlands, Hillwood, Echo Lake, Ballinger, North City, Ridgecrest, Parkwood, Meridian Park, Highland Terrace, Westminster Triangle, and Briarcrest, and we serve every one of them. Each address gets the same same-day standard and the same fully stocked truck.",
  },
  {
    question: "The power goes out in my neighborhood during windstorms — can I still open my garage door?",
    answer:
      "Yes, in two ways. Every automatic opener has a red emergency release cord hanging from the trolley: with the door fully closed, pull it to disconnect the opener and lift the door by hand. A balanced door lifts easily and stays up. The better long-term answer is an opener with battery backup, which keeps running when the power is out. Windstorms bring branches down on power lines in Shoreline's tree-lined neighborhoods most winters, so it's worth having. If the door is too heavy to lift by hand, don't force it — that means a spring is broken or out of balance.",
  },
  {
    question: "How do you get to Shoreline from Kirkland?",
    answer:
      "We come west on SR 522 through Kenmore and Lake Forest Park, then into Shoreline on NE 145th Street or Ballinger Way. When that corridor is slow, we take I-405 north to I-5 south and exit at NE 175th Street. Outside of peak traffic the drive typically takes 25 to 35 minutes. When you call, we give you a realistic arrival window based on current traffic.",
  },
  {
    question: "Can you replace my old wood garage door with something that holds up better near the water?",
    answer:
      "Yes. Wood doors look right on many of Shoreline's mid-century homes, but salt air and rain are hard on them: the finish fails, the bottom rail swells, and the door gets heavier every year. An insulated steel door with a factory-baked finish holds up far better, and flush-panel and wood-look styles suit mid-century architecture well. Near the Sound we pair the new door with corrosion-resistant cables and hardware, and we recommend rinsing the door and its hardware with fresh water a few times a year.",
  },
  {
    question: "How much does garage door repair cost in Shoreline, WA?",
    answer:
      "It depends on what failed and on the door itself: spring size, door weight, and the condition of the cables, rollers, and opener all change the job. Zeus provides flat-rate pricing confirmed after an in-person assessment. We don't quote over the phone because we can't judge corrosion, spring size, or track alignment from a description. You get the exact price before any work begins.",
  },
  {
    question: "Do you offer emergency garage door service after hours in Shoreline?",
    answer:
      "Yes. While our standard business hours are Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT) (Saturday closed), Zeus Garage Doors provides specialized emergency dispatch outside of regular business hours for urgent repairs in Shoreline. If a spring snaps overnight, your door is stuck open, or you have a security concern that cannot wait — call 425-448-6443 and our team will arrange emergency service. After-hours emergency dispatch is available Sunday through Thursday nights only — not Friday nights or Saturday.",
  },
];

const SERVICES = [
  {
    name: "Broken Spring Replacement",
    href: "/services/spring-replacement",
    icon: Wrench,
    desc: "High-cycle torsion and extension springs matched to your door's actual weight. Both springs replaced together, with a balance test before we leave.",
  },
  {
    name: "Opener Repair & Installation",
    href: "/services/opener-repair",
    icon: Zap,
    desc: "Service for LiftMaster, Chamberlain, and Genie openers, from a failed logic board to a full replacement. Battery-backup models keep the door working through winter windstorm outages.",
  },
  {
    name: "Cable Replacement",
    href: "/services/cable-replacement",
    icon: Shield,
    desc: "Corrosion-resistant lift cables replaced in pairs. Salt air off Puget Sound attacks cables first — rust or frayed strands near the bottom bracket mean it's time.",
  },
  {
    name: "Off-Track Door Repair",
    href: "/services/off-track-repair",
    icon: AlertTriangle,
    desc: "Rusted rollers and corroded track brackets make doors bind and jump the track. We realign the door and replace the worn parts the same day.",
  },
  {
    name: "Roller Replacement",
    href: "/services/roller-replacement",
    icon: CheckCircle,
    desc: "Sealed nylon rollers in place of rusted or seized steel ones. Quieter, no greasing required, and far more resistant to damp, salty air.",
  },
  {
    name: "New Door Installation",
    href: "/services/new-installation",
    icon: Home,
    desc: "Insulated steel doors with factory-baked finishes, in flush and wood-look styles that suit mid-century homes. Paired with corrosion-resistant hardware near the water.",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Richmond Beach",
    blurb: "Closest to Puget Sound, with the most salt exposure. Corrosion-resistant cables and twice-yearly hardware inspections are worth it here.",
  },
  {
    name: "Innis Arden",
    blurb: "Mid-century homes on wooded bluff lots above the Sound. Salt air, shade, and older hardware make spring and cable checks a priority.",
  },
  {
    name: "Richmond Highlands",
    blurb: "Established homes west of Aurora, many with original single-car garages. Spring conversions, opener replacements, and new doors.",
  },
  {
    name: "Echo Lake",
    blurb: "Homes and townhomes around the lake and the Interurban Trail near Aurora. Quiet openers for attached and tuck-under garages.",
  },
  {
    name: "North City",
    blurb: "East of I-5 along 15th Avenue NE, with a mix of post-war homes and new townhomes. Full spring, cable, and opener service.",
  },
  {
    name: "Ridgecrest",
    blurb: "Post-war homes between I-5 and 15th Avenue NE, near the Shoreline South light rail station. Safety upgrades for older springs and openers.",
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
  { name: "Shoreline, WA", url: "/locations/shoreline-wa" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ShorelineLocation() {
  return (
    <>
      <SEOHead
        title="Garage Door Repair Shoreline WA | Zeus Garage Doors"
        description="Same-day garage door repair in Shoreline, WA. Richmond Beach, Innis Arden, Echo Lake & North City. Springs, openers & new doors. Call 425-448-6443."
        canonical="/locations/shoreline-wa"
        pageType="location"
        cityName="Shoreline"
        serviceName="Garage Door Repair Shoreline WA"
        serviceDescription={DIRECT_ANSWER}
        faqs={SHORELINE_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          className="relative bg-navy pt-32 pb-20 lg:pt-40 lg:pb-28"
          aria-label="Garage door repair in Shoreline hero"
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
                  Richmond Beach · Innis Arden · Echo Lake · North City
                </p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-playfair leading-tight mb-5">
                  Garage Door Repair in Shoreline, WA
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
                      Kirkland-Based · Same-Day Service via SR 522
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
                    aria-label="Call Zeus Garage Doors in Shoreline"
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
                  Get Your Shoreline Quote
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
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="intro-shoreline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">

              <FadeIn className="lg:col-span-2 space-y-5">
                <h2
                  id="intro-shoreline"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
                >
                  Garage Door Repair for Shoreline — From the Sound to North City
                </h2>

                <p className="text-charcoal leading-relaxed text-lg">
                  Shoreline runs from the Puget Sound bluffs at Richmond Beach and Innis Arden east across Aurora and I-5 to North City and Ridgecrest. Most of it was built in the decades after World War II, long before it became a city in 1995, and its garages reflect that: mid-century doors, older openers, and on the west side, hardware that lives in salt air. Zeus Garage Doors serves all of Shoreline from Kirkland with same-day repair and a truck stocked to finish the job in one visit.
                </p>

                <p className="text-charcoal leading-relaxed">
                  When a spring snaps in <strong>Richmond Beach</strong> on a windy January morning, or an opener quits in <strong>Ridgecrest</strong> the night before an early shift, it gets handled that day. That's what same-day service means to us, and it isn't an upcharge. A technician looks at the door, tells you the price, and only then starts work — no phone quotes.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Our Shoreline work covers <a href="/services/spring-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">broken spring replacement</a>, <a href="/services/opener-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">opener repair and installation</a>, <a href="/services/cable-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">cable replacement</a>, <a href="/services/off-track-repair" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">off-track door repair</a>, <a href="/services/roller-replacement" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">roller replacement</a>, weather seals, sensor alignment, and <a href="/services/new-installation" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">new door installation</a>. We serve Shoreline alongside neighboring <a href="/locations/seattle-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Seattle</a> and <a href="/locations/mountlake-terrace-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Mountlake Terrace</a>, and nearby <a href="/locations/kenmore-wa" className="text-forest underline underline-offset-2 hover:text-forest-dark transition-colors">Kenmore</a>.
                </p>

                <p className="text-charcoal leading-relaxed">
                  Shoreline is also getting denser. With two light rail stations open since 2024, new townhomes are filling in around NE 148th and NE 185th Streets, most with tuck-under garages and living space above. Whether your door is sixty years old or six months old, we carry the parts for it.
                </p>

                {/* Local Environment Box */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4">
                  <h3 className="text-navy font-bold text-xl font-playfair mb-3">
                    What Puget Sound Salt Air Does to a Garage Door
                  </h3>
                  <div className="space-y-3 text-charcoal/80 leading-relaxed">
                    <p>
                      West of Aurora, the wind comes off <strong>Puget Sound</strong>, and it carries salt. In Richmond Beach, Innis Arden, and the west edge of Richmond Highlands, that salt settles on everything metal and holds moisture against it.
                    </p>
                    <p>
                      A garage door has a lot of bare or lightly coated steel: springs, cables, bottom brackets, hinges, rollers, and track. Cables usually go first, fraying where they meet the bottom bracket. Springs rust between the coils and break well short of their rated life. Hinges and rollers stiffen, and the opener works harder against a door that no longer moves freely.
                    </p>
                    <p>
                      East of Aurora the salt fades, but Shoreline's tall trees keep garage fronts shaded and damp, so rust is still the main enemy. Across the city we install <strong>high-cycle springs</strong> and <strong>corrosion-resistant lift cables</strong>, and near the water we recommend sealed nylon rollers in place of steel.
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
                    Serving Shoreline &amp; North King County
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
                    Why Shoreline Homeowners Choose Zeus
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Corrosion-resistant hardware near the Sound",
                      "Battery-backup openers for storm outages",
                      "Serving all 14 Shoreline neighborhoods",
                      "Mid-century door & opener upgrades",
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="services-shoreline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <h2
                id="services-shoreline"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair"
              >
                Garage Door Services in Shoreline, WA
              </h2>
              <p className="text-charcoal/60 mt-4 text-lg max-w-xl mx-auto">
                Springs, openers, cables, rollers, and full door installations — all available same-day across Shoreline.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.href + service.name} delay={i * 0.06}>
                  <Link
                    to={service.href}
                    className="group block bg-offwhite rounded-2xl p-7 border border-transparent hover:border-forest hover:shadow-lg transition-all h-full"
                    aria-label={`${service.name} in Shoreline, WA`}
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

        {/* ── COASTAL POSITIONING ─────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="coastal-shoreline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Built for Shoreline's Conditions
                </p>
                <h2
                  id="coastal-shoreline"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-5"
                >
                  Salt Air in the West, Tree Canopy Everywhere — We Spec for Both
                </h2>
                <div className="space-y-4 text-charcoal leading-relaxed">
                  <p>
                    Two things set Shoreline apart from the inland cities we serve: the Sound and the trees. The first corrodes hardware. The second knocks out the power.
                  </p>
                  <p>
                    For homes within reach of the salt air, the right parts matter more than anything else we do. A standard cable and a builder-grade spring will work on day one and start rusting much sooner than they should. We fit corrosion-resistant cables, high-cycle springs, and sealed nylon rollers, and we tell you plainly when a door's hardware is too far gone to trust. For the windstorms, a battery-backup opener means the door still opens when the neighborhood is dark.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Corrosion-resistant lift cables as standard near the Sound",
                      "High-cycle springs sized to your door's actual weight",
                      "Sealed nylon rollers in place of rust-prone steel",
                      "Battery-backup openers for windstorm outages",
                      "Insulated steel doors with factory-baked finishes",
                      "Flat-rate price confirmed in person — never over the phone",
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
                    Shoreline Coverage
                  </p>
                  <h3 className="font-playfair font-bold text-2xl mb-5">
                    Kirkland → Shoreline<br />
                    <span className="text-gold">via SR 522 W</span>
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    Richmond Beach, Innis Arden, Richmond Highlands, Hillwood, Echo Lake, Ballinger, North City, Ridgecrest, Parkwood, and Meridian Park are all inside our same-day Shoreline service zone. We plan around traffic and give you a realistic arrival window.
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
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="pro-tips-shoreline">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Expert Advice</p>
              <h2 id="pro-tips-shoreline" className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-10">
                Pro Tips for Shoreline Homeowners
              </h2>
              <div className="space-y-6">
                <div className="bg-gold/8 border-l-4 border-gold rounded-r-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={18} className="text-gold flex-shrink-0" />
                    <h3 className="text-navy font-bold text-lg font-playfair">
                      How to Open Your Garage Door When the Power Is Out
                    </h3>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    First make sure the door is fully closed. Never release a door that's partly open, because a door with a weak spring can drop. Pull the red emergency release cord straight down until it clicks; this disconnects the door from the opener. Lift the door by hand from the bottom. A properly balanced door lifts with little effort and stays open on its own. If it's very heavy or won't stay up, set it back down and call us: a spring is broken or out of balance. When the power returns, close the door, pull the cord toward the door to re-engage the trolley, and run the opener once.
                  </p>
                  <a href="tel:+14254486443" className="inline-flex items-center gap-2 mt-4 text-forest font-semibold text-sm hover:underline">
                    📞 Call 425-448-6443 for same-day service in Shoreline →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Rinse Coastal Hardware Twice a Year</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      If you live near the Sound, hose down the outside of the door and wipe the tracks, hinges, and bottom brackets with a damp cloth every spring and fall. Dry them, then lubricate the hinges and springs. Removing the salt film is the cheapest corrosion protection there is.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Watch the Bottom Corners</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Rust shows up first at the bottom corners of the door, where the cables attach. Orange staining, a frayed cable strand, or a bracket that looks pitted is your early warning. Don't touch the bracket — it's under spring tension — but do call.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Add Battery Backup Before Storm Season</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Windstorms take down branches and power lines in Shoreline's tree-lined neighborhoods most winters. A battery-backup opener keeps working through an outage, so you're not lifting the door by hand in the dark.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-2xl p-6 border border-slate-200">
                    <h3 className="text-navy font-bold font-playfair mb-2">Older Opener? Check for Sensors</h3>
                    <p className="text-charcoal/80 text-sm leading-relaxed">
                      Openers made before 1993 usually have no photo-eye sensors near the floor. If yours has neither photo-eyes nor a sensing strip along the bottom of the door, replacing it is a safety upgrade worth making, especially with kids or pets in the house.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── NEIGHBORHOODS ───────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 bg-offwhite" aria-labelledby="neighborhoods-shoreline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="neighborhoods-shoreline"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Garage Door Repair in Every Shoreline Neighborhood
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl">
                From Richmond Beach to North City, we serve all fourteen Shoreline neighborhoods on both sides of Aurora.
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
        <section className="py-12 bg-navy" aria-label="About Zeus serving Shoreline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Who We Are
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold text-white font-playfair mb-4">
                  Kirkland-Based. Shoreline-Ready.
                </h2>
                <p className="text-white/70 leading-relaxed text-base mb-4">
                  Zeus Garage Doors is owned and operated locally, out of Kirkland. You won't be routed through a franchise network or a national call center. Dial 425-448-6443 and you get the people who set the schedule and send the technician.
                </p>
                <p className="text-white/70 leading-relaxed text-base">
                  Shoreline is a short drive west of us on SR 522. We bring the same truck and the same standards we use at home in Kirkland, plus the corrosion-resistant parts that homes near the Sound need, all backed by a 5-year parts and labor warranty.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <FAQAccordion
          items={SHORELINE_FAQS}
          title="Garage Door Repair in Shoreline — Frequently Asked Questions"
          subtitle="Straight answers for Shoreline homeowners about salt air, power outages, older doors, and pricing."
          injectSchema={false}
        />

        {/* ── BOTTOM QUOTE FORM ───────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-20 bg-offwhite"
          aria-labelledby="bottom-quote-shoreline"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <FadeIn>
                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  Ready to Get Started?
                </p>
                <h2
                  id="bottom-quote-shoreline"
                  className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
                >
                  Request Your Free Shoreline Estimate
                </h2>
                <p className="text-charcoal/70 text-lg mb-6">
                  Fill out the form and our team will call you back promptly during business hours (Sun–Fri). For urgent service, call directly at{" "}
                  <a href="tel:+14254486443" className="text-forest font-semibold hover:underline">
                    425-448-6443
                  </a>.
                </p>
                <ul className="space-y-3">
                  {[
                    "Corrosion-resistant hardware for Puget Sound salt air",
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
          aria-labelledby="cta-shoreline"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h2
                id="cta-shoreline"
                className="text-3xl lg:text-4xl font-bold text-navy font-playfair mb-4"
              >
                Need Garage Door Repair in Shoreline?
              </h2>
              <p className="text-navy text-lg mb-8">
                From Richmond Beach to North City, Zeus Garage Doors covers all of Shoreline from Kirkland. Hardware that stands up to salt air, a price agreed before work starts, and a 5-year warranty.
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
