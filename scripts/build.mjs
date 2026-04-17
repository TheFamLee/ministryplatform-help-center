// Convert cached __NEXT_DATA__ payloads into markdown files with YAML frontmatter
// suitable for Context7 ingestion.
//
// Input:  _discovery/raw/{slug}.json
// Output: docs/{slug}.md

import { readFile, writeFile, readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const RAW_DIR = "_discovery/raw";
const DOCS_DIR = "docs";
const BASE_URL = "https://help.acst.com/en/";
const ASSETS_MAP_PATH = "_discovery/assets.json";

// Populated by loadAssetMap() before the first build call runs.
let ASSET_URL_MAP = {};
let HAS_ASSET_MAP = false;

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  // Use "*" for emphasis so underscores in identifiers (e.g. Event_ID,
  // net_io_connectionclosed) don't get backslash-escaped.
  emDelimiter: "*",
  linkStyle: "inlined",
});
turndown.use(gfm);

// Strip turndown's defensive backslashes around characters that were only
// escaped for theoretical markdown-parser ambiguity. Heretto content uses
// literal square brackets (placeholders like [Site], [Date], [churchname])
// and underscores (identifiers like Event_ID, net_io_connectionclosed) that
// turndown over-escapes. Real markdown links are emitted by turndown as
// `[text](url)` without escaping, so unconditionally unescaping these
// characters does not break link syntax.
const originalTurndownMethod = turndown.turndown.bind(turndown);
turndown.turndown = (html) => {
  const md = originalTurndownMethod(html);
  return md
    .replace(/\\_/g, "_")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]");
};

// Heretto DITA-derived HTML uses <code> blocks in <pre>; ensure languages survive.
turndown.addRule("heretto-pre", {
  filter: (node) =>
    node.nodeName === "PRE" && node.firstChild?.nodeName === "CODE",
  replacement: (content, node) => {
    const code = node.firstChild;
    const cls = code.getAttribute("class") || "";
    const lang = /language-(\w+)/.exec(cls)?.[1] || "";
    const body = code.textContent ?? "";
    return `\n\n\`\`\`${lang}\n${body.replace(/\n$/, "")}\n\`\`\`\n\n`;
  },
});

// Skip Heretto's link-management namespace noise.
turndown.addRule("drop-empty-anchors", {
  filter: (node) =>
    node.nodeName === "A" && !node.textContent?.trim() && (!node.firstChild || node.firstChild.nodeName !== "IMG"),
  replacement: () => "",
});

// Unwrap Heretto's presentational inline wrappers. These carry phrase-level
// semantic classes (.keyword, .ph, .cmdname, .term) in DITA but emit markup
// that turndown-gfm leaves as raw <span class="..."> in cells it doesn't
// otherwise transform.
turndown.addRule("unwrap-presentational-span", {
  filter: (node) => node.nodeName === "SPAN",
  replacement: (content) => content,
});

// Heretto tables: turndown-gfm's default table rule bails when the table lacks
// a proper <thead>, which Heretto tables do. Emit a GFM-compatible markdown
// table manually.
turndown.addRule("heretto-table", {
  filter: (node) => node.nodeName === "TABLE",
  replacement: (_content, node) => {
    const rows = [];
    // Collect all <tr> rows regardless of tbody/thead nesting.
    walkDescendants(node, (n) => {
      if (n.nodeName === "TR") rows.push(n);
    });
    if (rows.length === 0) return "";
    const cellText = (tr) => {
      const cells = [];
      walkDescendants(tr, (n) => {
        if (n.nodeName === "TD" || n.nodeName === "TH") cells.push(n);
      });
      return cells.map((c) => {
        // Turndown the cell content so inline links/formatting are preserved.
        const md = turndown.turndown(c.innerHTML || "");
        // Markdown tables need single-line cells — collapse newlines.
        return md.replace(/\|/g, "\\|").replace(/\s*\n+\s*/g, " ").trim();
      });
    };
    const matrix = rows.map(cellText);
    if (matrix.length === 0 || matrix[0].length === 0) return "";
    const colCount = Math.max(...matrix.map((r) => r.length));
    for (const r of matrix) while (r.length < colCount) r.push("");
    const header = matrix[0];
    const body = matrix.slice(1);
    const lines = [];
    lines.push(`| ${header.join(" | ")} |`);
    lines.push(`| ${Array(colCount).fill("---").join(" | ")} |`);
    for (const r of body) lines.push(`| ${r.join(" | ")} |`);
    return "\n\n" + lines.join("\n") + "\n\n";
  },
});

