import { motion } from "framer-motion";
import { PhoneCall, Truck, CheckCircle2, Phone } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: PhoneCall,
    title: "Call or Request Online",
    body: "Call 425-448-6443 or fill out the quote form. Our dispatch team calls you back within the hour to schedule.",
  },
  {
    number: "02",
    icon: Truck,
    title: "Technician Comes to You",
    body: "We arrive same day in most cases. Our tech inspects the full system and gives you a flat-rate price — no surprises.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Fixed — Backed by Warranty",
    body: "Most repairs are done in one visit. Every job is covered by our 5-year parts & labor warranty.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-offwhite py-20 lg:py-28" aria-labelledby="how-it-works-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Simple Process</p>
          <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
            How It Works
          </h2>
          <p className="text-slate-600 text-lg mt-4 max-w-md mx-auto">
            From first call to finished repair — here's what to expect.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-[52px] left-[16%] right-[16%] border-t-2 border-dashed border-gold/35" aria-hidden="true" />
        <ol className="relative grid md:grid-cols-3 gap-5">

          {STEPS.map((step, i) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card relative p-7 lg:p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="icon-tile h-12 w-12" aria-hidden="true">
                  <step.icon size={22} />
                </span>
                <span className="text-4xl font-extrabold tracking-tight text-slate-200 tabular-nums" aria-hidden="true">
                  {step.number}
                </span>
              </div>
              <h3 className="text-navy font-bold text-xl mb-2">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.body}</p>
            </motion.li>
          ))}
        </ol>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a href="tel:+14254486443" className="btn btn-navy btn-lg">
            <Phone size={18} className="text-gold" aria-hidden="true" /> Call Now — Same-Day Available
          </a>
        </motion.div>
      </div>
    </section>
  );
}
