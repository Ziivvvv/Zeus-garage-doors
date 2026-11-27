/**
 * Navbar.tsx — Zeus Garage Doors
 * SEO-optimized navigation: semantic HTML, internal linking, accessibility
 * CLS-safe sticky header with Framer Motion
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, Phone, Siren, X, FileText } from "lucide-react";

// ─────────────────────────────────────────────
// NAV DATA — drives both nav and internal links
// ─────────────────────────────────────────────

type NavItem = {
  label: string;
  href: string;
  description?: string;
  /** Shown with a red siren icon */
  emergency?: boolean;
  /** Starts a new group (thin line above it) */
  divider?: boolean;
};

const SERVICES_NAV: NavItem[] = [
  {
    label: "Spring Replacement",
    href: "/services/spring-replacement",
    description: "Torsion & extension spring repair",
  },
  {
    label: "Opener Repair",
    href: "/services/opener-repair",
    description: "LiftMaster, Genie, Chamberlain",
  },
  {
    label: "Off-Track Repair",
    href: "/services/off-track-repair",
    description: "Emergency same-day service",
  },
  {
    label: "Cable Replacement",
    href: "/services/cable-replacement",
    description: "Snapped or frayed cable repair",
  },
  {
    label: "Panel Replacement",
    href: "/services/panel-replacement",
    description: "Dented or damaged panel sections",
  },
  {
    label: "New Installation",
    href: "/services/new-installation",
    description: "Full door & opener packages",
  },
  {
    label: "Emergency Repair",
    href: "/emergency-garage-door-repair",
    description: "Same-night dispatch Sun–Thu",
    emergency: true,
  },
  {
    label: "All Services",
    href: "/services",
    description: "Every repair, install & tune-up",
    divider: true,
  },
  {
    label: "Other / Need an Estimate?",
    href: "/quote",
    description: "Not sure? Get a free assessment",
  },
];

const LOCATIONS_NAV: NavItem[] = [
  { label: "Kirkland, WA", href: "/locations/kirkland-wa" },
  { label: "Bellevue, WA", href: "/locations/bellevue-wa" },
  { label: "Redmond, WA", href: "/locations/redmond-wa" },
  { label: "Mercer Island, WA", href: "/locations/mercer-island-wa" },
  { label: "Lynnwood, WA", href: "/locations/lynnwood-wa" },
  { label: "Bothell, WA", href: "/locations/bothell-wa" },
  { label: "Woodinville, WA", href: "/locations/woodinville-wa" },
  { label: "Kenmore, WA", href: "/locations/kenmore-wa" },
  { label: "Seattle, WA", href: "/locations/seattle-wa" },
  { label: "Issaquah, WA", href: "/locations/issaquah-wa" },
  { label: "Renton, WA", href: "/locations/renton-wa" },
  { label: "Shoreline, WA", href: "/locations/shoreline-wa" },
  { label: "Mill Creek, WA", href: "/locations/mill-creek-wa" },
  { label: "Mountlake Terrace, WA", href: "/locations/mountlake-terrace-wa" },
];

const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** "/gallery/" and "/gallery" are the same page (static hosting adds the slash) */
const samePath = (a: string, b: string) => (a.replace(/\/+$/, "") || "/") === (b.replace(/\/+$/, "") || "/");

// ─────────────────────────────────────────────
// SUB-MENU
// ─────────────────────────────────────────────

interface DropdownProps {
  isOpen: boolean;
  items: NavItem[];
  onClose: () => void;
  twoColumns?: boolean;
}

