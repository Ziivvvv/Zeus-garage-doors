import { Link } from "react-router-dom";
import { ArrowRight, Home, Phone } from "lucide-react";
import SEOHead from "@/components/SEOHead";

const POPULAR = [
  { label: "All garage door services", href: "/services" },
  { label: "Emergency repair", href: "/emergency-garage-door-repair" },
  { label: "Cities we serve", href: "/service-area" },
  { label: "Get a free quote", href: "/quote" },
];

const NotFound = () => {
  return (
    <>
    <SEOHead
      title="Page Not Found | Zeus Garage Doors"
      description="The page you requested could not be found."
      pageType="about"
      noIndex={true}
    />
    <main id="main-content" className="relative flex min-h-[80vh] items-center justify-center bg-navy-mesh px-4 pt-28 pb-20">
      <div className="text-center max-w-xl">
        <p className="eyebrow font-semibold text-xs uppercase tracking-[0.18em] mb-4">404 — Page Not Found</p>
        <h1 className="mb-4 text-5xl sm:text-6xl font-extrabold tracking-[-0.035em] text-white">Oops.</h1>
        <p className="mb-9 text-lg text-white/70 max-w-sm mx-auto">
          That page doesn't exist. Let's get your garage door fixed instead.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn btn-gold btn-lg">
            <Home size={18} aria-hidden="true" /> Back to Home
          </Link>
          <a href="tel:+14254486443" className="btn btn-glass btn-lg">
            <Phone size={18} aria-hidden="true" /> 425-448-6443
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          {POPULAR.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="inline-flex items-center gap-1 text-white/70 hover:text-gold-light transition-colors">
                {l.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
    </>
  );
};

export default NotFound;