// Helpers: turndown's DOM is minimal, so walk childNodes manually.
function walkDescendants(node, visitor) {
  const children = node.childNodes || [];
  for (let i = 0; i < children.length; i++) {
    const c = children[i];
    if (visitor(c) === false) return;
    if (c.childNodes) walkDescendants(c, visitor);
  }
}

function findDescendant(node, predicate) {
  let found = null;
  walkDescendants(node, (n) => {
    if (predicate(n)) {
      found = n;
      return false;
    }
  });
  return found;
}

function findAllDescendants(node, predicate) {
  const out = [];
  walkDescendants(node, (n) => {
    if (predicate(n)) out.push(n);
  });
  return out;
}

function hasClass(node, cls) {
  if (!node.getAttribute) return false;
  const c = node.getAttribute("class") || "";
  return new RegExp(`(^|\\s)${cls}(\\s|$)`).test(c);
}

// Render Heretto video-player-wrapper as a structured markdown entry.
// DOM shape:
//   <div class="video-player-wrapper">
//     <div class="vimeo-embed"><iframe src="https://player.vimeo.com/video/XXX"></iframe></div>
//     <p class="video-title">Title</p>
//     <p class="video-desc">Description</p>
//     <p><em class="ph i">N</em> min <em class="ph i">M</em> sec</p>
//   </div>
turndown.addRule("video-player-wrapper", {
  filter: (node) =>
    node.nodeName === "DIV" && hasClass(node, "video-player-wrapper"),
  replacement: (_content, node) => {
    const iframe = findDescendant(node, (n) => n.nodeName === "IFRAME");
    const src = iframe?.getAttribute?.("src") || "";
    const vimeoId = (src.match(/\/video\/(\d+)/) || [])[1] || null;

    const titleEl = findDescendant(node, (n) => hasClass(n, "video-title"));
    const descEl = findDescendant(node, (n) => hasClass(n, "video-desc"));
    const title = titleEl?.textContent?.trim() || "";
    const desc = descEl?.textContent?.trim() || "";

    // Duration = last <p> that is not the title or desc paragraph.
    const paras = findAllDescendants(node, (n) => n.nodeName === "P");
    const durationEl = [...paras]
      .reverse()
      .find((p) => !hasClass(p, "video-title") && !hasClass(p, "video-desc"));
    const duration = durationEl
      ? durationEl.textContent.replace(/\s+/g, " ").trim()
      : "";

    const vimeoUrl = vimeoId ? `https://vimeo.com/${vimeoId}` : src;
    const parts = [];
    if (title) parts.push(`**${title}**`);
    if (duration) parts.push(`_(${duration})_`);
    if (desc) parts.push(`— ${desc}`);
    if (vimeoUrl) parts.push(`[Watch on Vimeo](${vimeoUrl})`);
    return `\n\n${parts.join(" ")}\n\n`;
  },
});

// Any remaining iframes (non-video-player-wrapper context) — render as a link
// with the hosting service name.
turndown.addRule("embedded-iframe", {
  filter: (node) => node.nodeName === "IFRAME",
  replacement: (_content, node) => {
    const src = node.getAttribute("src") || "";
    if (!src) return "";
    if (src.includes("vimeo.com")) {
      const id = (src.match(/\/video\/(\d+)/) || [])[1];
      const url = id ? `https://vimeo.com/${id}` : src;
      return `\n\n[Watch on Vimeo](${url})\n\n`;
    }
    if (src.includes("youtube.com") || src.includes("youtu.be")) {
      return `\n\n[Watch on YouTube](${src})\n\n`;
    }
    return `\n\n[Embedded content](${src})\n\n`;
  },
});

// Rewrite <img src> to local asset paths (assets/<uuid>.<ext>) when the asset
// has been downloaded via scripts/download-assets.mjs. The same applies to
// hyperlinked asset downloads (e.g. GIFs that are link targets rather than
// inline images).
turndown.addRule("rewrite-heretto-images", {
  filter: (node) => {
    if (node.nodeName !== "IMG") return false;
    const src = node.getAttribute("src") || "";
    return /acstech\.deploy\.heretto\.com\/v4\/deployments\//.test(src);
  },
  replacement: (_content, node) => {
    const src = node.getAttribute("src") || "";
    const alt = (node.getAttribute("alt") || "").replace(/\]/g, "");
    const local = lookupAssetPath(src);
    const target = local || src;
    return `![${alt}](${toRelativeAssetPath(target)})`;
  },
});

