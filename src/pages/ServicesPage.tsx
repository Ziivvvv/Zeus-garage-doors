/**
 * pages/ServicesPage.tsx — Zeus Garage Doors
 * Route: /services
 * Hub for every service page: grouped service cards, a symptom-to-service guide, and FAQs.
 * It is also the "Services" level in the breadcrumb of each service page.
 */

import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { motion } from "framer-motion";
import SEOHead from "@/components/SEOHead";
import FAQAccordion from "@/components/FAQAccordion";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const DIRECT_ANSWER =
  "Zeus Garage Doors repairs, installs, and maintains residential garage doors across Kirkland, Seattle, and the Eastside: spring and cable replacement, opener repair and installation, off-track and track repair, rollers, sensors, panels, weather seals, tune-ups, and new doors. Same-day service, flat-rate pricing confirmed on-site, and a 5-year parts and labor warranty. Call 425-448-6443.";

const GROUPS = [
  {
    title: "Garage Door Repairs",
    intro: "The door won't open, won't close, or isn't moving the way it should. Most of these are finished in one same-day visit.",
    services: [
      {
        name: "Spring Replacement",
        href: "/services/spring-replacement",
        desc: "Torsion and extension springs sized to your door's weight and replaced in pairs. The fix when a door won't lift or suddenly feels heavy.",
      },
      {
        name: "Cable Replacement",
        href: "/services/cable-replacement",
        desc: "Frayed or snapped lift cables replaced on both sides, with the spring tension released safely first.",
      },
      {
        name: "Off-Track Door Repair",
        href: "/services/off-track-repair",
        desc: "A door that has jumped its track is realigned, and the cause is found and fixed so it doesn't happen again.",
      },
      {
        name: "Track Repair",
        href: "/services/track-repair",
        desc: "Bent, loose, or misaligned track straightened or replaced and set plumb.",
      },
      {
        name: "Roller Replacement",
        href: "/services/roller-replacement",
        desc: "Worn steel rollers swapped for sealed nylon rollers that run quieter and need no greasing.",
      },
      {
        name: "Sensor Repair",
        href: "/services/sensor-repair",
        desc: "Photo-eye safety sensors aligned, rewired, or replaced when a door reverses or refuses to close.",
      },
      {
        name: "Panel Replacement",
        href: "/services/panel-replacement",
        desc: "One dented or damaged section replaced when a matching panel is still made, without replacing the whole door.",
      },
      {
        name: "Opener Repair & Installation",
        href: "/services/opener-repair",
        desc: "LiftMaster, Chamberlain, and Genie openers repaired or replaced, including quiet belt-drive and wall-mount models.",
      },
    ],
  },
  {
    title: "Installation & Upgrades",
    intro: "New doors, new openers, and the upgrades that make an older garage quieter, drier, and easier to use.",
    services: [
      {
        name: "New Door Installation",
        href: "/services/new-installation",
        desc: "Insulated steel, carriage-house, and wood-look doors installed with new tracks and springs.",
      },
      {
        name: "Manual-to-Automatic Conversion",
        href: "/services/manual-to-automatic-conversion",
        desc: "An opener, safety sensors, and remotes added to a door that has always been lifted by hand.",
      },
      {
        name: "Noise Reduction",
        href: "/services/noise-reduction",
        desc: "Nylon rollers, tightened hardware, and quiet openers for garages under or beside living space.",
      },
      {
        name: "Weather Seal Replacement",
        href: "/services/weather-seal-replacement",
        desc: "New bottom, side, and top seals that keep rain, drafts, and pests out of the garage.",
      },
      {
        name: "Remote & Keypad Programming",
        href: "/services/remote-keypad-programming",
        desc: "Remotes, wireless keypads, and in-car HomeLink buttons programmed, reset, or replaced.",
      },
    ],
  },
  {
    title: "Maintenance & Safety",
    intro: "A yearly visit catches worn springs, cables, and rollers before they fail and leave the door stuck.",
    services: [
      {
        name: "Tune-Up & Maintenance",
        href: "/services/garage-door-tune-up",
        desc: "Inspection, lubrication, hardware tightening, and balance and auto-reverse tests in a single visit.",
      },
      {
        name: "Safety Inspection",
        href: "/services/safety-inspection",
        desc: "A full check of springs, cables, hardware, sensors, and the opener's auto-reverse, with a plain explanation of what we find.",
      },
      {
        name: "Emergency Garage Door Repair",
        href: "/emergency-garage-door-repair",
        desc: "Night dispatch Sunday through Thursday for broken springs, snapped cables, and doors stuck open.",
      },
    ],
  },
];