function Dropdown({ isOpen, items, onClose, twoColumns = false }: DropdownProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className={`absolute top-full left-0 mt-3 max-h-[calc(100vh-8rem)] overflow-y-auto origin-top-left rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(13,22,34,0.35)] ring-1 ring-slate-200/80 z-50 ${
            twoColumns ? "w-[30rem] grid grid-cols-2 gap-0.5" : "w-80"
          }`}
          role="menu"
          aria-label="Submenu"
        >
          {items.map((item) => (
            <div key={item.href} className={item.divider ? "mt-1.5 border-t border-slate-100 pt-1.5" : undefined}>
              <Link
                to={item.href}
                role="menuitem"
                onClick={onClose}
                className="flex items-start gap-3 rounded-xl px-3.5 py-2.5 hover:bg-slate-50 transition-colors group"
              >
                {item.emergency && (
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600" aria-hidden="true">
                    <Siren size={15} />
                  </span>
                )}
                <span className="flex flex-col">
                  <span className="text-navy font-semibold text-sm group-hover:text-gold-ink transition-colors">
                    {item.label}
                  </span>
                  {item.description && (
                    <span className="text-slate-500 text-xs mt-0.5">
                      {item.description}
                    </span>
                  )}
                </span>
              </Link>
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────
// MOBILE MENU
// ─────────────────────────────────────────────

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  // Escape closes the menu
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-navy-mesh flex flex-col overflow-y-auto"
          aria-label="Mobile navigation"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Link
              to="/"
              onClick={onClose}
              aria-label="Zeus Garage Doors — Home"
            >
              <img
                src="/zeus-logo-navbar-gold.webp"
                alt="Zeus Garage Doors"
                width={397}
                height={160}
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* CTA */}
          <div className="grid grid-cols-2 gap-3 px-5 py-5">
            <a
              href="tel:+14254486443"
              className="btn btn-gold"
              aria-label="Call Zeus Garage Doors now at 425-448-6443"
            >
              <Phone size={17} aria-hidden="true" /> Call now
            </a>
            <Link to="/quote" onClick={onClose} className="btn btn-glass">
              <FileText size={17} aria-hidden="true" /> Free quote
            </Link>
          </div>

          {/* Links */}
          <div className="flex-1 px-5 pb-28 space-y-8">
            {/* Services */}
            <div>
              <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-2">
                Our Services
              </p>
              <ul className="divide-y divide-white/[0.06]">
                {SERVICES_NAV.map((s) => (
                  <li key={s.href}>
                    <Link
                      to={s.href}
                      onClick={onClose}
                      className="flex items-center gap-2.5 py-3 text-white/90 hover:text-gold transition-colors text-base font-medium"
                    >
                      {s.emergency && <Siren size={16} className="text-red-400" aria-hidden="true" />}
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations */}
            <div>
              <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-3">
                Service Areas
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {LOCATIONS_NAV.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      onClick={onClose}
                      className="block rounded-xl bg-white/[0.04] ring-1 ring-inset ring-white/10 px-3 py-2.5 text-white/85 hover:text-white hover:bg-white/10 transition-colors text-sm"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary */}
            <div>
              <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {PRIMARY_NAV.slice(1).map((p) => (
                  <li key={p.href}>
                    <Link
                      to={p.href}
                      onClick={onClose}
                      className="block py-3 text-white/90 hover:text-gold transition-colors text-base font-medium"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────
// MAIN NAVBAR
// ─────────────────────────────────────────────

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setLocationsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => {
      setServicesOpen(false);
      setLocationsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkTone = scrolled
    ? "text-navy hover:bg-slate-100"
    : "text-white/90 hover:text-white hover:bg-white/10";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-navy text-white px-4 py-2 rounded z-[100]"
      >
        Skip to main content
      </a>

      <header
        role="banner"
        className={`fixed top-10 left-0 right-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 border-b ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-slate-200/70 shadow-[0_10px_30px_-18px_rgba(13,22,34,0.35)]"
            : "bg-navy/90 backdrop-blur-xl border-white/[0.08]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            <Link
              to="/"
              className="relative shrink-0"
              aria-label="Zeus Garage Doors — Kirkland WA — Home"
            >
              {/* Gold logo while the bar is dark (top of page), navy once it turns white on scroll */}
              <img
                src="/zeus-logo-navbar-gold.webp"
                alt="Zeus Garage Doors"
                width={397}
                height={160}
                loading="eager"
                decoding="async"
                className={`h-10 lg:h-12 w-auto object-contain transition-opacity duration-300 ${
                  scrolled ? "opacity-0" : "opacity-100"
                }`}
              />
              <img
                src="/zeus-logo-navbar.webp"
                alt="Zeus Garage Doors"
                aria-hidden="true"
                width={397}
                height={160}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className={`absolute inset-0 h-10 lg:h-12 w-auto object-contain transition-opacity duration-300 ${
                  scrolled ? "opacity-100" : "opacity-0"
                }`}
              />
            </Link>

            <nav
              className="hidden lg:flex items-center gap-0.5"
              aria-label="Main navigation"
            >
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    setServicesOpen((o) => !o);
                    setLocationsOpen(false);
                  }}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${linkTone}`}
                >
                  Services
                  <ChevronDown size={16} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <Dropdown
                  isOpen={servicesOpen}
                  items={SERVICES_NAV}
                  onClose={() => setServicesOpen(false)}
                />
              </div>

              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    setLocationsOpen((o) => !o);
                    setServicesOpen(false);
                  }}
                  aria-expanded={locationsOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${linkTone}`}
                >
                  Areas We Serve
                  <ChevronDown size={16} className={`transition-transform ${locationsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <Dropdown
                  isOpen={locationsOpen}
                  items={LOCATIONS_NAV}
                  onClose={() => setLocationsOpen(false)}
                  twoColumns
                />
              </div>

              {PRIMARY_NAV.slice(1).map((item) => {
                const active = samePath(location.pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors ${linkTone} ${
                      active ? (scrolled ? "bg-slate-100" : "bg-white/10 text-white") : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <a
                href="tel:+14254486443"
                className="btn btn-gold btn-sm ml-4 py-2.5"
                aria-label="Call Zeus Garage Doors now at 425-448-6443"
              >
                <Phone size={16} aria-hidden="true" /> 425-448-6443
              </a>
            </nav>

            <div className="flex lg:hidden items-center gap-2">
              <a
                href="tel:+14254486443"
                className="btn btn-gold btn-sm"
                aria-label="Call now"
              >
                <Phone size={15} aria-hidden="true" /> Call
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                  scrolled ? "text-navy hover:bg-slate-100" : "text-white hover:bg-white/10"
                }`}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

    </>
  );
}

export { SERVICES_NAV, LOCATIONS_NAV };
