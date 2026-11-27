import { Star, ArrowUpRight } from "lucide-react";
import { REVIEWS, GOOGLE_REVIEWS_URL } from "@/data/trust";

/**
 * Real Google reviews — renders nothing until reviews are added to src/data/trust.ts.
 * Reviews are shown as plain quotes only: no AggregateRating schema for self-hosted reviews
 * (Google ignores self-serving review markup for local businesses).
 */
export default function Reviews() {
  if (REVIEWS.length === 0) return null;
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Reviews</p>
            <h2 id="reviews-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
              What Eastside Homeowners Say
            </h2>
          </div>
          {GOOGLE_REVIEWS_URL && (
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline self-start sm:self-auto">
              Read our Google reviews <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <figure key={i} className="card p-7 flex flex-col">
              <div className="flex gap-0.5 text-gold mb-4" aria-label={`${r.rating} out of 5 stars`} role="img">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} size={18} className={s < r.rating ? "fill-current" : "opacity-25"} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-slate-700 leading-relaxed flex-1">“{r.text}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-navy">{r.author}</span>
                <span className="text-slate-500"> · {r.city} · {r.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
