import { Car, Check, DoorOpen, LockOpen, MapPin, Phone, Plus, RefreshCw, ShieldCheck, Timer, Unlink, Wrench, X, Zap } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import CtaBand from "@/components/CtaBand";
import QuoteForm from "@/components/QuoteForm";

import type { FAQItem, BreadcrumbItem } from "@/components/SEOHead";

const EMERGENCY_FAQS: FAQItem[] = [
  {
    question: "Do you offer emergency garage door repair near me?",
    answer:
      "Yes. Zeus Garage Doors provides emergency garage door repair across Kirkland, Bellevue, Redmond, Seattle, and all Eastside WA communities. Night dispatch is available Sunday through Thursday. Call 425-448-6443 for immediate response.",
  },
  {
    question: "How fast can a technician arrive for emergency service?",
    answer:
      "We dispatch emergency calls ASAP. Arrival time depends on where you are, traffic, and the calls ahead of yours, so we give you a real estimate when you call. We keep parts stocked on every truck so most emergency repairs — broken springs, snapped cables, off-track doors — are completed in a single visit.",
  },
  {
    question: "What counts as a garage door emergency?",
    answer:
      "A garage door that won't close leaves your home unsecured — that's always an emergency. Broken torsion springs, snapped lift cables, doors stuck halfway open, and openers that lost power are the most common after-hours calls we handle.",
  },
  {
    question: "Is emergency garage door service available on weekends?",
    answer:
      "Emergency dispatch is available Sunday through Thursday nights. We do not offer after-hours service on Friday or Saturday nights. We're closed on Saturdays — leave a message or send the form and we'll get back to you when we reopen on Sunday.",
  },
  {
    question: "Do you fix garage doors that won't close after a power outage?",
    answer:
      "Yes. Most modern openers have a manual release cord. If your door is stuck due to a power outage or dead opener, we can release it manually and diagnose the opener issue. LiftMaster and Chamberlain battery backup units are available as upgrades.",
  },
  {
    question: "How much does emergency garage door repair cost?",
    answer:
      "Our technician assesses the situation on-site and provides a flat-rate quote before any work begins. No surprise fees. The parts we install are covered by our warranty.",
  },
];

const BREADCRUMBS: BreadcrumbItem[] = [
  { name: "Home", url: "/" },
  { name: "Emergency Garage Door Repair", url: "/emergency-garage-door-repair" },
];

const SCENARIOS = [
  {
    icon: RefreshCw,
    title: "Broken Torsion Spring",
    body: "The most common emergency. A snapped spring means your door won't open — or worse, it drops suddenly. We carry all spring sizes on every truck.",
  },
  {
    icon: Unlink,
    title: "Snapped Lift Cable",
    body: "Cables hold the full weight of the door. A broken cable causes the door to hang crooked or slam down. Do not operate the door — call us immediately.",
  },
  {
    icon: DoorOpen,
    title: "Door Off Track",
    body: "A door that jumped its track can't close — leaving your home exposed. We realign tracks, replace bent rollers, and secure the door in one visit.",
  },
  {
    icon: LockOpen,
    title: "Door Won't Close",
    body: "An open garage is a security risk. Whether it's a sensor issue, a broken spring, or a logic board failure, we diagnose and fix it fast.",
  },
  {
    icon: Zap,
    title: "Opener Failure",
    body: "Dead motor, burnt logic board, or power surge — we carry LiftMaster and Chamberlain parts on every truck for same-night repairs.",
  },
  {
    icon: Car,
    title: "Impact Damage",
    body: "Car hit the door? Panel crushed? We can secure the door temporarily and schedule a full repair or replacement, all in one call.",
  },
];

