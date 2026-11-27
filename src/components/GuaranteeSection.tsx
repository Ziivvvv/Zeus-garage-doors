import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeDollarSign, Ban, RotateCcw, ShieldCheck } from "lucide-react";

const POINTS = [
  { icon: ShieldCheck, title: "Warranty on Parts", body: "The parts we install are covered by our warranty — your technician explains the coverage for your job." },
  { icon: BadgeDollarSign, title: "Flat-Rate Price Before We Start", body: "You approve the price before we touch anything. What we quote is what you pay." },
  { icon: RotateCcw, title: "We Come Back If You're Not Happy", body: "Not satisfied with the result? We return and make it right. No arguments, no hassle." },
  { icon: Ban, title: "No Diagnostic Fees", body: "Our technician assesses your door and quotes the repair at no charge. You only pay if we fix it." },
];

export default function GuaranteeSection() {
  return (
    <section className="bg-navy-mesh py-20 lg:py-28" aria-labelledby="guarantee-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Our Promise</p>
          <h2 id="guarantee-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
            The Zeus Guarantee
          </h2>
          <p className="text-white/65 text-lg mt-4 max-w-lg mx-auto">
            Every job. Every time. No fine print.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-12">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
              className="card-glass p-6 lg:p-7 transition-colors hover:bg-white/[0.08]"
            >
              <span className="icon-tile-dark mb-5" aria-hidden="true">
                <p.icon size={20} />
              </span>
              <h3 className="text-white font-bold text-lg leading-snug mb-2">{p.title}</h3>
              <p className="text-white/65 text-[15px] leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          className="text-center"
        >
          <Link to="/quote" className="btn btn-gold btn-lg">
            Get a Free Quote — No Obligation <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