const SYMPTOMS = [
  { symptom: "The door won't open, or it suddenly feels very heavy", service: "Spring Replacement", href: "/services/spring-replacement" },
  { symptom: "One side of the door hangs lower than the other", service: "Cable Replacement", href: "/services/cable-replacement" },
  { symptom: "The door is crooked, jammed, or out of its track", service: "Off-Track Door Repair", href: "/services/off-track-repair" },
  { symptom: "The door starts to close, then goes back up", service: "Sensor Repair", href: "/services/sensor-repair" },
  { symptom: "The opener hums, grinds, or does nothing at all", service: "Opener Repair", href: "/services/opener-repair" },
  { symptom: "Grinding, squeaking, or rattling while the door moves", service: "Noise Reduction", href: "/services/noise-reduction" },
  { symptom: "Rain or daylight is getting in under the door", service: "Weather Seal Replacement", href: "/services/weather-seal-replacement" },
  { symptom: "A section is dented or cracked", service: "Panel Replacement", href: "/services/panel-replacement" },
  { symptom: "A remote, keypad, or car button stopped working", service: "Remote & Keypad Programming", href: "/services/remote-keypad-programming" },
];

const FAQS = [
  {
    question: "Which garage door service do I need?",
    answer:
      "Start with what the door is doing. A door that won't lift or feels very heavy almost always has a broken spring. A door hanging lower on one side has a cable problem. A door that starts down and reverses usually has a sensor issue, and an opener that hums without moving the door needs opener repair. If you aren't sure, call 425-448-6443 and describe what you see. We diagnose the door in person before quoting anything.",
  },
  {
    question: "Do you repair all garage door and opener brands?",
    answer:
      "Yes. We service all major residential openers, including LiftMaster, Chamberlain, Genie, and Craftsman, and doors from manufacturers such as Clopay, Amarr, and Wayne Dalton. LiftMaster is the brand we install most often for new openers. If a part for an older system is no longer made, we tell you that up front and explain the alternatives.",
  },
  {
    question: "Can you fix more than one problem in the same visit?",
    answer:
      "In most cases, yes. Our trucks carry springs in multiple sizes, lift cables, rollers, hinges, sensors, and opener parts, so related problems are usually handled together. A broken spring often comes with worn cables or rollers, and we check for that during the assessment. You get one price for the full job before any work begins.",
  },
  {
    question: "How does pricing work for garage door service?",
    answer:
      "Pricing is flat-rate and confirmed on-site. A technician inspects the door, explains what failed, and gives you the exact price before starting. We don't quote over the phone because spring size, door weight, and the condition of the cables and track can't be judged from a description.",
  },
  {
    question: "Is your garage door work covered by a warranty?",
    answer:
      "Yes. Every repair and installation carries a 5-year warranty on parts and labor. If something we installed fails because of a defect or an installation error, we come back and correct it at no charge.",
  },
];

const BREADCRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
];

const SERVICE_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Garage Door Services — Zeus Garage Doors",
  itemListElement: GROUPS.flatMap((g) => g.services).map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    url: `https://zeusgaragedoorswa.com${s.href}/`,
  })),
};

