/**
 * ServicePage.tsx — Zeus Garage Doors
 * Template for all /services/* pages
 * - Featured Snippet "Direct Answer" block (40-60 words)
 * - Entity saturation: related components, standards, brands
 * - Service + FAQPage JSON-LD schema via SEOHead
 * - Internal links to city pages
 * - Framer Motion scroll animations
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, BadgeCheck, BadgeDollarSign, BookOpen, Check, ChevronRight, MapPin, Phone, ShieldCheck,
  TriangleAlert, Wrench, Zap,
} from "lucide-react";
import SEOHead, { FAQItem } from "./SEOHead";
import FAQAccordion from "./FAQAccordion";
import FeatureIcon from "./FeatureIcon";

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

export interface ServicePageProps {
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  serviceName: string;
  /** Optional override for the H1 tag only (serviceName is still used everywhere else) */
  pageH1?: string;
  serviceTagline: string;
  /** CRITICAL: Featured snippet block — 40-60 words, direct answer format */
  directAnswer: string;
  heroImage: {
    src: string;
    alt: string;
    title: string;
  };
  /** Override the H2 for the "What's Included" section */
  whatWeDoHeading?: string;
  whatWeDoItems: string[];
  /** Override the H2 for the "Warning Signs" section */
  warningSignsHeading?: string;
  warningSignsItems: string[];
  /** Override the H2 for the "Why Zeus" section */
  whyZeusHeading?: string;
  whyZeusPoints: {
    icon: string;
    heading: string;
    body: string;
  }[];
  /**
   * Additional editorial content blocks rendered between "Why Zeus" and the
   * Cities section. Each block adds a semantic H2 + body paragraph for word
   * count depth and topical authority.
   */
  contentBlocks?: { heading: string; body: string }[];
  relatedEntities: string[];
  relatedArticles?: { title: string; href: string }[];
  relatedServices?: { label: string; href: string }[];
  faqs: FAQItem[];
  breadcrumbs: { name: string; url: string }[];
}

// ─────────────────────────────────────────────
// CITIES SERVED
// ─────────────────────────────────────────────

const CITIES = [
  { name: "Kirkland", href: "/locations/kirkland-wa" },
  { name: "Bellevue", href: "/locations/bellevue-wa" },
  { name: "Redmond", href: "/locations/redmond-wa" },
  { name: "Mercer Island", href: "/locations/mercer-island-wa" },
  { name: "Lynnwood", href: "/locations/lynnwood-wa" },
  { name: "Bothell", href: "/locations/bothell-wa" },
  { name: "Woodinville", href: "/locations/woodinville-wa" },
  { name: "Kenmore", href: "/locations/kenmore-wa" },
  { name: "Seattle", href: "/locations/seattle-wa" },
  { name: "Issaquah", href: "/locations/issaquah-wa" },
  { name: "Renton", href: "/locations/renton-wa" },
  { name: "Shoreline", href: "/locations/shoreline-wa" },
  { name: "Mill Creek", href: "/locations/mill-creek-wa" },
  { name: "Mountlake Terrace", href: "/locations/mountlake-terrace-wa" },
];

// ─────────────────────────────────────────────
// SCROLL ANIMATION WRAPPER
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

// ─────────────────────────────────────────────
// BREADCRUMBS
// ─────────────────────────────────────────────

