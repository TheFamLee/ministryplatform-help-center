// Helpers for interacting with the Heretto-powered ACS Technologies Help Center.
//
// Two retrieval paths exist. The portal exposes both:
//   1. Direct content API at /api/content/<slug>?locale=en&add-headers=true —
//      returns the same JSON the Next.js app consumes. PREFERRED: smaller,
//      faster, no HTML parsing. Used by fetchContentPayload().
//   2. Server-rendered page with a <script id="__NEXT_DATA__"> blob — legacy
//      path retained as a fallback via fetchPagePayload() in case the portal
//      changes its API surface.

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export const BASE = "https://help.acst.com";

export async function fetchHtml(url, { retries = 3, backoffMs = 1500 } = {}) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": UA,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      if (i < retries - 1) await sleep(backoffMs * (i + 1));
    }
  }
  throw lastErr;
}

export function extractNextData(html) {
  // Anchor on the full opening tag; content is JSON until the next </script>.
  const open = html.indexOf('id="__NEXT_DATA__"');
  if (open === -1) return null;
  const gt = html.indexOf(">", open);
  if (gt === -1) return null;
  const close = html.indexOf("</script>", gt);
  if (close === -1) return null;
  const json = html.slice(gt + 1, close);
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export async function fetchPagePayload(url) {
  const html = await fetchHtml(url);
  const data = extractNextData(html);
  if (!data) throw new Error(`__NEXT_DATA__ not found: ${url}`);
  return data?.props?.pageProps ?? null;
}

// Hit the portal's content API directly. The response body IS the `content`
// subtree of pageProps (title, html body, breadcrumbs, metadata, etc.) — we
// wrap it into { content } so the rest of the pipeline sees the same shape.
//
// url may be a full help.acst.com page URL OR a slug. We normalize to the
// /api/content/ endpoint either way.
export async function fetchContentPayload(url, { retries = 3, backoffMs = 1500 } = {}) {
  const slug = toContentSlug(url);
  const apiUrl = `${BASE}/api/content/${slug}?locale=en&add-headers=true`;
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(apiUrl, {
        headers: {
          "User-Agent": UA,
          Accept: "application/json",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} for ${apiUrl}`);
      const content = await res.json();
      return { content };
    } catch (err) {
      lastErr = err;
      if (i < retries - 1) await sleep(backoffMs * (i + 1));
    }
  }
  throw lastErr;
}

// Fetch the full nav-tree structure for a site section (e.g. "ministryplatform").
// Returns the canonical list of nodes, with hasContent flags so callers can
// decide which nodes to crawl.
export async function fetchSectionStructure(section, { locale = "en" } = {}) {
  const apiUrl = `${BASE}/api/structure/${section}?locale=${locale}`;
  const res = await fetch(apiUrl, {
    headers: { "User-Agent": UA, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} for ${apiUrl}`);
  return res.json();
}

function toContentSlug(urlOrSlug) {
  if (urlOrSlug.startsWith("http")) {
    const u = new URL(urlOrSlug);
    // /en/ministryplatform/foo/bar → ministryplatform/foo/bar
    return u.pathname.replace(/^\/en\//, "").replace(/^\/+/, "");
  }
  return urlOrSlug.replace(/^\/+/, "");
}

export function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function urlToSlug(url) {
  // https://help.acst.com/en/ministryplatform/foo/bar -> foo/bar
  const u = new URL(url);
  const parts = u.pathname.split("/").filter(Boolean);
  // drop "en" and "ministryplatform" prefixes
  const idx = parts.indexOf("ministryplatform");
  return parts.slice(idx + 1).join("/");
}

export function sectionFromSlug(slug) {
  return slug.split("/")[0] || "_root";
}