async function walk(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".json")) out.push(p);
  }
  return out;
}

function yamlEscape(s) {
  if (s == null) return '""';
  const str = String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `"${str}"`;
}

function yamlArray(values) {
  if (!values || values.length === 0) return "[]";
  return "\n" + values.map((v) => `  - ${yamlEscape(v)}`).join("\n");
}

function toAbsoluteLinks(html) {
  // Heretto pages emit several flavors of internal links. Rewrite them to
  // fully-qualified help.acst.com URLs so the markdown remains useful once
  // detached from the portal.
  return html
    .replace(/href="ministryplatform\//g, `href="${BASE_URL}ministryplatform/`)
    .replace(/href="\/en\/ministryplatform\//g, `href="${BASE_URL}ministryplatform/`)
    .replace(/href="\/ministryplatform\//g, `href="${BASE_URL}ministryplatform/`)
    .replace(/href="\/en\//g, `href="${BASE_URL}`);
}

function lookupAssetPath(url) {
  if (!HAS_ASSET_MAP) return null;
  // Exact URL match first (JWT-specific URL was recorded during asset scan).
  const exact = ASSET_URL_MAP[url];
  if (exact?.path) return exact.path;
  // Fall back to UUID-based lookup so expired/rotated JWTs still resolve.
  const uuidMatch = url.match(
    /acstech\.deploy\.heretto\.com\/v4\/deployments\/[^/]+\/object\/([0-9a-f-]+)/,
  );
  if (!uuidMatch) return null;
  const uuid = uuidMatch[1];
  for (const entry of Object.values(ASSET_URL_MAP)) {
    if (entry.uuid === uuid) return entry.path;
  }
  return null;
}

// Asset paths like "assets/xxx.png" are relative to the repo root. The docs
// tree is nested, so emit ../../../assets/xxx.png from each doc's depth.
// We will post-process these after turndown to correct the ../ prefix for
// each output file's depth. Placeholder marker keeps them identifiable.
const ASSET_PLACEHOLDER_PREFIX = "ASSET::";

function toRelativeAssetPath(target) {
  if (target.startsWith("assets/")) return ASSET_PLACEHOLDER_PREFIX + target;
  return target;
}

function fixAssetDepth(md, depth) {
  // depth = number of directories from docs/ root to this file
  // e.g. docs/help-topics/foo/bar.md → depth = 3 → needs "../../../assets/..."
  const prefix = "../".repeat(depth) + "assets/";
  return md.replace(
    new RegExp(ASSET_PLACEHOLDER_PREFIX + "assets/", "g"),
    prefix,
  );
}

async function loadAssetMap() {
  try {
    const s = await readFile(ASSETS_MAP_PATH, "utf8");
    const json = JSON.parse(s);
    ASSET_URL_MAP = json.urlMap || {};
    HAS_ASSET_MAP = Object.keys(ASSET_URL_MAP).length > 0;
    if (HAS_ASSET_MAP) {
      console.log(
        `[build] asset map loaded: ${Object.keys(ASSET_URL_MAP).length} URL variants`,
      );
    }
  } catch {
    HAS_ASSET_MAP = false;
    console.log(
      `[build] no asset map found at ${ASSETS_MAP_PATH} — image links will stay remote. Run "node scripts/download-assets.mjs" first for a self-contained corpus.`,
    );
  }
}

// Heretto renders each topic with an opening <h1> and a <p class="shortdesc">.
// We emit those ourselves in buildBody, so strip them from the HTML to avoid
// duplication.
function stripLeadingHeaderNoise(html) {
  return html
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, "")
    .replace(/<p[^>]*class="[^"]*shortdesc[^"]*"[^>]*>[\s\S]*?<\/p>/i, "");
}

// Heretto sometimes renders an in-body "Related tasks/concepts/reference"
// block that duplicates our explicit Related section. Detect it so we can
// suppress our own.
function htmlHasRelatedBlock(html) {
  return /<(?:section|div|ul)[^>]*class="[^"]*(?:related-links|relinfo|related-tasks|related-concepts)[^"]*"/i.test(
    html,
  );
}

function extractBreadcrumbs(content) {
  const crumbs = content.breadcrumbs || [];
  return crumbs
    .map((c) => c.title)
    .filter((t) => t && t !== "ACST Help Center");
}

function extractLastModified(content) {
  const meta = content.standardMetadata?.date?.lastModified?.value;
  if (!meta) return null;
  const n = Number(meta);
  if (!Number.isFinite(n)) return null;
  return new Date(n).toISOString();
}

function buildFrontmatter({ url, content, sourceSlug }) {
  const title = content.title || sourceSlug;
  const shortDescription = content.shortDescription || "";
  const lastModified = extractLastModified(content);
  const breadcrumbs = extractBreadcrumbs(content);
  // Source payloads occasionally have duplicate keyword entries (some pages
  // have the same 8-term block repeated 4-10 times). Deduplicate while
  // preserving first-seen order.
  const keywords = [...new Set((content.keywords || []).filter(Boolean))];
  const section = sourceSlug.split("/")[0];
  const topicType = content.type || "topic";

  const lines = ["---"];
  lines.push(`title: ${yamlEscape(title)}`);
  if (shortDescription) lines.push(`description: ${yamlEscape(shortDescription)}`);
  lines.push(`source_url: ${yamlEscape(url)}`);
  lines.push(`section: ${yamlEscape(section)}`);
  lines.push(`slug: ${yamlEscape(sourceSlug)}`);
  lines.push(`topic_type: ${yamlEscape(topicType)}`);
  if (content.topicId) lines.push(`topic_id: ${yamlEscape(content.topicId)}`);
  if (content.uuid) lines.push(`uuid: ${yamlEscape(content.uuid)}`);
  if (lastModified) lines.push(`last_modified: ${yamlEscape(lastModified)}`);
  if (breadcrumbs.length) lines.push(`breadcrumbs:${yamlArray(breadcrumbs)}`);
  if (keywords.length) lines.push(`keywords:${yamlArray(keywords)}`);
  lines.push(`source: MinistryPlatform Help Center (ACS Technologies)`);
  lines.push("---");
  return lines.join("\n");
}

function buildBody({ content, sourceSlug }) {
  const title = content.title || sourceSlug;
  const shortDescription = content.shortDescription || "";
  const rawHtml = content.content || "";
  const cleanedHtml = stripLeadingHeaderNoise(toAbsoluteLinks(rawHtml));
  const md = cleanedHtml ? turndown.turndown(cleanedHtml) : "";

  const parts = [`# ${title}`];
  if (shortDescription) parts.push(`> ${shortDescription}`);
  if (md.trim()) parts.push(md.trim());

  // Child page listing — valuable for hub pages with no body content.
  const children = (content.children || []).filter((c) => c?.title && c?.href);
  if (children.length) {
    parts.push("## Pages in this section");
    parts.push(
      children
        .map((c) => {
          const short = c.shortDescription ? ` — ${c.shortDescription}` : "";
          return `- [${c.title}](${BASE_URL}${c.href})${short}`;
        })
        .join("\n"),
    );
  }

  // Only add our Related section if the HTML didn't already render one.
  const related = (content.relatedLinks || []).filter((r) => r?.title && r?.href);
  if (related.length && !htmlHasRelatedBlock(rawHtml)) {
    parts.push("## Related");
    parts.push(
      related.map((r) => `- [${r.title}](${BASE_URL}${r.href})`).join("\n"),
    );
  }

  return parts.join("\n\n") + "\n";
}

async function main() {
  await loadAssetMap();
  const files = await walk(RAW_DIR);
  console.log(`[build] ${files.length} cached pages`);
  await mkdir(DOCS_DIR, { recursive: true });

  let written = 0;
  let skipped = 0;

  for (const f of files) {
    const sourceSlug = path
      .relative(RAW_DIR, f)
      .replace(/\.json$/, "");
    const payload = JSON.parse(await readFile(f, "utf8"));
    const content = payload?.content;
    if (!content) {
      skipped++;
      continue;
    }
    const url = `${BASE_URL}ministryplatform/${sourceSlug}`;
    const md = [
      buildFrontmatter({ url, content, sourceSlug }),
      "",
      buildBody({ content, sourceSlug }),
    ].join("\n");

    const outPath = path.join(DOCS_DIR, `${sourceSlug}.md`);
    await mkdir(path.dirname(outPath), { recursive: true });
    // Compute this file's depth from repo root for asset path resolution.
    // Depth = number of directory segments above the file (docs/ itself counts).
    const depth = outPath.split(path.sep).length - 1;
    const finalMd = fixAssetDepth(md, depth);
    await writeFile(outPath, finalMd);
    written++;
  }

  console.log(`[build] wrote ${written} md files, skipped ${skipped}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
