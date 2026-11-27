import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import PromoBar from "./components/PromoBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyMobileFooter from "./components/StickyMobileFooter";
import StickyQuoteCTA from "./components/StickyQuoteCTA";
import QuotePopup from "./components/QuotePopup";
import { ROUTES } from "./routes";

/**
 * The whole page, rendered by both the prerender (inside StaticRouter) and the browser (inside BrowserRouter).
 * The two must produce identical markup: any difference makes React discard the prerendered HTML and
 * re-render the page from scratch. Browser-only code belongs in effects, never in render.
 */
export default function AppShell() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-offwhite pb-24 lg:pb-0">
        <PromoBar />
        <Navbar />
        <div className="flex-1 pt-10 lg:pt-14">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {ROUTES.map(({ path, Page }) => (
                <Route key={path} path={path} element={<Page />} />
              ))}
            </Routes>
          </Suspense>
        </div>
        <Footer />
        <StickyMobileFooter />
        <StickyQuoteCTA />
        <QuotePopup />
      </div>
    </>
  );
}

// Shown only while a page chunk downloads during in-app navigation
function PageLoader() {
  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" className="animate-pulse">
          <polygon points="18,2 10,17 15,17 13,30 22,14 17,14" fill="#C9A84C" />
        </svg>
        <p className="text-navy/40 text-sm font-medium">Loading...</p>
      </div>
    </div>
  );
}
