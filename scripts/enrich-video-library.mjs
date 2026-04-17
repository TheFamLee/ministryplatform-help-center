// Enrich the Video Library markdown with the full Vimeo catalog captured via
// Playwright (sitemap + __NEXT_DATA__ only surface the landing text; the 35
// embedded videos are client-side iframes). Rewrites:
//   docs/video-library/ministryplatform-video-library.md
//   docs/video-library/README.md

import { readFile, writeFile } from "node:fs/promises";

const CATALOG_PATH = "_discovery/playwright/video-library.json";
const PAGE_PATH = "docs/video-library/ministryplatform-video-library.md";
const README_PATH = "docs/video-library/README.md";

function splitFrontmatter(md) {
  const m = /^(---\n[\s\S]*?\n---\n?)([\s\S]*)$/.exec(md);
  if (!m) return { frontmatter: "", body: md };
  return { frontmatter: m[1], body: m[2] };
}

function groupBy(arr, key) {
  const out = new Map();
  for (const item of arr) {
    const k = item[key] ?? "Uncategorized";
    (out.get(k) ?? out.set(k, []).get(k)).push(item);
  }
  return out;
}

function renderCatalog(videos) {
  const groups = groupBy(videos, "category");
  const out = [];
  out.push("## Video Catalog");
  out.push("");
  out.push(
    `The live portal embeds ${videos.length} short task-focused videos hosted on Vimeo. ` +
      "They are not pages in the Help Center sitemap — each video appears as a Vimeo " +
      "iframe on the library landing page. The catalog below is captured from the " +
      "rendered page so LLM consumers can recommend the right video by title/description " +
      "and link consumers to Vimeo for playback.",
  );
  out.push("");
  for (const [category, list] of groups) {
    out.push(`### ${category}`);
    out.push("");
    for (const v of list) {
      const duration = v.duration ? ` _(${v.duration})_` : "";
      out.push(`- **${v.title}**${duration} — ${v.desc} [Watch on Vimeo](${v.vimeoUrl})`);
    }
    out.push("");
  }
  return out.join("\n");
}

async function enrichPage(catalog) {
  const md = await readFile(PAGE_PATH, "utf8");
  const { frontmatter, body } = splitFrontmatter(md);

  // Strip any previously-appended catalog so re-runs are idempotent.
  const marker = "<!-- VIDEO_CATALOG:START -->";
  const markerEnd = "<!-- VIDEO_CATALOG:END -->";
  const cleaned = body.replace(
    new RegExp(`\\n?${marker}[\\s\\S]*?${markerEnd}\\n?`, "g"),
    "",
  );

  const catalogBlock = [
    "",
    marker,
    renderCatalog(catalog.videos),
    markerEnd,
    "",
  ].join("\n");

  // Extend frontmatter with a video_count field (idempotent).
  let fm = frontmatter;
  if (!/^video_count:/m.test(fm)) {
    fm = fm.replace(/---\n?$/, `video_count: ${catalog.videos.length}\n---\n`);
  } else {
    fm = fm.replace(/^video_count:.*$/m, `video_count: ${catalog.videos.length}`);
  }

  const next = `${fm}${cleaned.trimEnd()}\n${catalogBlock}`;
  await writeFile(PAGE_PATH, next);
  console.log(`[enrich] updated ${PAGE_PATH} (+${catalog.videos.length} videos)`);
}

async function rewriteReadme(catalog) {
  const groups = groupBy(catalog.videos, "category");
  const lines = [];
  lines.push("---");
  lines.push('title: "Video Library"');
  lines.push(
    `description: "Index of the 35-video MinistryPlatform Video Library — short, task-focused Vimeo videos organized into 'Get Started' and 'Get Going' tracks."`,
  );
  lines.push('section: "video-library"');
  lines.push('path: "docs/video-library"');
  lines.push('type: "section-index"');
  lines.push(`page_count: 1`);
  lines.push(`video_count: ${catalog.videos.length}`);
  lines.push('source: MinistryPlatform Help Center (ACS Technologies)');
  lines.push("---");
  lines.push("");
  lines.push("# Video Library");
  lines.push("");
  lines.push(
    "MinistryPlatform's curated Vimeo-hosted video library — short, task-focused " +
      "clips (mostly 1-4 minutes) grouped into two tracks: **Get Started** (initial " +
      "setup) and **Get Going** (day-to-day workflows). The videos are embedded " +
      "on a single landing page rather than published as individual pages in the " +
      "Help Center sitemap; this corpus captures the full catalog (title, " +
      "description, duration, Vimeo URL) via Playwright so LLM agents can " +
      "recommend them by topic.",
  );
  lines.push("");
  lines.push("## Pages");
  lines.push("");
  lines.push(
    `- [MinistryPlatform Video Library](./ministryplatform-video-library.md) — the library landing page, which embeds all ${catalog.videos.length} videos as Vimeo iframes. The catalog (title + description + duration + Vimeo link for every video) is inlined at the bottom of that file.`,
  );
  lines.push("");
  lines.push("## How to access the videos");
  lines.push("");
  lines.push(
    "Videos play on the live portal at " +
      "[help.acst.com/en/ministryplatform/video-library/ministryplatform-video-library](https://help.acst.com/en/ministryplatform/video-library/ministryplatform-video-library). " +
      "Direct Vimeo URLs for each video are included in the catalog inside the page file.",
  );
  lines.push("");
  lines.push(`## Catalog summary (${catalog.videos.length} videos)`);
  lines.push("");
  for (const [category, list] of groups) {
    lines.push(`### ${category} (${list.length})`);
    lines.push("");
    for (const v of list) {
      const duration = v.duration ? ` _(${v.duration})_` : "";
      lines.push(`- **${v.title}**${duration} — ${v.desc}`);
    }
    lines.push("");
  }
  await writeFile(README_PATH, lines.join("\n"));
  console.log(
    `[enrich] rewrote ${README_PATH} (${catalog.videos.length} videos across ${groups.size} categories)`,
  );
}

async function main() {
  const catalog = JSON.parse(await readFile(CATALOG_PATH, "utf8"));
  await enrichPage(catalog);
  await rewriteReadme(catalog);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
