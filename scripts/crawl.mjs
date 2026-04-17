// Download every URL listed in _discovery/urls.json and cache the content
// payload to _discovery/raw/{slug}.json.
//
// Strategy: hit the portal's JSON content API at /api/content/<slug> directly
// — same data the Next.js front-end consumes, but ~5x smaller than fetching
// the full HTML + parsing __NEXT_DATA__. If the API fails (404/5xx), fall
// back to the HTML+__NEXT_DATA__ path so we don't silently skip pages.
//
// Re-running is safe: existing files are skipped unless RECRAWL=1 is set.

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import {
  fetchContentPayload,
  fetchPagePayload,
  urlToSlug,
  sleep,
} from "./lib/heretto.mjs";

const RAW_DIR = "_discovery/raw";
const CONCURRENCY = Number(process.env.CONCURRENCY ?? 4);
const DELAY_MS = Number(process.env.DELAY_MS ?? 250);
const RECRAWL = process.env.RECRAWL === "1";

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function fetchOne({ url }) {
  const slug = urlToSlug(url);
  const file = path.join(RAW_DIR, `${slug}.json`);

  if (!RECRAWL && (await exists(file))) return { url, slug, status: "cached" };

  // Prefer the JSON content API; fall back to HTML+__NEXT_DATA__ on failure.
  let payload;
  let via = "api";
  try {
    payload = await fetchContentPayload(url);
  } catch (apiErr) {
    try {
      payload = await fetchPagePayload(url);
      via = "html-fallback";
    } catch (htmlErr) {
      return {
        url,
        slug,
        status: "error",
        error: `api: ${apiErr?.message ?? apiErr}; html: ${htmlErr?.message ?? htmlErr}`,
      };
    }
  }

  try {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(payload, null, 2));
    return { url, slug, status: "fetched", via };
  } catch (err) {
    return { url, slug, status: "error", error: String(err?.message ?? err) };
  }
}

async function main() {
  const manifest = JSON.parse(await readFile("_discovery/urls.json", "utf8"));
  const entries = manifest.entries;
  await mkdir(RAW_DIR, { recursive: true });

  console.log(
    `[crawl] ${entries.length} URLs | concurrency=${CONCURRENCY} | delay=${DELAY_MS}ms | recrawl=${RECRAWL}`,
  );

  const queue = [...entries];
  const results = [];
  let done = 0;

  async function worker(id) {
    while (queue.length) {
      const e = queue.shift();
      if (!e) break;
      const r = await fetchOne(e);
      results.push(r);
      done++;
      if (done % 25 === 0 || r.status === "error") {
        const suffix =
          r.error
            ? ` — ${r.error}`
            : r.via === "html-fallback"
              ? " (via html fallback)"
              : "";
        console.log(
          `[crawl] ${done}/${entries.length}  ${r.status.padEnd(7)} ${r.slug}${suffix}`,
        );
      }
      if (r.status === "fetched") await sleep(DELAY_MS);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(i)));

  const summary = results.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] ?? 0) + 1;
    return acc;
  }, {});
  const errors = results.filter((r) => r.status === "error");

  await writeFile(
    "_discovery/crawl-report.json",
    JSON.stringify({ summary, errors }, null, 2),
  );

  console.log(`[crawl] done: ${JSON.stringify(summary)}`);
  if (errors.length) {
    console.log(`[crawl] ${errors.length} errors — see _discovery/crawl-report.json`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
