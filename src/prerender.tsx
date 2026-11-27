/**
 * Build-time prerender, run by vite-prerender-plugin for every route in PRERENDER_PATHS.
 *
 * The plugin bundles this file into the browser's main chunk together with everything it imports
 * statically. So it must only statically import code the browser needs anyway (AppShell, routes);
 * server-only modules are imported dynamically inside prerender(), and pages load through the
 * route table — one chunk per page.
 */
import AppShell from "./AppShell";
import { findRoute, PRERENDER_PATHS } from "./routes";
import { SeoCollectorContext, CollectedSeo } from "./lib/seo-collector";

// ─────────────────────────────────────────────
// HEAD BUILDER
// Converts collected SEO data into vite-prerender-plugin head format
// ─────────────────────────────────────────────

interface HeadElement {
  type: string;
  props: Record<string, string>;
  children?: string;
}

function buildPrerenderHead(seo: CollectedSeo) {
  const elements = new Set<HeadElement>();

  elements.add({ type: "meta", props: { name: "description", content: seo.description } });
  elements.add({ type: "link", props: { rel: "canonical", href: seo.canonicalUrl } });

  // Open Graph
  elements.add({ type: "meta", props: { property: "og:title", content: seo.title } });
  elements.add({ type: "meta", props: { property: "og:description", content: seo.description } });
  elements.add({ type: "meta", props: { property: "og:url", content: seo.canonicalUrl } });
  elements.add({ type: "meta", props: { property: "og:type", content: seo.ogType || "website" } });
  elements.add({ type: "meta", props: { property: "og:image", content: seo.ogImage } });
  elements.add({ type: "meta", props: { property: "og:site_name", content: "Zeus Garage Doors" } });
  elements.add({ type: "meta", props: { property: "og:locale", content: "en_US" } });

  // Twitter Card
  elements.add({ type: "meta", props: { name: "twitter:card", content: "summary_large_image" } });
  elements.add({ type: "meta", props: { name: "twitter:title", content: seo.title } });
  elements.add({ type: "meta", props: { name: "twitter:description", content: seo.description } });
  elements.add({ type: "meta", props: { name: "twitter:image", content: seo.ogImage } });

  // Robots
  elements.add({
    type: "meta",
    props: {
      name: "robots",
      content: seo.noIndex
        ? "noindex, nofollow"
        : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
  });

  // Geo
  elements.add({ type: "meta", props: { name: "geo.region", content: "US-WA" } });
  elements.add({ type: "meta", props: { name: "geo.placename", content: seo.cityName || "Kirkland" } });
  elements.add({ type: "meta", props: { name: "geo.position", content: "47.71289;-122.17948" } });
  elements.add({ type: "meta", props: { name: "ICBM", content: "47.71289, -122.17948" } });

  // JSON-LD schemas — injected as <script type="application/ld+json"> tags
  for (const schema of seo.schemas) {
    elements.add({
      type: "script",
      props: { type: "application/ld+json", textContent: JSON.stringify(schema) },
    });
  }

  return {
    title: seo.title,
    elements,
  };
}

// ─────────────────────────────────────────────
// PRERENDER EXPORT
// ─────────────────────────────────────────────

export async function prerender(data: { url: string }) {
  const [{ renderToString }, { StaticRouter }] = await Promise.all([
    import("react-dom/server"),
    import("react-router-dom/server"),
  ]);

  // Resolve the page chunk first so rendering never suspends (same as the browser does before hydrating)
  await findRoute(data.url).Page.preload();

  let collectedSeo: CollectedSeo | null = null;
  const html = renderToString(
    <SeoCollectorContext.Provider value={{ collect: (seo) => { collectedSeo = seo; } }}>
      <StaticRouter location={data.url}>
        <AppShell />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  );

  return {
    html,
    links: new Set(PRERENDER_PATHS),
    head: collectedSeo ? buildPrerenderHead(collectedSeo) : {},
  };
}
