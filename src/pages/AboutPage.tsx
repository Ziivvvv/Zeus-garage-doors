/**
 * pages/AboutPage.tsx — Zeus Garage Doors
 * About Us page with company story, values, and trust signals
 */

import SEOHead from "../components/SEOHead";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Clock, Wrench, Users, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { OWNER } from "../data/trust";

const VALUES = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description:
      "We're a licensed and insured Washington State contractor. Your home and property are protected on every job.",
  },
  {
    icon: Clock,
    title: "Same-Day Response",
    description:
      "A broken garage door can't wait. We stock our trucks with the most common parts so we can fix your door in a single visit.",
  },
  {
    icon: Wrench,
    title: "Expert Craftsmanship",
    description:
      "Every technician has hands-on experience with torsion springs, LiftMaster openers, and custom wood carriage doors.",
  },
  {
    icon: Users,
    title: "Locally Owned",
    description:
      "We live and work on the Eastside. You'll talk directly to the owner — never a national call center or franchise dispatcher.",
  },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: EASE_OUT },
  }),
};

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Zeus Garage Doors | Eastside WA Experts"
        description="Zeus Garage Doors is a locally owned garage door repair company in Kirkland, WA, serving Seattle and the Eastside. Licensed and insured in Washington state."
        canonical="/about"
        pageType="about"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
      />

      <main id="main-content">
      {/* ── HERO */}
      <PageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
        eyebrow="About Us"
        title="Your Eastside Garage Door Experts"
        lead="Zeus Garage Doors was founded with a simple belief: homeowners on the Eastside deserve honest, expert garage door repair without the runaround. No corporate call centers, no bait-and-switch pricing — just a local technician who shows up on time, diagnoses the real problem, and fixes it right the first time."
      />

      {/* ── STORY */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p variants={fadeUp} custom={0} className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">
              Our Story
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-6"
            >
              Why We Started Zeus
            </motion.h2>
            <motion.div variants={fadeUp} custom={1} className="space-y-5 text-slate-600 text-[17px] leading-relaxed">
              <p>
                After years of watching national franchises overcharge Eastside
                 homeowners for basic repairs — quoting full door replacements when
                 a simple spring swap was all that was needed — we decided to build
                something better. A company that treats every customer the way
                we'd want to be treated: with transparency, fair pricing, and
                genuine expertise.
              </p>
              <p>
                We specialize exclusively in garage doors. That singular focus
                means we carry a deeper parts inventory, understand the nuances of
                Pacific Northwest weather on your hardware, and can diagnose
                problems faster than a general handyman ever could. From the heavy
                custom wood doors on Mercer Island to the standard steel setups in
                Lynnwood townhomes, we've seen — and fixed — it all.
              </p>
              <p>
                Today, Zeus Garage Doors serves homeowners across King and
                Snohomish Counties — from Seattle and Kirkland to Bellevue, Bothell,
                and Woodinville. Every repair comes with honest pricing, quality parts,
                and a warranty you can count on.
              </p>
            </motion.div>
          </motion.div>

          {/* A real Zeus job — no stock photos */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl bg-slate-100 aspect-[4/5] shadow-[0_40px_80px_-40px_rgba(13,22,34,0.45)]">
              <img
                src="/images/services/real-photos/garage-door-installation-in-progress-kirkland-wa.webp"
                alt="Garage door installation in progress in Kirkland, WA"
                width={600}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="absolute -bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:w-72 card px-5 py-4 text-sm text-slate-600">
              <span className="block font-semibold text-navy">A Zeus installation in Kirkland</span>
              Photo from a real Zeus job — no stock images.
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ── MEET THE OWNER — shown only once real details are added in src/data/trust.ts */}
      {OWNER && (
        <section className="bg-offwhite py-20 lg:py-24" aria-labelledby="owner-heading">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[280px_1fr] gap-10 items-center">
            <img
              src={OWNER.photo}
              alt={`${OWNER.name}, ${OWNER.role} at Zeus Garage Doors`}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[280px] aspect-square rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(13,22,34,0.45)]"
            />
            <div>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Meet the Owner</p>
              <h2 id="owner-heading" className="text-3xl lg:text-4xl font-bold text-navy leading-tight">{OWNER.name}</h2>
              <p className="mt-1 text-slate-500 font-medium">{OWNER.role}</p>
              <p className="mt-5 text-slate-600 text-[17px] leading-relaxed">{OWNER.bio}</p>
            </div>
          </div>
        </section>
      )}

      {/* ── VALUES */}
      <section className="bg-offwhite py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            className="text-3xl lg:text-4xl font-bold text-navy leading-tight text-center mb-12"
          >
            What Sets Us Apart
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                custom={i}
                className="card p-7 lg:p-8"
              >
                <span className="icon-tile h-12 w-12 mb-5" aria-hidden="true">
                  <v.icon size={22} />
                </span>
                <h3 className="text-navy font-bold text-xl mb-2">{v.title}</h3>
                <p className="text-slate-600 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICE AREA */}
      <section className="bg-navy-mesh py-20 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div variants={fadeUp} custom={0}>
            <span className="icon-tile-dark h-12 w-12 mx-auto mb-5 flex" aria-hidden="true">
              <MapPin size={22} />
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
              Proudly Serving the Eastside
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
              Our technicians are based on the Eastside and know these
              communities inside and out. We provide same-day garage door repair
              across King and Snohomish Counties.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} custom={1} className="flex flex-wrap justify-center gap-2.5">
            {[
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
            ].map((city) => (
              <Link
                key={city.href}
                to={city.href}
                className="px-4 py-2.5 rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/15 text-white/90 text-sm font-medium hover:bg-gold hover:text-navy-deep hover:ring-gold transition-colors"
              >
                {city.name}
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── CTA */}
      <CtaBand
        id="about-cta"
        title="Ready to Fix Your Garage Door?"
        body="Call us or request a free estimate. No pressure, no upselling — just an honest assessment from a local expert."
        callLabel="425-448-6443"
        linkTo="/contact"
        linkLabel="Request an Estimate"
      />
      </main>
    </>
  );
}
