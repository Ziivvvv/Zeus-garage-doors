import { Link } from "react-router-dom";
import { Gift, Medal, ArrowRight } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-10 bg-navy-deep border-b border-white/[0.06] flex items-center justify-center px-4 overflow-hidden">
      <div className="flex items-center gap-4 text-white/80 text-[13px]">

        {/* Offer 1 — always visible */}
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Gift size={14} className="text-gold shrink-0" aria-hidden="true" />
          <span>
            First-time customers <strong className="font-semibold text-gold-light">10% off</strong>
          </span>
        </span>

        {/* Offer 2 — tablet+ */}
        <span className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
          <span className="h-1 w-1 rounded-full bg-white/25 mr-2.5" aria-hidden="true" />
          <Medal size={14} className="text-gold shrink-0" aria-hidden="true" />
          <span>
            Veterans &amp; seniors <strong className="font-semibold text-gold-light">12.5% off</strong>
          </span>
        </span>

        {/* Emergency — desktop */}
        <span className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
          <span className="h-1 w-1 rounded-full bg-white/25 mr-2.5" aria-hidden="true" />
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" aria-hidden="true" />
          <span className="text-white/90 font-medium">Night emergency dispatch Sun–Thu</span>
        </span>

        <Link
          to="/quote"
          className="inline-flex items-center gap-1 font-semibold text-gold-light hover:text-white transition-colors whitespace-nowrap"
          aria-label="Claim special offer"
        >
          Claim offer <ArrowRight size={13} aria-hidden="true" />
        </Link>

      </div>
    </div>
  );
}
