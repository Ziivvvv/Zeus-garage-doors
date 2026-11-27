import SEOHead from "@/components/SEOHead";
import QuoteForm from "@/components/QuoteForm";
import HeroCarousel from "@/components/HeroCarousel";
import AuthorityBar from "@/components/AuthorityBar";
import CommunitiesGrid from "@/components/CommunitiesGrid";
import TrustMarquee from "@/components/TrustMarquee";
import ServicesGrid from "@/components/ServicesGrid";
import SpecialtyServices from "@/components/SpecialtyServices";
import FAQAccordion, { GENERAL_FAQS, UNIVERSAL_FAQS } from "@/components/FAQAccordion";
import VoiceSnippets from "@/components/VoiceSnippets";
import BlogPreview from "@/components/BlogPreview";
import CTASection from "@/components/CTASection";
import HowItWorks from "@/components/HowItWorks";
import GuaranteeSection from "@/components/GuaranteeSection";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import RecentWork from "@/components/RecentWork";
import Reviews from "@/components/Reviews";
import { Check, Gift, Medal } from "lucide-react";
import type { FAQItem } from "@/components/SEOHead";

// High-value "People Also Ask" / voice-search FAQ pairs injected into
// the FAQPage JSON-LD schema only — not rendered in the visible accordion.
const HOME_SCHEMA_FAQS: FAQItem[] = [
  // ── 24/7 Emergency cluster
  {
    question: "Is there emergency garage door repair service in Kirkland WA?",
    answer:
      "Yes. Zeus Garage Doors provides same-day emergency garage door repair in Kirkland, WA. We dispatch a certified technician for broken springs, off-track doors, stuck doors, and snapped cables. We are available Sunday–Thursday 6:00 AM–10:00 PM (PT) and Friday 6:00 AM–6:00 PM (PT). Call 425-448-6443.",
  },
  {
    question: "Who do I call for emergency garage door repair near me in Washington?",
    answer:
      "Call Zeus Garage Doors at 425-448-6443 for emergency garage door repair across Seattle, the Eastside, and South Snohomish County — Kirkland, Bellevue, Redmond, Mercer Island, Renton, Issaquah, Shoreline, Bothell, Kenmore, Woodinville, Lynnwood, Mill Creek, and Mountlake Terrace. Same-day dispatch, Sunday through Friday.",
  },
  {
    question: "Can a garage door be fixed the same day in Kirkland WA?",
    answer:
      "Yes. Zeus Garage Doors offers same-day garage door repair in Kirkland, WA for most issues including broken springs, off-track doors, snapped cables, and opener failures. We stock parts on every truck to complete most repairs in a single visit.",
  },
  {
    question: "Do you offer emergency garage door repair on the Eastside?",
    answer:
      "Yes, we provide same-day and emergency garage door repair services across Kirkland, Bellevue, and Redmond for off-track doors, broken cables, and snapped springs.",
  },
  // ── Broken spring cluster
  {
    question: "How much does broken garage door spring replacement cost in Washington state?",
    answer:
      "Broken garage door spring replacement cost in Washington state depends on the spring type (torsion or extension), door weight, and number of springs replaced. Zeus Garage Doors provides flat-rate pricing confirmed after an in-person assessment — we do not give phone quotes.",
  },
  {
    question: "How long does it take to replace a broken garage door spring?",
    answer:
      "A professional garage door spring replacement typically takes 45 to 90 minutes. Zeus Garage Doors technicians carry torsion and extension springs in multiple sizes on every truck, so most Kirkland and Eastside spring replacements are completed in a single same-day visit.",
  },
  {
    question: "What happens if a garage door spring breaks?",
    answer:
      "When a garage door spring breaks, the door becomes extremely heavy and unsafe to operate manually. The opener may also be damaged if you continue using it. Stop using the door immediately and call Zeus Garage Doors at 425-448-6443 for same-day spring replacement in Kirkland and the Eastside.",
  },
  // ── General PAA
  {
    question: "How much does it cost to fix a broken garage door spring in Kirkland?",
    answer:
      "The cost to replace a garage door spring in Kirkland depends on the door's weight and spring type. Zeus Garage Doors provides flat-rate pricing confirmed on-site after an in-person assessment, with same-day service.",
  },
  {
    question: "Why is my garage door opening by itself?",
    answer:
      "A garage door opening by itself is typically caused by a short circuit in the opener's logic board, a misaligned safety sensor, or a neighbor's remote on the same frequency. Our technicians can diagnose and reset the system quickly.",
  },
];

