// Walk every cached __NEXT_DATA__ payload, extract every Heretto asset URL
// (images, GIFs, downloadable files) referenced from the HTML, and download
// them into assets/ keyed by the stable object UUID in the URL.
//
// Writes _discovery/assets.json mapping original URL -> { uuid, path, mime, bytes }
// so build.mjs can rewrite links at markdown-generation time.
//
// Re-runnable: skips assets already downloaded unless REFETCH=1.

import { readdir, readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const RAW_DIR = "_discovery/raw";
const ASSETS_DIR = "assets";
const MAP_PATH = "_discovery/assets.json";
const CONCURRENCY = Number(process.env.CONCURRENCY ?? 8);
const REFETCH = process.env.REFETCH === "1";

// Heretto object URLs look like:
//   https://acstech.deploy.heretto.com/v4/deployments/<X>/object/<UUID>?jwt=...
const HERETTO_RE =
  /https:\/\/acstech\.deploy\.heretto\.com\/v4\/deployments\/[^/]+\/object\/([0-9a-f-]+)(?:\?[^"'\s)]*)?/g;

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.name.endsWith(".json")) out.push(p);
  }
  return out;
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

function extFromMime(mime) {
  const map = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/x-icon": "ico",
    "image/vnd.microsoft.icon": "ico",
    "application/pdf": "pdf",
    "application/json": "json",
    "text/css": "css",
    "text/plain": "txt",
    "application/zip": "zip",
    "video/mp4": "mp4",
  };
  return map[mime.split(";")[0].trim().toLowerCase()] || "bin";
}

async function downloadOne(url, uuid) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "*/*",
    },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  const mime = res.headers.get("content-type") || "application/octet-stream";
  const ext = extFromMime(mime);
  const buf = Buffer.from(await res.arrayBuffer());
  const filePath = path.join(ASSETS_DIR, `${uuid}.${ext}`);
  await writeFile(filePath, buf);
  return { uuid, path: filePath, mime, bytes: buf.length, ext };
}

async function main() {
  await mkdir(ASSETS_DIR, { recursive: true });

  // 1. Collect unique (uuid -> latest URL) map from every payload.
  const files = await walk(RAW_DIR);
  const byUuid = new Map(); // uuid -> { url, referencedIn: Set<path> }
  for (const f of files) {
    const s = await readFile(f, "utf8");
    const payload = JSON.parse(s);
    const html = payload?.content?.content || "";
    // Include thumbnails referenced in metadata too.
    const extras = [payload?.content?.thumbnail].filter(Boolean);
    const blob = html + "\n" + extras.join("\n");
    for (const m of blob.matchAll(HERETTO_RE)) {
      const url = m[0];
      const uuid = m[1];
      const entry =
        byUuid.get(uuid) ??
        byUuid.set(uuid, { url, referencedIn: new Set() }).get(uuid);
      entry.referencedIn.add(path.relative(RAW_DIR, f).replace(/\.json$/, ""));
    }
  }

  console.log(`[assets] ${byUuid.size} unique Heretto objects across ${files.length} pages`);

  // 2. Download, skipping existing files.
  const queue = [...byUuid.entries()];
  const results = []; // per-uuid
  const errors = [];
  let completed = 0;

  async function worker() {
    while (queue.length) {
      const [uuid, entry] = queue.shift();
      // Check if already downloaded with any extension
      if (!REFETCH) {
        const existing = (await readdir(ASSETS_DIR)).find((n) =>
          n.startsWith(`${uuid}.`),
        );
        if (existing) {
          const filePath = path.join(ASSETS_DIR, existing);
          const st = await stat(filePath);
          results.push({
            uuid,
            originalUrl: entry.url,
            path: filePath,
            bytes: st.size,
            mime: null,
            ext: path.extname(existing).slice(1),
            referencedIn: [...entry.referencedIn],
            status: "cached",
          });
          completed++;
          if (completed % 100 === 0)
            console.log(`[assets] ${completed}/${byUuid.size}`);
          continue;
        }
      }
      try {
        const r = await downloadOne(entry.url, uuid);
        results.push({
          uuid,
          originalUrl: entry.url,
          path: r.path,
          bytes: r.bytes,
          mime: r.mime,
          ext: r.ext,
          referencedIn: [...entry.referencedIn],
          status: "fetched",
        });
      } catch (err) {
        errors.push({ uuid, url: entry.url, error: String(err?.message ?? err) });
      }
      completed++;
      if (completed % 50 === 0 || errors.length && errors.length % 10 === 0) {
        console.log(
          `[assets] ${completed}/${byUuid.size}  errors=${errors.length}`,
        );
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // 3. Build URL -> local path map for build.mjs.
  // Map every original URL observed in payloads (even variants with different
  // JWTs) to the same local asset by uuid.
  const urlMap = {};
  for (const f of files) {
    const s = await readFile(f, "utf8");
    const html = JSON.parse(s)?.content?.content || "";
    for (const m of html.matchAll(HERETTO_RE)) {
      const url = m[0];
      const uuid = m[1];
      const asset = results.find((r) => r.uuid === uuid);
      if (asset) urlMap[url] = { path: asset.path, uuid };
    }
  }

  await writeFile(
    MAP_PATH,
    JSON.stringify(
      {
        summary: {
          uniqueAssets: byUuid.size,
          downloaded: results.filter((r) => r.status === "fetched").length,
          cached: results.filter((r) => r.status === "cached").length,
          errors: errors.length,
          totalUrlVariants: Object.keys(urlMap).length,
        },
        errors,
        assets: results,
        urlMap,
      },
      null,
      2,
    ),
  );

  console.log(
    `[assets] done: ${results.length} assets saved, ${errors.length} errors, ${Object.keys(urlMap).length} URL variants mapped`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
