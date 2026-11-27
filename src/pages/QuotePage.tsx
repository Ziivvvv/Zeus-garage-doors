import SEOHead from "@/components/SEOHead";
import MultiStepQuoteForm from "@/components/MultiStepQuoteForm";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, Wrench, MapPin, Clock, DollarSign } from "lucide-react";
import PageHero from "@/components/PageHero";

export default function QuotePage() {
  return (
    <>
      <SEOHead
        title="Get a Free Garage Door Repair Quote | Zeus WA"
        description="Get a free garage door repair or installation estimate from Zeus Garage Doors. Same-day service across Kirkland, Bellevue, Redmond, and the Eastside."
        canonical="/quote"
        pageType="contact"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Get a Quote", url: "/quote" },
        ]}
      />

      <main id="main-content">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <PageHero
        align="center"
        overlap
        eyebrow="Free Estimate — No Obligation"
        title="Get Your Free Quote Today"
        lead="Fill out the form below and our dispatch team will call you back promptly during business hours (Sunday–Friday)."
      />

      {/* ── FORM CARD ─────────────────────────────────────────────────────── */}
      <section className="relative z-10 -mt-28 lg:-mt-32 pb-16 lg:pb-20 px-4 sm:px-6">
        <div className="max-w-xl mx-auto">
          <div
            className="animate-fade-up card rounded-3xl p-6 sm:p-8 shadow-[0_40px_100px_-40px_rgba(13,22,34,0.55)]"
            style={{ animationDelay: "0.2s" }}
          >
            <MultiStepQuoteForm />
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-slate-600">
            {["Free on-site assessment", "Flat-rate price before work", "5-year parts & labor warranty"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check size={15} strokeWidth={3} className="text-gold-ink" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── WHY GET A QUOTE ───────────────────────────────────────────────── */}
      <section className="bg-offwhite py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Transparent Pricing</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-5">
                Why We Quote On-Site — Not Over the Phone
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Garage door repair pricing is not one-size-fits-all. The cost of a garage door spring replacement depends on the exact weight of your door, the spring type (torsion vs. extension), and whether the lift cables and bearing plates need attention at the same time. A phone quote for "a spring replacement" can easily be $80 off in either direction once a technician actually sees your system.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                At Zeus Garage Doors, our technician inspects the full system on-site, weighs the door if necessary, and presents you with a flat-rate price before any work begins. You are never committed. If you decide not to proceed, there is no pressure and no charge for the diagnostic visit.
              </p>
              <p className="text-slate-600 leading-relaxed">
                This approach protects you from the bait-and-switch pricing that is unfortunately common in the garage door industry. We believe you deserve to know the full cost before we pick up a single tool.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { icon: ShieldCheck, heading: "Flat-Rate Pricing Confirmed On-Site", body: "Your technician presents the full repair price before any work begins. No surprise fees, no upsells added at the last minute." },
                { icon: DollarSign, heading: "No Obligation If You Decline", body: "If the price doesn't work for you, there is no charge. We'd rather earn your trust than pressure you into a sale." },
                { icon: Wrench, heading: "Parts-on-Truck Guarantee", body: "We stock torsion and extension springs, cables, rollers, and common opener parts on every truck so most repairs are completed the same day." },
                { icon: Clock, heading: "Same-Day Availability", body: "Garage door repair near me requests received before noon on business days are typically scheduled for the same afternoon across the Eastside." },
              ].map(({ icon: Icon, heading, body }) => (
                <div key={heading} className="card flex gap-4 p-5">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="font-bold text-navy mb-1">{heading}</p>
                    <p className="text-slate-600 text-[15px] leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES WE QUOTE ─────────────────────────────────────────────── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Services</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
              Garage Door Services We Quote — Seattle to the Eastside
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl">
              Zeus Garage Doors provides free, no-obligation estimates for all residential garage door repair and installation services. Submit the form above and we'll call you back to schedule a same-day assessment.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Spring Replacement", href: "/services/spring-replacement", desc: "Broken torsion or extension spring? We quote on-site after weighing your door and inspecting the full system." },
              { title: "Opener Repair & Install", href: "/services/opener-repair", desc: "LiftMaster, Genie, and Chamberlain motor repair, logic board replacement, or a full new smart-home opener installation." },
              { title: "Cable Replacement", href: "/services/cable-replacement", desc: "Frayed or snapped lift cables need immediate replacement before the door becomes unsafe to operate." },
              { title: "Off-Track Emergency Repair", href: "/services/off-track-repair", desc: "An off-track door is a safety emergency. We prioritize these calls for same-day dispatch across all service areas." },
              { title: "Panel Replacement", href: "/services/panel-replacement", desc: "We source matching replacement panels for all major brands including Amarr, Clopay, and Wayne Dalton." },
              { title: "New Door Installation", href: "/services/new-installation", desc: "A full new door install includes free design consultation, old door removal, track installation, and opener integration." },
            ].map(({ title, href, desc }) => (
              <Link key={href} to={href} className="card card-hover group flex flex-col p-6">
                <p className="font-bold text-navy text-lg group-hover:text-gold-ink transition-colors mb-2">{title}</p>
                <p className="text-slate-600 text-[15px] leading-relaxed mb-5 flex-1">{desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  Learn more <ArrowRight size={15} className="text-gold-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ──────────────────────────────────────────────────── */}
      <section className="bg-navy-mesh py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Coverage</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-5">
              Free Quotes Across King & Snohomish Counties
            </h2>
            <p className="text-white/70 text-lg mb-7">
              We provide free, same-day garage door repair quotes across the entire Seattle metro and Eastside. Our Kirkland-based technicians dispatch to Seattle, Bellevue, Redmond, Mercer Island, Renton, Issaquah, Shoreline, Bothell, Kenmore, Woodinville, Lynnwood, Mill Creek, and Mountlake Terrace. If you are searching for garage door repair near me in King or Snohomish County, we almost certainly serve your neighborhood.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Seattle", href: "/locations/seattle-wa" },
                { name: "Kirkland", href: "/locations/kirkland-wa" },
                { name: "Bellevue", href: "/locations/bellevue-wa" },
                { name: "Redmond", href: "/locations/redmond-wa" },
                { name: "Bothell", href: "/locations/bothell-wa" },
                { name: "Woodinville", href: "/locations/woodinville-wa" },
                { name: "Kenmore", href: "/locations/kenmore-wa" },
                { name: "Lynnwood", href: "/locations/lynnwood-wa" },
                { name: "Mercer Island", href: "/locations/mercer-island-wa" },
                { name: "Issaquah", href: "/locations/issaquah-wa" },
                { name: "Renton", href: "/locations/renton-wa" },
                { name: "Shoreline", href: "/locations/shoreline-wa" },
                { name: "Mill Creek", href: "/locations/mill-creek-wa" },
                { name: "Mountlake Terrace", href: "/locations/mountlake-terrace-wa" },
              ].map(({ name, href }) => (
                <Link key={href} to={href} className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 bg-white/[0.06] ring-1 ring-inset ring-white/15 hover:bg-gold hover:text-navy-deep hover:ring-gold rounded-full px-3.5 py-2 transition-colors">
                  <MapPin size={13} aria-hidden="true" />
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUOTE FAQ ─────────────────────────────────────────────────────── */}
      <section className="bg-offwhite py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Questions</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-8">Quote & Pricing FAQ</h2>
          <div className="grid gap-4">
            {[
              { q: "How long does it take to get a quote?", a: "After you submit the form, our dispatch team will call you back during business hours — typically within one hour. We'll ask a few quick questions about the issue and schedule your on-site assessment at the earliest available time, often the same day." },
              { q: "Is the on-site assessment free?", a: "Yes. Zeus Garage Doors provides free on-site inspections and written flat-rate quotes. There is absolutely no charge if you choose not to proceed with the repair after receiving your quote." },
              { q: "Do you offer discounts?", a: "Yes. We offer 10% off for first-time customers (mention at time of booking) and 12.5% off for veterans and seniors. Discounts apply to the labor portion of the repair and cannot be combined." },
              { q: "What payment methods do you accept?", a: "We accept all major credit and debit cards, cash, and check. Payment is collected at the time of service after the repair is complete and you're satisfied with the work." },
            ].map(({ q, a }, i) => (
              <div key={i} className="card p-6">
                <h3 className="font-bold text-navy text-lg leading-snug mb-2">{q}</h3>
                <p className="text-slate-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>
    </>
  );
}
