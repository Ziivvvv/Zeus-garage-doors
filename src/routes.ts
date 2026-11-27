import { matchRoutes } from "react-router-dom";
import { lazyPage, type LazyPage } from "./lib/lazy-page";

export interface AppRoute {
  path: string;
  Page: LazyPage;
}

/**
 * Every route on the site, shared by the browser (App.tsx) and the prerender (prerender.tsx).
 * Each page is a separate chunk, so a visitor downloads only the page they open.
 * Adding a page: add it here and to scripts/generate-sitemap.cjs.
 */
export const ROUTES: AppRoute[] = [
  // ── Core
  { path: "/", Page: lazyPage(() => import("./pages/Index")) },
  { path: "/quote", Page: lazyPage(() => import("./pages/QuotePage")) },
  { path: "/gallery", Page: lazyPage(() => import("./pages/GalleryPage")) },
  { path: "/about", Page: lazyPage(() => import("./pages/AboutPage")) },
  { path: "/contact", Page: lazyPage(() => import("./pages/ContactPage")) },
  { path: "/privacy", Page: lazyPage(() => import("./pages/PrivacyPage")) },
  { path: "/terms", Page: lazyPage(() => import("./pages/TermsPage")) },
  { path: "/safety-checklist", Page: lazyPage(() => import("./pages/SafetyChecklistPage")) },
  { path: "/local-faq", Page: lazyPage(() => import("./pages/LocalFAQPage")) },
  { path: "/emergency-garage-door-repair", Page: lazyPage(() => import("./pages/EmergencyRepairPage")) },

  // ── Hubs
  { path: "/services", Page: lazyPage(() => import("./pages/ServicesPage")) },
  { path: "/service-area", Page: lazyPage(() => import("./pages/ServiceAreaPage")) },

  // ── Service pages
  { path: "/services/spring-replacement", Page: lazyPage(() => import("./pages/services/SpringReplacementPage")) },
  { path: "/services/opener-repair", Page: lazyPage(() => import("./pages/services/OpenerRepairPage")) },
  { path: "/services/off-track-repair", Page: lazyPage(() => import("./pages/services/OffTrackRepairPage")) },
  { path: "/services/cable-replacement", Page: lazyPage(() => import("./pages/services/CableReplacementPage")) },
  { path: "/services/panel-replacement", Page: lazyPage(() => import("./pages/services/PanelReplacementPage")) },
  { path: "/services/new-installation", Page: lazyPage(() => import("./pages/services/NewInstallationPage")) },
  { path: "/services/roller-replacement", Page: lazyPage(() => import("./pages/services/RollerReplacementPage")) },
  { path: "/services/sensor-repair", Page: lazyPage(() => import("./pages/services/SensorRepairPage")) },
  { path: "/services/garage-door-tune-up", Page: lazyPage(() => import("./pages/services/TuneUpPage")) },
  { path: "/services/weather-seal-replacement", Page: lazyPage(() => import("./pages/services/WeatherSealPage")) },
  { path: "/services/remote-keypad-programming", Page: lazyPage(() => import("./pages/services/RemoteProgrammingPage")) },
  { path: "/services/track-repair", Page: lazyPage(() => import("./pages/services/TrackRepairPage")) },
  { path: "/services/safety-inspection", Page: lazyPage(() => import("./pages/services/SafetyInspectionPage")) },
  { path: "/services/manual-to-automatic-conversion", Page: lazyPage(() => import("./pages/services/ManualToAutomaticPage")) },
  { path: "/services/noise-reduction", Page: lazyPage(() => import("./pages/services/NoiseReductionPage")) },

  // ── Location pages
  { path: "/locations/kirkland-wa", Page: lazyPage(() => import("./pages/locations/KirklandLocation")) },
  { path: "/locations/bellevue-wa", Page: lazyPage(() => import("./pages/locations/BellevueLocation")) },
  { path: "/locations/redmond-wa", Page: lazyPage(() => import("./pages/locations/RedmondLocation")) },
  { path: "/locations/mercer-island-wa", Page: lazyPage(() => import("./pages/locations/MercerIslandLocation")) },
  { path: "/locations/lynnwood-wa", Page: lazyPage(() => import("./pages/locations/LynnwoodLocation")) },
  { path: "/locations/bothell-wa", Page: lazyPage(() => import("./pages/locations/BothellLocation")) },
  { path: "/locations/woodinville-wa", Page: lazyPage(() => import("./pages/locations/WoodinvilleLocation")) },
  { path: "/locations/kenmore-wa", Page: lazyPage(() => import("./pages/locations/KenmoreLocation")) },
  { path: "/locations/seattle-wa", Page: lazyPage(() => import("./pages/locations/SeattleLocation")) },
  { path: "/locations/issaquah-wa", Page: lazyPage(() => import("./pages/locations/IssaquahLocation")) },
  { path: "/locations/renton-wa", Page: lazyPage(() => import("./pages/locations/RentonLocation")) },
  { path: "/locations/shoreline-wa", Page: lazyPage(() => import("./pages/locations/ShorelineLocation")) },
  { path: "/locations/mill-creek-wa", Page: lazyPage(() => import("./pages/locations/MillCreekLocation")) },
  { path: "/locations/mountlake-terrace-wa", Page: lazyPage(() => import("./pages/locations/MountlakeTerraceLocation")) },

  // ── Blog
  { path: "/blog", Page: lazyPage(() => import("./pages/BlogIndex")) },
  { path: "/blog/garage-door-opens-by-itself", Page: lazyPage(() => import("./pages/blog/GarageDoorOpensItselfPage")) },
  { path: "/blog/spring-replacement-cost-factors", Page: lazyPage(() => import("./pages/blog/SpringCostFactorsPage")) },
  { path: "/blog/best-garage-door-opener-pnw", Page: lazyPage(() => import("./pages/blog/BestOpenerPNWPage")) },
  { path: "/blog/how-long-do-garage-door-springs-last", Page: lazyPage(() => import("./pages/blog/HowLongDoSpringslast")) },
  { path: "/blog/garage-door-wont-open-cold-weather", Page: lazyPage(() => import("./pages/blog/GarageDoorWontOpenColdWeather")) },
  { path: "/blog/liftmaster-vs-chamberlain-garage-door-opener", Page: lazyPage(() => import("./pages/blog/LiftMasterVsChamberlain")) },
  { path: "/blog/is-diy-garage-door-repair-safe", Page: lazyPage(() => import("./pages/blog/DIYGarageDoorRepairSafe")) },
  { path: "/blog/garage-door-service-call-cost", Page: lazyPage(() => import("./pages/blog/GarageDoorServiceCallCost")) },
  { path: "/blog/why-wont-garage-door-close-all-the-way", Page: lazyPage(() => import("./pages/blog/WhyWontGarageDoorCloseAllTheWay")) },
  { path: "/blog/average-cost-to-replace-garage-door", Page: lazyPage(() => import("./pages/blog/AverageCostReplaceGarageDoor")) },
  { path: "/blog/why-is-my-garage-door-so-noisy", Page: lazyPage(() => import("./pages/blog/WhyIsGarageDoorSoNoisy")) },
  { path: "/blog/garage-door-maintenance-checklist", Page: lazyPage(() => import("./pages/blog/GarageDoorMaintenanceChecklist")) },
  { path: "/blog/repair-vs-replace-garage-door", Page: lazyPage(() => import("./pages/blog/RepairVsReplaceGarageDoor")) },
  { path: "/blog/chain-vs-belt-vs-jackshaft-opener", Page: lazyPage(() => import("./pages/blog/ChainVsBeltVsJackshaft")) },
  { path: "/blog/how-to-program-garage-door-remote", Page: lazyPage(() => import("./pages/blog/HowToProgramGarageDoorRemote")) },
  { path: "/blog/how-long-do-garage-door-cables-last", Page: lazyPage(() => import("./pages/blog/HowLongDoGarageDoorCablesLast")) },
  { path: "/blog/what-causes-garage-door-off-track", Page: lazyPage(() => import("./pages/blog/WhatCausesGarageDoorOffTrack")) },
  { path: "/blog/nylon-vs-steel-garage-door-rollers", Page: lazyPage(() => import("./pages/blog/NylonVsSteelGarageDoorRollers")) },

  // ── 404 (must stay last)
  { path: "*", Page: lazyPage(() => import("./pages/NotFound")) },
];

/** Routes written to static HTML at build time (everything except the 404 catch-all). */
export const PRERENDER_PATHS = ROUTES.map((r) => r.path).filter((p) => p !== "*");

/** The route React Router will render for a URL path — same matching rules as <Routes>. */
export function findRoute(pathname: string): AppRoute {
  const match = matchRoutes(ROUTES, pathname);
  return match?.[0]?.route ?? ROUTES[ROUTES.length - 1];
}