export default function Index() {
  return (
    <main id="main-content" className="pt-16">
      <ExitIntentPopup />
      <SEOHead
        title="Zeus Garage Doors | Washington State's Trusted Experts"
        description="Expert garage door repair and installation across Washington State. Fast, reliable service from the pros at Zeus Garage Doors. Get a free quote today!"
        canonical="/"
        pageType="home"
        faqs={[...HOME_SCHEMA_FAQS, ...GENERAL_FAQS, ...UNIVERSAL_FAQS]}
      />
      <HeroCarousel />

      {/* ── Inline Quote Section — visible immediately below the hero ── */}
      <section className="relative bg-navy-mesh py-20 lg:py-24" aria-labelledby="home-quote-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">

            {/* Left — value proposition */}
            <div className="text-white">
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-4">
                Free Estimate — No Obligation
              </p>
              <h2 id="home-quote-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] mb-5">
                Get a Free Quote Today
              </h2>
              <p className="text-white/70 text-base lg:text-lg mb-8 max-w-xl">
                Looking for garage door repair near me in Seattle or the Eastside? Fill in your details and our dispatch team will call you back fast — same-day service across the entire Eastside. Night emergency dispatch available Sunday through Thursday.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Night emergency dispatch (Sun–Thur) — urgent after-hours repairs",
                  "Licensed & insured technicians on every job",
                  "5-year warranty on all parts & labor — strongest in the area",
                  "Transparent flat-rate pricing — no surprise fees",
                  "Parts stocked on every truck for one-visit fixes",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-white/80">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-gold/15 ring-1 ring-inset ring-gold/40 flex items-center justify-center" aria-hidden="true">
                      <Check size={12} strokeWidth={3} className="text-gold" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                <div className="card-glass flex items-center gap-3 p-4">
                  <span className="icon-tile-dark h-10 w-10" aria-hidden="true"><Gift size={18} /></span>
                  <p className="text-sm text-white/75 leading-snug">
                    <strong className="block text-white text-base">10% off</strong>
                    first-time customers (mention at booking)
                  </p>
                </div>
                <div className="card-glass flex items-center gap-3 p-4">
                  <span className="icon-tile-dark h-10 w-10" aria-hidden="true"><Medal size={18} /></span>
                  <p className="text-sm text-white/75 leading-snug">
                    <strong className="block text-white text-base">12.5% off</strong>
                    veterans &amp; seniors (Zeus honors those who served)
                  </p>
                </div>
              </div>
            </div>

            {/* Right — elevated form card */}
            <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
              <h3 className="text-xl font-bold text-navy mb-1">
                Request Your Free Quote
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                We'll call you back promptly during business hours.
              </p>
              <QuoteForm />
            </div>

          </div>
        </div>
      </section>

      <AuthorityBar />
      <ServicesGrid />
      <RecentWork />
      <Reviews />
      <HowItWorks />
      <GuaranteeSection />
      <TrustMarquee />
      <CommunitiesGrid />
      <SpecialtyServices />
      <VoiceSnippets />
      <FAQAccordion
        items={[...GENERAL_FAQS, ...UNIVERSAL_FAQS]}
        title="Garage Door Repair — Frequently Asked Questions"
        subtitle="Real answers for Eastside homeowners about repair costs, timelines, and when to call us."
        injectSchema={false}
      />
      <BlogPreview />
      <CTASection />
    </main>
  );
}
