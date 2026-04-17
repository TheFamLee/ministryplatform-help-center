// Pull the MinistryPlatform sitemap and emit a deduplicated, section-bucketed URL list.
// Output: _discovery/urls.json

import { writeFile, mkdir } from "node:fs/promises";
import { BASE, fetchHtml } from "./lib/heretto.mjs";

const SITEMAP_URL = `${BASE}/en/ministryplatform/sitemap.xml`;

// Entry points the user explicitly requested — we always include these.
const REQUIRED_ENTRIES = [
  "/en/ministryplatform/help-topics/welcome-to-the-mp-help-center",
  "/en/ministryplatform/guides/twilio",
  "/en/ministryplatform/video-library/ministryplatform-video-library",
  "/en/ministryplatform/whats-new/whats-new-whats-next",
  "/en/ministryplatform/widget-configurator/the-widget-configurator",
  "/en/ministryplatform/developer-resources/developer-resources",
  "/en/ministryplatform/privacy--security/ministryplatform-software-services-agreement",
];

async function main() {
  console.log(`[discover] fetching ${SITEMAP_URL}`);
  const xml = await fetchHtml(SITEMAP_URL);

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const lastmods = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const inner = m[1];
    const loc = /<loc>([^<]+)<\/loc>/.exec(inner)?.[1] ?? null;
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(inner)?.[1] ?? null;
    return { loc, lastmod };
  });

  const byUrl = new Map();
  for (const { loc, lastmod } of lastmods) {
    if (loc) byUrl.set(loc, lastmod);
  }
  for (const entry of REQUIRED_ENTRIES) {
    const full = `${BASE}${entry}`;
    if (!byUrl.has(full)) byUrl.set(full, null);
  }

  const entries = [...byUrl.entries()].map(([url, lastmod]) => {
    const path = new URL(url).pathname;
    const parts = path.split("/").filter(Boolean);
    const section = parts[2] ?? null; // en/ministryplatform/{section}/...
    return { url, lastmod, section };
  });

  entries.sort((a, b) => a.url.localeCompare(b.url));

  const bySection = entries.reduce((acc, e) => {
    const k = e.section ?? "_root";
    (acc[k] ??= []).push(e);
    return acc;
  }, {});

  await mkdir("_discovery", { recursive: true });
  await writeFile(
    "_discovery/urls.json",
    JSON.stringify({ total: entries.length, bySection, entries }, null, 2),
  );

  console.log(`[discover] total URLs: ${entries.length}`);
  for (const [section, list] of Object.entries(bySection)) {
    console.log(`  ${section.padEnd(28)} ${String(list.length).padStart(5)}`);
  }
  console.log(`[discover] wrote _discovery/urls.json`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