export default function EmergencyRepairPage() {
  return (
    <>
      <SEOHead
        title="Emergency Garage Door Repair Kirkland WA | Zeus"
        description="Garage door emergency in Kirkland, Bellevue, or the Eastside? Same-night dispatch for broken springs, cables & off-track doors, Sun–Thu. Call 425-448-6443."
        canonical="/emergency-garage-door-repair"
        pageType="service"
        serviceName="Emergency Garage Door Repair"
        serviceDescription="Same-night emergency garage door repair across Kirkland, Bellevue, Redmond, and the greater Eastside WA. Broken springs, snapped cables, off-track doors fixed fast. Night dispatch available Sunday through Thursday."
        faqs={EMERGENCY_FAQS}
        breadcrumbs={BREADCRUMBS}
      />

      <main id="main-content">
      {/* ── HERO */}
      <section className="relative bg-navy-mesh overflow-hidden">
        {/* Red glow behind the urgency badge */}
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(40rem 22rem at 8% 0%, rgb(220 38 38 / 0.16), transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24 grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — copy */}
          <div
            className="animate-fade-up"
            style={{ animationDuration: "0.5s" }}
          >
            {/* Urgency badge */}
            <div className="inline-flex items-center gap-2 bg-red-600/90 text-white text-xs font-bold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full mb-6 shadow-[0_8px_24px_-8px_rgba(220,38,38,0.7)]">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
              Night Emergency Dispatch Available
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-[-0.035em] mb-5">
              Emergency Garage Door Repair{" "}
              <span className="text-gold">Kirkland WA</span>
            </h1>

            <p className="text-white/75 text-lg sm:text-xl leading-relaxed mb-8 max-w-lg">
              Broken spring, snapped cable, or door stuck open? Zeus dispatches a
              technician to your door — same night, parts on the truck, one visit.
            </p>

            {/* Hours callout */}
            <div className="card-glass p-5 mb-8">
              <p className="text-gold font-semibold text-xs uppercase tracking-[0.18em] mb-3">
                Emergency Dispatch Hours
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-[15px] text-white/85">
                <div className="flex items-center gap-2">
                  <Check size={16} strokeWidth={3} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  Sun – Thu: available
                </div>
                <div className="flex items-center gap-2">
                  <X size={16} strokeWidth={3} className="text-red-400 shrink-0" aria-hidden="true" />
                  Fri – Sat night: unavailable
                </div>
              </div>
              <p className="text-white/55 text-xs mt-3">
                Daytime calls Sun–Fri welcome. After-hours dispatch Sun–Thu only.
              </p>
            </div>

            {/* Trust checklist */}
            <ul className="space-y-3">
              {[
                "ASAP dispatch across the Eastside",
                "All parts stocked on every truck — one visit fix",
                "Warranty on the parts we install",
                "Licensed & insured technicians on every job",
                "Flat-rate quote before any work starts",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-white/80">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-gold/15 ring-1 ring-inset ring-gold/40 flex items-center justify-center" aria-hidden="true">
                    <Check size={12} strokeWidth={3} className="text-gold" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Phone CTA */}
            <div className="mt-9">
              <a
                href="tel:+14254486443"
                className="btn btn-lg bg-red-600 hover:bg-red-500 text-white shadow-[0_12px_32px_-10px_rgba(220,38,38,0.7)]"
              >
                <Phone size={19} aria-hidden="true" />
                Call 425-448-6443
              </a>
              <p className="text-white/50 text-xs mt-3">
                Or fill the form — we'll call you back ASAP
              </p>
            </div>
          </div>

          {/* Right — Quote form */}
          <div
            className="animate-fade-up bg-white rounded-3xl shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] p-6 sm:p-8"
            style={{ animationDelay: "0.15s", animationDuration: "0.5s" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600 mb-1.5">
              Emergency Request
            </p>
            <h2 className="text-2xl font-bold text-navy mb-1">
              Get a Technician Tonight
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Fill in your details — dispatch calls you back ASAP.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* ── COMMON EMERGENCIES */}
      <section className="py-16 lg:py-24 bg-offwhite" aria-labelledby="emergencies-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">What We Fix Tonight</p>
            <h2
              id="emergencies-heading"
              className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4"
            >
              Common Garage Door Emergencies We Fix
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Every truck is stocked with the parts needed for the most common
              after-hours calls — no waiting for a parts order.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SCENARIOS.map((s) => (
              <div
                key={s.title}
                className="card card-hover p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-inset ring-red-100 mb-5" aria-hidden="true">
                  <s.icon size={22} />
                </span>
                <h3 className="font-bold text-navy text-lg mb-2">{s.title}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ZEUS FOR EMERGENCIES */}
      <section className="py-16 lg:py-24 bg-navy-mesh" aria-labelledby="why-zeus-emergency-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="why-zeus-emergency-heading"
            className="text-3xl lg:text-4xl font-bold text-white leading-tight text-center mb-12"
          >
            Why Eastside Homeowners Call Zeus First
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Timer, stat: "ASAP", label: "Emergency dispatch" },
              { icon: Wrench, stat: "1 visit", label: "Most repairs done same night" },
              { icon: ShieldCheck, stat: "Warranty", label: "On the parts we install" },
              { icon: MapPin, stat: "Local", label: "Kirkland-based, Eastside-focused" },
            ].map((item) => (
              <div key={item.label} className="card-glass p-6 text-center">
                <span className="icon-tile-dark mx-auto mb-4 flex" aria-hidden="true"><item.icon size={20} /></span>
                <div className="text-gold font-extrabold text-2xl lg:text-3xl tracking-tight">{item.stat}</div>
                <div className="text-white/65 text-sm mt-1.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ */}
      <section className="py-16 lg:py-24 bg-offwhite" aria-labelledby="faq-emergency-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3 text-center">Got Questions?</p>
          <h2
            id="faq-emergency-heading"
            className="text-3xl lg:text-4xl font-bold text-navy leading-tight text-center mb-10"
          >
            Emergency Repair — Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {EMERGENCY_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200/80 bg-white open:border-gold/40 open:shadow-[0_12px_32px_-18px_rgba(13,22,34,0.25)] transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5 cursor-pointer list-none font-semibold text-navy text-base lg:text-lg [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-navy transition-all duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-navy-deep" aria-hidden="true">
                    <Plus size={16} strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="px-5 sm:px-6 pb-6 text-slate-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA */}
      <CtaBand
        id="emergency-cta"
        title="Garage Door Emergency? Don't Wait."
        body="Zeus dispatches same-night Sunday through Thursday. One call, one visit, done."
        callLabel="Call 425-448-6443 Now"
        surface="white"
      />
      </main>
    </>
  );
}
