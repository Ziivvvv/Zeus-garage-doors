/**
 * pages/ServiceAreaPage.tsx — Zeus Garage Doors
 * Route: /service-area
 * Shows every service city with cards, coverage info, and emergency dispatch details.
 * City counts in the copy are derived from CITIES.length — add a city here and they update.
 */

import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone, Plus, Siren } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { motion } from "framer-motion";
import SEOHead from "@/components/SEOHead";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const CITIES = [
  {
    name: "Kirkland, WA",
    slug: "kirkland-wa",
    description: "Our home base — fastest response times, same-day availability for most calls.",
    badge: "HOME BASE",
  },
  {
    name: "Bellevue, WA",
    slug: "bellevue-wa",
    description: "Full service coverage across Bellevue, including Eastgate, Newport Hills, and Crossroads neighborhoods.",
  },
  {
    name: "Seattle, WA",
    slug: "seattle-wa",
    description: "Serving North Seattle, Capitol Hill, Ballard, and other neighborhoods — cross-lake service available.",
  },
  {
    name: "Redmond, WA",
    slug: "redmond-wa",
    description: "Redmond's tech corridor and surrounding residential areas — quick turnaround for busy homeowners.",
  },
  {
    name: "Mercer Island, WA",
    slug: "mercer-island-wa",
    description: "Island-wide garage door service including spring, opener, and cable repair for Mercer Island homes.",
  },
  {
    name: "Lynnwood, WA",
    slug: "lynnwood-wa",
    description: "South Snohomish County coverage — Lynnwood and adjacent communities served by our north route.",
  },
  {
    name: "Bothell, WA",
    slug: "bothell-wa",
    description: "Canyon Park, Kenmore border, and greater Bothell — full service for all garage door needs.",
  },
  {
    name: "Woodinville, WA",
    slug: "woodinville-wa",
    description: "Wine country and rural-residential properties around Woodinville — we handle oversized and custom doors.",
  },
  {
    name: "Kenmore, WA",
    slug: "kenmore-wa",
    description: "Lake Washington shoreline communities and Kenmore neighborhoods — fast local dispatch.",
  },
  {
    name: "Issaquah, WA",
    slug: "issaquah-wa",
    description: "Issaquah Highlands, Talus, Squak Mountain, and Olde Town — equipped for hillside homes, steep driveways, and foothills weather.",
  },
  {
    name: "Renton, WA",
    slug: "renton-wa",
    description: "Renton Highlands, Kennydale, Fairwood, and Benson Hill — from mid-century tilt-up doors to new construction.",
  },
  {
    name: "Shoreline, WA",
    slug: "shoreline-wa",
    description: "Richmond Beach, Innis Arden, Echo Lake, and North City — corrosion-resistant hardware for Puget Sound salt air.",
  },
  {
    name: "Mill Creek, WA",
    slug: "mill-creek-wa",
    description: "A direct run up SR 527 from Kirkland — same-day repairs and association-friendly door replacements.",
  },
  {
    name: "Mountlake Terrace, WA",
    slug: "mountlake-terrace-wa",
    description: "Low-headroom and single-car garages in post-war neighborhoods, plus new townhomes near the light rail station.",
  },
];

const CITY_COUNT = CITIES.length;

const FAQS = [
  {
    question: "Do you charge extra for locations outside Kirkland?",
    answer:
      `No travel surcharges for any of our ${CITY_COUNT} service cities. Flat-rate pricing is assessed on-site after we inspect your door.`,
  },
  {
    question: "How quickly can you arrive in Bellevue or Seattle?",
    answer:
      "Most Eastside cities see arrival within 1–2 hours for same-day calls. Seattle can vary depending on bridge traffic — we'll give you a realistic ETA when you call.",
  },
  {
    question: "Is emergency repair available in all service cities?",
    answer:
      `Yes — emergency dispatch is available Sunday through Thursday nights in all ${CITY_COUNT} service cities. We do not offer Friday night or Saturday night emergency calls.`,
  },
  {
    question: `Do you serve areas beyond these ${CITY_COUNT} cities?`,
    answer:
      `These ${CITY_COUNT} cities are our primary service area. For locations just outside this list, call us at 425-448-6443 and we'll let you know if we can reach you.`,
  },
];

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