const ADDITIONAL_SCHEMAS = [SERVICE_LIST_SCHEMA];

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      <SEOHead
        title="Garage Door Services | Kirkland & Eastside WA | Zeus"
        description="Every garage door service from Zeus: springs, cables, openers, off-track repair, tune-ups & new doors. Same-day, flat-rate, 5-year warranty. Call 425-448-6443."
        canonical="/services"
        pageType="about"
        faqs={FAQS}
        breadcrumbs={BREADCRUMBS}
        additionalSchemas={ADDITIONAL_SCHEMAS}
      />

      <main id="main-content">

        {/* ── HERO */}
        <PageHero
          breadcrumbs={BREADCRUMBS}
          eyebrow="Every Repair · Every Install · Same-Day"
          title={<>Garage Door Services in Kirkland &amp; the Eastside</>}
          quickAnswer={DIRECT_ANSWER}
          defaultActions
        />

        {/* ── SERVICE GROUPS */}
        {GROUPS.map((group, gi) => (
          <section
            key={group.title}
            className={`py-16 lg:py-20 ${gi % 2 === 0 ? "bg-offwhite" : "bg-white"}`}
            aria-labelledby={`services-group-${gi}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <h2
                  id={`services-group-${gi}`}
                  className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4"
                >
                  {group.title}
                </h2>
                <p className="text-slate-600 text-lg mb-10 max-w-2xl">{group.intro}</p>
              </FadeIn>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.services.map((service, i) => (
                  <FadeIn key={service.href} delay={i * 0.04}>
                    <Link
                      to={service.href}
                      className="card card-hover group flex flex-col h-full p-6"
                    >
                      <h3 className="text-navy font-bold text-lg leading-snug mb-2 group-hover:text-gold-ink transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-slate-600 text-[15px] leading-relaxed flex-1 mb-5">
                        {service.desc}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                        Learn more <ArrowRight size={15} className="text-gold-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </FadeIn>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* ── SYMPTOM GUIDE */}
        <section className="py-16 lg:py-20 bg-white" aria-labelledby="symptom-guide">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Symptom Guide</p>
              <h2 id="symptom-guide" className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
                Not Sure What's Wrong? Match the Symptom to the Service
              </h2>
              <p className="text-slate-600 text-lg mb-8">
                Most garage door problems show up in one of a few ways. Find what your door is doing, and the link takes you to the repair that fixes it.
              </p>
            </FadeIn>
            <FadeIn delay={0.05}>
              <ul className="card divide-y divide-slate-100 overflow-hidden">
                {SYMPTOMS.map((row) => (
                  <li key={row.href} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6 px-5 sm:px-6 py-4 hover:bg-slate-50/70 transition-colors">
                    <span className="text-slate-700 text-[15px] sm:text-base">{row.symptom}</span>
                    <Link to={row.href} className="group inline-flex items-center gap-1.5 text-navy font-semibold text-sm sm:text-base whitespace-nowrap hover:text-gold-ink">
                      {row.service} <ArrowRight size={15} className="text-gold-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-slate-600 text-sm mt-5">
                If the door is stuck open, a spring has snapped, or a cable has let go, don't run the opener. Call{" "}
                <a href="tel:+14254486443" className="text-gold-ink font-semibold hover:underline">425-448-6443</a>{" "}
                or see <Link to="/emergency-garage-door-repair" className="text-gold-ink font-semibold hover:underline">emergency garage door repair</Link>.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ── HOW WE WORK */}
        <section className="py-16 lg:py-24 bg-navy-mesh">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3 text-center">How We Work</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-10 text-center">
                The Same Standard on Every Service
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Same-day service", body: "Sunday through Friday, with night emergency dispatch Sunday through Thursday." },
                  { label: "Price before work", body: "A flat-rate price confirmed on-site after we inspect the door. No phone quotes, no surprise fees." },
                  { label: "5-year warranty", body: "Parts and labor are covered for five years on every repair and installation." },
                  { label: "Licensed and insured", body: "A Washington state contractor, with a Zeus technician on every job." },
                ].map((item) => (
                  <div key={item.label} className="card-glass p-6">
                    <p className="flex items-center gap-2.5 text-white font-bold text-lg mb-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 ring-1 ring-inset ring-gold/40" aria-hidden="true"><Check size={13} strokeWidth={3} className="text-gold" /></span>
                      {item.label}
                    </p>
                    <p className="text-white/70 text-[15px] leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
              <p className="text-white/70 text-center mt-10">
                Every service is available in every city we cover.{" "}
                <Link to="/service-area" className="inline-flex items-center gap-1 text-gold-light font-semibold hover:text-white">See our service area <ArrowRight size={15} aria-hidden="true" /></Link>
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ── FAQ */}
        <FAQAccordion
          items={FAQS}
          title="Garage Door Services — Frequently Asked Questions"
          subtitle="How to tell which service you need, what we work on, and how pricing and warranty work."
          injectSchema={false}
        />

        {/* ── BOTTOM CTA */}
        <CtaBand
          id="services-cta"
          title="Ready to Get Your Garage Door Fixed?"
          body="Call us or request a quote online. We'll come out, look at the door, and give you a price before any work starts."
        />

      </main>
    </>
  );
}
