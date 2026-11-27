import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import blog1 from "@/assets/blog-1.webp";
import blog2 from "@/assets/blog-2-liftmaster.webp";
import blog3 from "@/assets/blog-3.webp";

const posts = [
  {
    slug: "garage-door-opens-by-itself",
    title: "Why Is My Garage Door Opening by Itself?",
    excerpt: "Learn the top reasons why your garage door might be opening on its own and how to fix it fast.",
    image: blog1,
    date: "Mar 23, 2026",
  },
  {
    slug: "spring-replacement-cost-factors",
    title: "Factors That Affect Spring Replacement Costs",
    excerpt: "Understanding what goes into a spring repair quote without the hidden surprises.",
    image: blog2,
    date: "Mar 24, 2026",
  },
  {
    slug: "best-garage-door-opener-pnw",
    title: "LiftMaster vs. Genie: Best Opener for PNW",
    excerpt: "A comparison of the top opener brands and which one handles Washington humidity the best.",
    image: blog3,
    date: "Mar 25, 2026",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function BlogPreview() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="blog-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Resources</p>
            <h2 id="blog-preview-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">Recent Articles</h2>
          </div>
          <Link to="/blog" className="btn btn-outline self-start sm:self-auto">
            View all articles <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6"
        >
          {posts.map((p) => (
            <motion.div key={p.slug} variants={item}>
              <Link to={`/blog/${p.slug}`} className="card card-hover group flex flex-col h-full overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img src={p.image} alt={p.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-3">
                    <CalendarDays size={14} aria-hidden="true" /> {p.date}
                  </p>
                  <h3 className="text-lg font-bold text-navy leading-snug mb-2 group-hover:text-gold-ink transition-colors">{p.title}</h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed line-clamp-3 flex-1">{p.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-navy">
                    Read article <ArrowRight size={15} className="text-gold-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