export default function ServiceAreaPage() {
  return (
    <>
      <SEOHead
        title="Garage Door Service Area | Zeus Garage Doors — Kirkland WA"
        description={`Zeus Garage Doors serves ${CITY_COUNT} cities across King and South Snohomish County: Kirkland, Bellevue, Seattle, Redmond, Renton, Issaquah & more. Same-day service.`}
        canonical="/service-area"
        pageType="about"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Service Area", url: "/service-area" },
        ]}
      />

      <main id="main-content">

        {/* ── HERO */}
        <PageHero
          breadcrumbs={[
            { name: "Home", url: "/" },
            { name: "Service Area", url: "/service-area" },
          ]}
          eyebrow={`${CITY_COUNT} Cities · One Local Team`}
          title={<>Garage Door Repair Service Area — Eastside WA &amp; South Snohomish County</>}
          lead={`Zeus Garage Doors operates out of Kirkland and serves ${CITY_COUNT} cities within a 50-mile radius. Same-day availability, flat-rate pricing, no travel surcharges.`}
        />

        {/* ── CITY CARDS */}
        <section className="py-16 lg:py-20 bg-offwhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
                Cities We Serve
              </h2>
              <p className="text-slate-600 text-lg mb-10 max-w-2xl">
                Click any city below for local service details, common repairs, and the neighborhoods we cover.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CITIES.map((city, i) => (
                <FadeIn key={city.slug} delay={i * 0.05}>
                  <div className="card card-hover p-6 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="icon-tile h-10 w-10" aria-hidden="true">
                        <MapPin size={18} />
                      </span>
                      {city.badge && (
                        <span className="bg-gold/15 text-gold-ink text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                          {city.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-navy font-bold text-xl leading-snug mb-2">
                      {city.name}
                    </h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed flex-1 mb-6">
                      {city.description}
                    </p>
                    <Link
                      to={`/locations/${city.slug}`}
                      className="btn btn-navy btn-sm self-start"
                    >
                      View {city.name.split(",")[0]} Page <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── COVERAGE SECTION */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-8">
                Our Coverage Area
              </h2>
            </FadeIn>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <FadeIn delay={0.05}>
                <div className="space-y-4 text-slate-700 leading-relaxed">
                  <p>
                    Zeus Garage Doors operates within a <strong className="text-navy">50-mile radius of our Kirkland home base</strong>. This covers the Eastside — Bellevue, Redmond, Mercer Island, Issaquah, Woodinville, Bothell, and Kenmore — reaches south to Renton and north into South Snohomish County communities like Lynnwood, Mill Creek, and Mountlake Terrace, and extends west across Lake Washington to Seattle and Shoreline.
                  </p>
                  <p>
                    Every city on our service list receives the same flat-rate pricing structure. We never add hidden travel fees because we consider all of these communities our local market.
                  </p>
                  <p>
                    If you're in a city not on this list, call us at{" "}
                    <a href="tel:+14254486443" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-ink">
                      425-448-6443
                    </a>{" "}
                    — if you're within range, we'll make it work.
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="card p-7">
                  <h3 className="text-navy font-bold text-xl mb-5">Coverage at a Glance</h3>
                  <ul className="space-y-3.5">
                    {[
                      { label: "Service Radius", value: "50 miles from Kirkland" },
                      { label: "Counties Covered", value: "King County, South Snohomish County" },
                      { label: "Cities Served", value: `${CITY_COUNT} primary service cities` },
                      { label: "Same-Day Availability", value: "Same-day service on most calls" },
                      { label: "Travel Surcharge", value: "None — flat-rate pricing" },
                    ].map((item) => (
                      <li key={item.label} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy" aria-hidden="true">
                          <Check size={12} strokeWidth={3} className="text-gold" />
                        </span>
                        <span className="text-slate-700 text-[15px]">
                          <strong className="text-navy">{item.label}:</strong> {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── EMERGENCY DISPATCH CALLOUT */}
        <section className="py-16 lg:py-24 bg-navy-mesh">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <div className="card-glass p-8 lg:p-12">
                <span className="inline-flex items-center gap-1.5 bg-red-500/15 ring-1 ring-inset ring-red-400/30 text-red-300 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  <Siren size={14} aria-hidden="true" /> Emergency Dispatch
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mt-5 mb-4">
                  Night Emergency Service — Sunday Through Thursday
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-2">
                  Garage door emergencies don't wait for business hours. Zeus offers night emergency dispatch for all {CITY_COUNT} service cities —<strong className="text-white">Sunday, Monday, Tuesday, Wednesday, and Thursday evenings.</strong>
                </p>
                <p className="text-white/60 text-sm mb-8">
                  Note: Emergency night service is not available Friday or Saturday evenings. For non-urgent weekend needs, we'll schedule you first thing the following business day.
                </p>
                <a
                  href="tel:+14254486443"
                  className="btn btn-gold btn-lg"
                >
                  <Phone size={18} aria-hidden="true" /> Call Now: 425-448-6443
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── FAQ */}
        <section className="py-16 bg-offwhite">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Got Questions?</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-8">
                Frequently Asked Questions
              </h2>
            </FadeIn>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <details className="group rounded-2xl border border-slate-200/80 bg-white open:border-gold/40 open:shadow-[0_12px_32px_-18px_rgba(13,22,34,0.25)] transition-colors">
                    <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5 cursor-pointer list-none font-semibold text-navy text-base lg:text-lg [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-navy transition-all duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-navy-deep" aria-hidden="true">
                        <Plus size={16} strokeWidth={2.5} />
                      </span>
                    </summary>
                    <div className="px-5 sm:px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA */}
        <CtaBand
          id="service-area-cta"
          title="Ready to Book a Repair?"
          body={`Call us or request a quote online. Same-day service available across all ${CITY_COUNT} cities.`}
          surface="white"
        />

      </main>
    </>
  );
}
