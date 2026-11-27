import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";

const BASE = "/images/services/real-photos/";

// Real Zeus jobs (same photos as the gallery) — no stock images
const PROJECTS = [
  { src: "full-view-glass-garage-door-kirkland-wa.webp", w: 600, h: 800, title: "Full-view glass door", city: "Kirkland, WA", alt: "Full-view glass garage door installation in Kirkland, WA" },
  { src: "modern-glass-garage-door-installation-kirkland-wa.webp", w: 1067, h: 800, title: "Modern glass-panel door", city: "Kirkland, WA", alt: "Modern glass garage door installation in Kirkland, WA" },
  { src: "carriage-style-garage-door-kirkland-wa.webp", w: 600, h: 800, title: "Carriage-style door", city: "Kirkland, WA", alt: "Carriage-style garage door installed in Kirkland, WA" },
  { src: "custom-wood-garage-door-kirkland-wa.webp", w: 450, h: 800, title: "Custom wood door", city: "Kirkland, WA", alt: "Custom wood garage door installed in Kirkland, WA" },
  { src: "new-garage-door-installation-redmond-wa.webp", w: 1067, h: 800, title: "Double-car door", city: "Redmond, WA", alt: "New garage door installation in Redmond, WA" },
  { src: "white-craftsman-garage-door-bellevue-wa.webp", w: 600, h: 800, title: "White craftsman door", city: "Bellevue, WA", alt: "White craftsman garage door installed in Bellevue, WA" },
  { src: "charcoal-garage-door-installation-kirkland-wa.webp", w: 600, h: 800, title: "Charcoal steel door", city: "Kirkland, WA", alt: "Charcoal garage door installation in Kirkland, WA" },
  { src: "blue-craftsman-garage-door-kirkland-wa.webp", w: 1067, h: 800, title: "Blue craftsman door", city: "Kirkland, WA", alt: "Blue craftsman garage door in Kirkland, WA" },
];

export default function RecentWork() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden" aria-labelledby="recent-work-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-3">Recent Work</p>
            <h2 id="recent-work-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.1]">
              Real doors. Real Eastside homes.
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Photos from real Zeus projects in Kirkland, Bellevue and Redmond — no stock images.
            </p>
          </div>
          <Link to="/gallery" className="btn btn-outline shrink-0 self-start sm:self-auto">
            View full gallery <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Phones: swipeable row. Desktop: 4 × 2 grid */}
      <ul className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:max-w-7xl lg:mx-auto lg:px-8">
        {PROJECTS.map((p) => (
          <li key={p.src} className="snap-start shrink-0 w-[72%] sm:w-[42%] lg:w-auto">
            <Link
              to="/gallery"
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100"
            >
              <img
                src={BASE + p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-white font-semibold leading-tight">{p.title}</p>
                <p className="mt-1 flex items-center gap-1 text-[13px] text-white/75">
                  <MapPin size={13} className="text-gold" aria-hidden="true" /> {p.city}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
