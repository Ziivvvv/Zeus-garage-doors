/**
 * generate-sitemap.js — Zeus Garage Doors
 * Run: node scripts/generate-sitemap.js
 * Outputs: public/sitemap.xml
 *
 * Submit to Google Search Console immediately after deployment.
 * Re-run whenever new pages or blog posts are added.
 */

const fs = require("fs");
const path = require("path");

const BASE_URL = "https://zeusgaragedoorswa.com";
const TODAY = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

// ─────────────────────────────────────────────
// ALL PAGES — update this list as pages are added
// ─────────────────────────────────────────────

const PAGES = [
  // ── Core (highest priority)
  { url: "/",                                     changefreq: "weekly",  priority: "1.0" },
  { url: "/emergency-garage-door-repair",         changefreq: "monthly", priority: "0.95" },
  { url: "/gallery",                              changefreq: "monthly", priority: "0.8" },
  { url: "/about",                                changefreq: "monthly", priority: "0.7" },
  { url: "/quote",                      changefreq: "monthly", priority: "0.9" },
  { url: "/contact",                    changefreq: "monthly", priority: "0.8" },
  // /privacy and /terms are noindex — a sitemap must list only indexable URLs, so they stay out
  { url: "/blog",                       changefreq: "weekly",  priority: "0.7" },
  { url: "/safety-checklist",            changefreq: "monthly", priority: "0.8" },
  { url: "/local-faq",                   changefreq: "monthly", priority: "0.7" },

  // ── Service pages
  { url: "/services",                     changefreq: "monthly", priority: "0.9" },
  { url: "/services/spring-replacement",  changefreq: "monthly", priority: "0.9" },
  { url: "/services/opener-repair",       changefreq: "monthly", priority: "0.9" },
  { url: "/services/off-track-repair",    changefreq: "monthly", priority: "0.9" },
  { url: "/services/cable-replacement",   changefreq: "monthly", priority: "0.8" },
  { url: "/services/panel-replacement",   changefreq: "monthly", priority: "0.8" },
  { url: "/services/new-installation",    changefreq: "monthly", priority: "0.8" },
  { url: "/services/roller-replacement",          changefreq: "monthly", priority: "0.8" },
  { url: "/services/sensor-repair",               changefreq: "monthly", priority: "0.8" },
  { url: "/services/garage-door-tune-up",         changefreq: "monthly", priority: "0.8" },
  { url: "/services/weather-seal-replacement",    changefreq: "monthly", priority: "0.8" },
  { url: "/services/remote-keypad-programming",   changefreq: "monthly", priority: "0.7" },
  { url: "/services/track-repair",                changefreq: "monthly", priority: "0.8" },
  { url: "/services/safety-inspection",           changefreq: "monthly", priority: "0.8" },
  { url: "/services/manual-to-automatic-conversion", changefreq: "monthly", priority: "0.8" },
  { url: "/services/noise-reduction",             changefreq: "monthly", priority: "0.8" },

  // ── Location pages
  { url: "/locations/kirkland-wa",      changefreq: "monthly", priority: "0.9" },
  { url: "/locations/bellevue-wa",      changefreq: "monthly", priority: "0.9" },
  { url: "/locations/redmond-wa",       changefreq: "monthly", priority: "0.8" },
  { url: "/locations/mercer-island-wa", changefreq: "monthly", priority: "0.8" },
  { url: "/locations/lynnwood-wa",      changefreq: "monthly", priority: "0.8" },
  { url: "/locations/bothell-wa",       changefreq: "monthly", priority: "0.8" },
  { url: "/locations/woodinville-wa",   changefreq: "monthly", priority: "0.8" },
  { url: "/locations/kenmore-wa",       changefreq: "monthly", priority: "0.8" },
  { url: "/locations/seattle-wa",       changefreq: "monthly", priority: "0.9" },
  { url: "/locations/issaquah-wa",      changefreq: "monthly", priority: "0.8" },
  { url: "/locations/renton-wa",        changefreq: "monthly", priority: "0.8" },
  { url: "/locations/shoreline-wa",     changefreq: "monthly", priority: "0.8" },
  { url: "/locations/mill-creek-wa",    changefreq: "monthly", priority: "0.8" },
  { url: "/locations/mountlake-terrace-wa", changefreq: "monthly", priority: "0.8" },

  // ── Service Area
  { url: "/service-area", changefreq: "monthly", priority: "0.8" },

  // ── Blog posts (add new posts here)
  { url: "/blog/garage-door-opens-by-itself",                    changefreq: "yearly", priority: "0.7", lastmod: "2026-03-23" },
  { url: "/blog/spring-replacement-cost-factors",                changefreq: "yearly", priority: "0.7", lastmod: "2026-03-24" },
  { url: "/blog/best-garage-door-opener-pnw",                    changefreq: "yearly", priority: "0.7", lastmod: "2026-03-25" },
  { url: "/blog/how-long-do-garage-door-springs-last",           changefreq: "yearly", priority: "0.7", lastmod: "2026-04-15" },
  { url: "/blog/garage-door-wont-open-cold-weather",             changefreq: "yearly", priority: "0.7", lastmod: "2026-04-22" },
  { url: "/blog/liftmaster-vs-chamberlain-garage-door-opener",   changefreq: "yearly", priority: "0.7", lastmod: "2026-05-01" },
  { url: "/blog/is-diy-garage-door-repair-safe",                 changefreq: "yearly", priority: "0.7", lastmod: "2026-05-08" },
  { url: "/blog/garage-door-service-call-cost",                  changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/why-wont-garage-door-close-all-the-way",         changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/average-cost-to-replace-garage-door",            changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/why-is-my-garage-door-so-noisy",                 changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/how-long-do-garage-door-cables-last",            changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/what-causes-garage-door-off-track",              changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/nylon-vs-steel-garage-door-rollers",             changefreq: "yearly", priority: "0.7", lastmod: "2026-05-11" },
  { url: "/blog/garage-door-maintenance-checklist",              changefreq: "yearly", priority: "0.7", lastmod: "2026-05-12" },
  { url: "/blog/repair-vs-replace-garage-door",                  changefreq: "yearly", priority: "0.7", lastmod: "2026-05-12" },
  { url: "/blog/chain-vs-belt-vs-jackshaft-opener",              changefreq: "yearly", priority: "0.7", lastmod: "2026-05-12" },
  { url: "/blog/how-to-program-garage-door-remote",              changefreq: "yearly", priority: "0.7", lastmod: "2026-05-12" },
];

// ─────────────────────────────────────────────
// GENERATE XML
// ─────────────────────────────────────────────

function generateSitemap(pages) {
  const urlEntries = pages
    .map(
      ({ url, changefreq, priority, lastmod }) => `
  <url>
    <loc>${BASE_URL}${url === "/" ? "/" : url + "/"}</loc>
    <lastmod>${lastmod || TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>`;
}

// ─────────────────────────────────────────────
// WRITE FILE
// ─────────────────────────────────────────────

const outputDir = path.join(__dirname, "..", "public");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const xml = generateSitemap(PAGES);
const outputPath = path.join(outputDir, "sitemap.xml");
fs.writeFileSync(outputPath, xml, "utf-8");

console.log(`✅ Sitemap written to: ${outputPath}`);
console.log(`📄 ${PAGES.length} URLs indexed`);
console.log(`\nNext steps:`);
console.log(`  1. Deploy the site`);
console.log(`  2. Go to Google Search Console → Sitemaps`);
console.log(`  3. Submit: ${BASE_URL}/sitemap.xml`);