function Breadcrumbs({ items }: { items: { name: string; url: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
        {items.map((item, i) => (
          <li key={item.url} className="flex items-center gap-2">
            {i > 0 && <ChevronRight size={14} className="text-white/30" aria-hidden="true" />}
            {i === items.length - 1 ? (
              <span className="text-white/90 font-medium">
                {item.name}
              </span>
            ) : (
              <Link to={item.url} className="hover:text-white transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function ServicePage({
  metaTitle,
  metaDescription,
  canonical,
  serviceName,
  pageH1,
  serviceTagline,
  directAnswer,
  heroImage,
  whatWeDoHeading,
  whatWeDoItems,
  warningSignsHeading,
  warningSignsItems,
  whyZeusHeading,
  whyZeusPoints,
  contentBlocks,
  relatedEntities,
  relatedArticles,
  relatedServices,
  faqs,
  breadcrumbs,
}: ServicePageProps) {
  return (
    <>
      <SEOHead
        title={metaTitle}
        description={metaDescription}
        canonical={canonical}
        pageType="service"
        serviceName={serviceName}
        serviceDescription={directAnswer}
        faqs={faqs}
        breadcrumbs={breadcrumbs}
      />

      <main id="main-content">

        {/* ── HERO */}
        <section
          className="relative bg-navy-deep pt-28 pb-24 lg:pt-36 lg:pb-32 overflow-hidden"
          aria-label={`${serviceName} hero`}
        >
          {/* A real <img> (not a CSS background) so the browser finds it in the HTML immediately and the alt text is indexed */}
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/50" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />

            <div className="animate-fade-up max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-inset ring-white/15 backdrop-blur-md px-3.5 py-1.5 text-[13px] font-medium text-white/90 mb-6">
                <Zap size={14} className="text-gold" aria-hidden="true" />
                Same-Day Service · Kirkland &amp; Eastside WA
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-[-0.035em] mb-6">
                {pageH1 ?? serviceName}
              </h1>

              <p className="text-lg sm:text-xl text-white/75 mb-8 leading-relaxed">
                {serviceTagline}
              </p>

              {/* FEATURED SNIPPET BLOCK */}
              <div
                className="card-glass px-6 py-5 mb-8"
                role="note"
                aria-label="Quick answer"
              >
                <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-2">
                  Quick Answer
                </p>
                <p className="text-white/90 leading-relaxed text-base">
                  {directAnswer}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+14254486443"
                  className="btn btn-gold btn-lg"
                  aria-label={`Call Zeus Garage Doors for ${serviceName}`}
                >
                  <Phone size={18} aria-hidden="true" /> Call for Same-Day Service
                </a>
                <Link
                  to="/contact#estimate"
                  className="btn btn-glass btn-lg"
                >
                  Get Free Estimate <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST SIGNALS BAR — floats over the bottom edge of the hero */}
        <div className="relative z-10 -mt-12 px-4 sm:px-6 lg:px-8">
          <ul className="card max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-4 px-5 py-5 lg:px-8 lg:py-6 text-sm font-medium text-navy">
            {[
              { icon: Zap, text: "Same-Day Available" },
              { icon: Wrench, text: "Licensed · Bonded · Insured", strong: true },
              { icon: ShieldCheck, text: "5-Year Warranty on Parts & Labor" },
              { icon: BadgeDollarSign, text: "Upfront Pricing" },
              { icon: MapPin, text: "Local Kirkland Business" },
            ].map(({ icon: Icon, text, strong }, i) => (
              <li key={text} className={`flex items-center gap-2.5 ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}>
                <span className="icon-tile h-9 w-9 rounded-lg" aria-hidden="true">
                  <Icon size={17} />
                </span>
                {strong ? <strong className="font-semibold">{text}</strong> : <span>{text}</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* ── WHAT WE DO + WARNING SIGNS */}
        <section
          className="py-16 lg:py-24 bg-offwhite"
          aria-labelledby="service-details-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

              <FadeIn>
                <h2
                  id="service-details-heading"
                  className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-8"
                >
                  {whatWeDoHeading ?? `What's Included in Our ${serviceName}`}
                </h2>
                <ul className="space-y-4" role="list">
                  {whatWeDoItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3.5">
                      <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-navy flex items-center justify-center" aria-hidden="true">
                        <Check size={13} strokeWidth={3} className="text-gold" />
                      </span>
                      <span className="text-slate-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 pt-8 border-t border-slate-200">
                  <p className="text-slate-500 text-xs font-semibold uppercase tracking-[0.18em] mb-3">
                    Related Components & Standards
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {relatedEntities.map((entity) => (
                      <span
                        key={entity}
                        className="bg-white ring-1 ring-inset ring-slate-200 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full"
                      >
                        {entity}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Industry standards set by{" "}
                    <a href="https://www.dasma.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-navy">
                      DASMA
                    </a>{" "}
                    (Door &amp; Access Systems Manufacturers Association). Zeus Garage Doors is a licensed and insured Washington State contractor.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="card p-7 lg:p-9">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-inset ring-red-100" aria-hidden="true">
                      <TriangleAlert size={20} />
                    </span>
                    <h2 className="text-2xl font-bold text-navy leading-tight">
                      {warningSignsHeading ?? "Signs You Need This Service"}
                    </h2>
                  </div>
                  <p className="text-slate-500 text-sm mb-6">
                    If you're experiencing any of these in Seattle, Kirkland, Bellevue, or the Eastside area — call us today.
                  </p>
                  <ul className="space-y-3.5" role="list">
                    {warningSignsItems.map((sign, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-red-500" aria-hidden="true" />
                        <span className="text-slate-700 leading-relaxed">{sign}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 rounded-2xl bg-navy-mesh p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-gold uppercase tracking-[0.18em] font-semibold mb-1">
                        Pricing
                      </p>
                      <p className="text-lg font-bold text-white">
                        Custom On-Site Quotes
                      </p>
                      <p className="text-white/60 text-xs mt-1">
                        Exact quote provided after free in-person assessment
                      </p>
                    </div>
                    <BadgeCheck size={32} className="shrink-0 text-gold" aria-hidden="true" />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── WHY ZEUS */}
        <section
          className="py-16 lg:py-24 bg-white"
          aria-labelledby="why-zeus-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-12">
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Why Zeus</p>
              <h2
                id="why-zeus-heading"
                className="text-3xl lg:text-4xl font-bold text-navy leading-tight"
              >
                {whyZeusHeading ?? "Why Kirkland Homeowners Choose Zeus"}
              </h2>
              <p className="text-slate-600 mt-4 text-lg max-w-xl mx-auto">
                Local owner. Same-day service. We come to you, explain everything clearly, and stand behind our price.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyZeusPoints.map((point, i) => (
                <FadeIn key={i} delay={i * 0.07}>
                  <div className="card card-hover p-7 h-full">
                    <span className="icon-tile h-12 w-12 mb-5">
                      <FeatureIcon emoji={point.icon} size={22} />
                    </span>
                    <h3 className="text-navy font-bold text-lg mb-2">
                      {point.heading}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {point.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── ADDITIONAL CONTENT BLOCKS (word count depth + topical authority) */}
        {contentBlocks && contentBlocks.length > 0 && (
          <section className="py-16 lg:py-24 bg-offwhite" aria-label="Additional service information">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              {contentBlocks.map((block, i) => (
                <FadeIn key={i}>
                  <h2 className="text-2xl lg:text-3xl font-bold text-navy leading-tight mb-4">
                    {block.heading}
                  </h2>
                  {/* body is static page copy that may contain inline <a> links — it must render as HTML, not text */}
                  <p
                    className="text-slate-700 leading-[1.8] text-base lg:text-[17px] whitespace-pre-line [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-gold-ink"
                    dangerouslySetInnerHTML={{ __html: block.body }}
                  />
                </FadeIn>
              ))}
            </div>
          </section>
        )}

        {/* ── CITIES WE SERVE */}
        <section
          className="py-16 lg:py-20 bg-navy-mesh"
          aria-labelledby="cities-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3 text-center">Service Area</p>
            <h2
              id="cities-heading"
              className="text-white font-bold text-2xl lg:text-3xl mb-8 text-center"
            >
              {serviceName} — Serving the Entire Eastside
            </h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {CITIES.map((city) => (
                <Link
                  key={city.href}
                  to={city.href}
                  className="inline-flex items-center gap-1.5 bg-white/[0.06] hover:bg-gold hover:text-navy-deep ring-1 ring-inset ring-white/15 hover:ring-gold text-white/90 px-4 py-2.5 rounded-full text-sm font-medium transition-colors"
                >
                  <MapPin size={14} className="opacity-60" aria-hidden="true" />
                  {serviceName} — {city.name}, WA
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ */}
        <FAQAccordion
          items={faqs}
          title={`${serviceName} — FAQ`}
          subtitle={`Common questions from Kirkland and Eastside WA homeowners`}
          injectSchema={false}
        />

        {/* ── RELATED LINKS */}
        {((relatedArticles && relatedArticles.length > 0) || (relatedServices && relatedServices.length > 0)) && (
          <section className="py-16 bg-offwhite" aria-label="Related reading and services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-5">
                {relatedArticles && relatedArticles.length > 0 && (
                  <div className="card p-7">
                    <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy mb-4">
                      <BookOpen size={20} className="text-gold-ink" aria-hidden="true" /> Related Articles
                    </h2>
                    <ul className="divide-y divide-slate-100">
                      {relatedArticles.map((a) => (
                        <li key={a.href}>
                          <Link to={a.href} className="group flex items-center justify-between gap-3 py-3 text-[15px] font-medium text-slate-700 hover:text-navy">
                            {a.title}
                            <ArrowRight size={16} className="shrink-0 text-gold-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {relatedServices && relatedServices.length > 0 && (
                  <div className="card p-7">
                    <h2 className="flex items-center gap-2.5 text-lg font-bold text-navy mb-4">
                      <Wrench size={20} className="text-gold-ink" aria-hidden="true" /> Related Services
                    </h2>
                    <ul className="divide-y divide-slate-100">
                      {relatedServices.map((s) => (
                        <li key={s.href}>
                          <Link to={s.href} className="group flex items-center justify-between gap-3 py-3 text-[15px] font-medium text-slate-700 hover:text-navy">
                            {s.label}
                            <ArrowRight size={16} className="shrink-0 text-gold-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── FINAL CTA */}
        <section
          className="py-16 lg:py-24 bg-offwhite"
          aria-labelledby="service-cta-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="relative overflow-hidden rounded-[2rem] bg-navy-mesh px-6 py-12 sm:px-12 lg:py-16 text-center">
              <h2
                id="service-cta-heading"
                className="text-3xl lg:text-5xl font-bold text-white leading-[1.1] mb-5"
              >
                Need {serviceName} Today?
              </h2>
              <p className="text-white/70 text-lg mb-9 max-w-3xl mx-auto">
                Searching for garage door repair near me? Zeus Garage Doors serves Seattle, Kirkland, Bellevue, Redmond, Mercer Island, Renton, Issaquah, Shoreline, Bothell, Kenmore, Woodinville, Lynnwood, Mill Creek, and Mountlake Terrace. Same-day service available — we come to you with flat-rate pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:+14254486443"
                  className="btn btn-gold btn-lg"
                  aria-label={`Call Zeus Garage Doors for ${serviceName}`}
                >
                  <Phone size={18} aria-hidden="true" /> 425-448-6443
                </a>
                <Link
                  to="/contact#estimate"
                  className="btn btn-glass btn-lg"
                >
                  Request Estimate <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>
  );
}
