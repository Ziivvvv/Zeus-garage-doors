import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { findRoute } from "./routes";
import "./index.css";

const posthogKey = import.meta.env.VITE_POSTHOG_KEY;
if (posthogKey) {
  // Loaded on demand so analytics never delays the page itself
  import("posthog-js").then(({ default: posthog }) => {
    posthog.init(posthogKey, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com",
      autocapture: true,
      capture_pageview: true,
    });
  });
}

const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";

// Prerendered HTML can only be hydrated by the route it was rendered for. Unknown URLs get the homepage
// HTML from the SPA fallback in public/_redirects, so those are rendered from scratch instead.
function isPrerenderedForThisUrl(rootEl: HTMLElement): boolean {
  if (!rootEl.hasChildNodes()) return false;
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
  if (!canonical) return false;
  return normalizePath(new URL(canonical, location.origin).pathname) === normalizePath(location.pathname);
}

async function start() {
  const rootEl = document.getElementById("root")!;
  let pageLoaded = true;
  try {
    // Load this URL's page chunk before the first render so hydration never suspends
    await findRoute(location.pathname).Page.preload();
  } catch {
    pageLoaded = false;
  }

  if (pageLoaded && isPrerenderedForThisUrl(rootEl)) {
    hydrateRoot(rootEl, <App />);
  } else {
    createRoot(rootEl).render(<App />);
  }
}

start();
