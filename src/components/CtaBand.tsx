import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";

/** The closing call-to-action panel used at the bottom of inner pages — one look site-wide. */
interface CtaBandProps {
  id: string;
  title: ReactNode;
  body?: ReactNode;
  callLabel?: ReactNode;
  linkTo?: string;
  linkLabel?: ReactNode;
  /** Background of the section around the panel */
  surface?: "offwhite" | "white";
}

export default function CtaBand({
  id,
  title,
  body,
  callLabel = "Call 425-448-6443",
  linkTo = "/quote",
  linkLabel = "Get a Free Quote",
  surface = "offwhite",
}: CtaBandProps) {
  return (
    <section className={`py-16 lg:py-24 ${surface === "white" ? "bg-white" : "bg-offwhite"}`} aria-labelledby={id}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-mesh px-6 py-12 sm:px-12 lg:py-16 text-center">
          <h2 id={id} className="text-3xl lg:text-5xl font-bold text-white leading-[1.1] mb-5 max-w-3xl mx-auto">
            {title}
          </h2>
          {body && <p className="text-white/70 text-lg mb-9 max-w-2xl mx-auto">{body}</p>}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+14254486443" className="btn btn-gold btn-lg" aria-label="Call Zeus Garage Doors at 425-448-6443">
              <Phone size={18} aria-hidden="true" /> {callLabel}
            </a>
            <Link to={linkTo} className="btn btn-glass btn-lg">
              {linkLabel} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
