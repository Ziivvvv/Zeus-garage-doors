import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Wrench, Cable, AlertTriangle, Zap, ShieldCheck, Home, ArrowRight, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Garage Door Spring Repair",
    desc: "When a torsion or extension spring breaks, your garage door won't open safely. Zeus Garage Doors replaces broken garage door springs same-day across Kirkland, Bellevue, and the Eastside. We stock high-cycle springs for all door sizes, include a professional service warranty on every part, and restore full operation in a single visit.",
    path: "/services/spring-replacement",
  },
  {
    icon: Zap,
    title: "Garage Door Opener Replacement",
    desc: "If your garage door opener is grinding, slow, or unresponsive, it may need repair or full replacement. Zeus Garage Doors installs and repairs LiftMaster, Chamberlain, and Genie openers — including smart Wi-Fi models — across the Eastside. Our licensed technicians diagnose the problem, provide honest pricing, and complete most opener jobs the same day.",
    path: "/services/opener-repair",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Garage Door Repair",
    desc: "A stuck, jammed, or fallen garage door is a safety hazard that needs immediate attention. Zeus Garage Doors provides emergency repair service across Kirkland, Bellevue, Redmond, and the greater Eastside, Sunday through Friday. We dispatch a certified technician promptly — most emergency repairs, including off-track doors and broken cables, are completed the same day.",
    path: "/services/off-track-repair",
  },
  {
    icon: Home,
    title: "New Garage Door Installation",
    desc: "Replacing your old garage door is one of the highest-ROI home improvements you can make. Zeus Garage Doors installs modern steel, wood, carriage-style, and insulated glass doors across Kirkland, Bellevue, Redmond, and the Eastside. Our certified installers handle full removal, new door fitting, and opener integration in a single, hassle-free appointment.",
    path: "/services/new-installation",
  },
  {
    icon: ShieldCheck,
    title: "Garage Door Maintenance & Tune-Up",
    desc: "A professional garage door tune-up extends the life of your springs, cables, and opener while preventing costly emergency repairs. Zeus Garage Doors performs a comprehensive 21-point safety inspection, lubrication of all moving parts, and precision balance adjustment. Flat-rate maintenance pricing for Eastside homeowners in Kirkland, Bellevue, Redmond, Bothell, and surrounding communities.",
    path: "/services/garage-door-tune-up",
  },
  {
    icon: Cable,
    title: "Garage Door Cable & Track Repair",
    desc: "Snapped lift cables or a door jumping off its tracks creates an immediate safety risk and prevents normal operation. Zeus Garage Doors provides fast, same-day cable and track repair across Kirkland, Redmond, Bothell, and the greater Eastside. Our technicians realign tracks, replace frayed or broken cables, and restore smooth, balanced door movement on the first visit.",
    path: "/services/cable-replacement",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const STATS = [
  { value: "Same-Day", label: "Parts & Labor", sub: "Fully stocked truck every call" },
  { value: "100%", label: "Satisfaction Guarantee", sub: "We'll make it right, every time" },
  { value: "Same Day", label: "Emergency Response", sub: "Sunday – Friday availability" },
  { value: "14 Cities", label: "Service Area", sub: "Kirkland, Bellevue, Seattle & more" },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 lg:py-28 bg-offwhite" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12 lg:mb-14"
        >
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Our Services</p>
          <h2 id="services-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
            Garage Door Services for Every Need
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
            Broken spring at midnight Sunday through Thursday? Door off-track? Opener grinding? Zeus Garage Doors dispatches a certified technician to your Eastside home the same day — with night emergency service available Sun–Thur.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((s) => (
            <motion.div key={s.title} variants={item}>
              <Link
                to={s.path}
                className="card card-hover group flex flex-col p-7 h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="icon-tile h-12 w-12 transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep group-hover:ring-gold" aria-hidden="true">
                    <s.icon size={22} />
                  </span>
                  <ArrowUpRight size={20} className="text-slate-300 transition-all duration-300 group-hover:text-gold-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3 leading-snug">{s.title}</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed flex-1">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  Learn more <ArrowRight size={15} className="text-gold-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Link to="/services" className="btn btn-outline">
            View all garage door services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* ── Trust Stats Strip */}
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl bg-navy-mesh ring-1 ring-navy/10"
        >
          {STATS.map((stat, i) => (
            <li
              key={stat.label}
              className={`p-6 lg:p-8 text-center border-white/[0.08] ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
            >
              <p className="text-2xl lg:text-3xl font-extrabold text-gold leading-none tracking-tight">
                {stat.value}
              </p>
              <p className="text-[15px] font-semibold text-white mt-3">{stat.label}</p>
              <p className="text-[13px] text-white/60 mt-1">{stat.sub}</p>
            </li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
