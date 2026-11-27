import { motion } from "framer-motion";
import { Check, Gift, Medal, Phone } from "lucide-react";
import QuoteForm from "./QuoteForm";

const POINTS = [
  "Night emergency dispatch Sun–Thur — urgent after-hours repairs",
  "26-point safety inspection on every visit",
  "Professional service warranty on spring replacements",
  "Licensed & insured in Washington state",
  "Honest upfront pricing — confirmed on-site",
];

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-offwhite" aria-labelledby="cta-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-mesh px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-4">Get Started</p>
              <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] mb-6">
                Request Your Free Estimate Today
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Searching for garage door repair near me in Seattle or the Eastside? Our certified technicians respond fast — most repairs are completed same-day with upfront, flat-rate pricing and no surprises.
              </p>
              <ul className="space-y-3.5">
                {POINTS.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] text-white/80">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-gold/15 ring-1 ring-inset ring-gold/40 flex items-center justify-center" aria-hidden="true">
                      <Check size={12} strokeWidth={3} className="text-gold" />
                    </span>
                    {t}
                  </li>
                ))}
                <li className="flex items-start gap-3 text-[15px] text-white/80">
                  <Gift size={20} className="text-gold shrink-0" aria-hidden="true" />
                  10% off for first-time customers
                </li>
                <li className="flex items-start gap-3 text-[15px] text-white/80">
                  <Medal size={20} className="text-gold shrink-0" aria-hidden="true" />
                  12.5% off for veterans &amp; seniors
                </li>
              </ul>
              <a href="tel:+14254486443" className="btn btn-glass mt-8">
                <Phone size={17} className="text-gold" aria-hidden="true" /> Or call 425-448-6443
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)]"
            >
              <h3 className="text-xl font-bold text-navy mb-1">Request Your Free Quote</h3>
              <p className="text-slate-500 text-sm mb-6">We'll call you back promptly during business hours.</p>
              <QuoteForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
