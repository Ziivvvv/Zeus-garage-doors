import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";

/**
 * The dark header at the top of every inner page — one look site-wide.
 * Breadcrumbs here are visual only; the BreadcrumbList schema comes from SEOHead.
 */
interface PageHeroProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  /** 40–60 word direct answer, shown in a glass "Quick Answer" card */
  quickAnswer?: ReactNode;
  breadcrumbs?: { name: string; url: string }[];
  /** Buttons/extras under the text. Pass `defaultActions` for the standard Call + Quote pair */
  children?: ReactNode;
  defaultActions?: boolean;
  align?: "left" | "center";
  /** Extra bottom space so the next section's card can overlap the hero */
  overlap?: boolean;
}

export function HeroActions({ quoteLabel = "Get a Free Quote", quoteTo = "/quote" }: { quoteLabel?: string; quoteTo?: string }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a href="tel:+14254486443" className="btn btn-gold btn-lg" aria-label="Call Zeus Garage Doors at 425-448-6443">
        <Phone size={18} aria-hidden="true" /> Call 425-448-6443
      </a>
      <Link to={quoteTo} className="btn btn-glass btn-lg">
        {quoteLabel} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function PageHero({
  title,
  eyebrow,
  lead,
  quickAnswer,
  breadcrumbs,
  children,
  defaultActions = false,
  align = "left",
  overlap = false,
}: PageHeroProps) {
  const centered = align === "center";
  return (
    <section className={`relative overflow-hidden bg-navy-mesh pt-28 lg:pt-36 ${overlap ? "pb-36 lg:pb-44" : "pb-16 lg:pb-24"}`}>
      {/* Faint gold grid, fading out from the top right */}
      <div
        className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={`mb-6 ${centered ? "flex justify-center" : ""}`}>
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/55">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight size={14} className="text-white/30" aria-hidden="true" />}
                  {i === breadcrumbs.length - 1 ? (
                    <span className="text-white/90 font-medium" aria-current="page">{crumb.name}</span>
                  ) : (
                    <Link to={crumb.url} className="hover:text-white transition-colors">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={`animate-fade-up max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
          {eyebrow && (
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] mb-4">{eyebrow}</p>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-[-0.035em]">
            {title}
          </h1>
          {lead && (typeof lead === "string" ? (
            <p className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed">{lead}</p>
          ) : (
            <div className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed">{lead}</div>
          ))}
          {quickAnswer && (
            <div className="card-glass mt-8 px-6 py-5 text-left" role="note" aria-label="Quick answer">
              <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-2">Quick Answer</p>
              <p className="text-white/90 leading-relaxed text-base">{quickAnswer}</p>
            </div>
          )}
          {(children || defaultActions) && (
            <div className={`mt-8 ${centered ? "flex justify-center" : ""}`}>
              {children ?? <HeroActions />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
