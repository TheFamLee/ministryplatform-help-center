// Validate the built corpus:
//   1. Every local asset reference (assets/<uuid>.<ext>) resolves to a real file.
//   2. Every intra-repo relative link (../ paths into docs/) resolves.
//   3. Pages with suspiciously small bodies are flagged.
//   4. Turndown artifacts (e.g. <div, xmlns) are flagged.
//
// Writes _discovery/validate-report.json.

import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const DOCS_DIR = "docs";
const REPORT = "_discovery/validate-report.json";

const SMALL_BODY_THRESHOLD = 300; // chars of body (excl. frontmatter)
const ARTIFACT_PATTERNS = [
  /<div\b/i,
  /xmlns:/i,
  /<\/section>/i,
  /<\/article>/i,
  /<span\b/i,
];

async function walk(d, out = []) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.name.endsWith(".md")) out.push(p);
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

function splitFrontmatter(md) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(md);
  if (!m) return { frontmatter: "", body: md };
  return { frontmatter: m[1], body: md.slice(m[0].length) };
}

function extractLinks(body) {
  // Match ![alt](url) and [text](url)
  const imgs = [...body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => ({
    kind: "img",
    url: m[1],
  }));
  const links = [...body.matchAll(/(?<!!)\[[^\]]+\]\(([^)]+)\)/g)].map((m) => ({
    kind: "link",
    url: m[1],
  }));
  return [...imgs, ...links];
}

function resolveRelative(fromFile, target) {
  // From: docs/help-topics/foo/bar.md → base dir = docs/help-topics/foo
  const baseDir = path.dirname(fromFile);
  return path.resolve(baseDir, target);
}

async function main() {
  const files = await walk(DOCS_DIR);
  const report = {
    filesAudited: files.length,
    missingAssets: [],
    brokenInternalLinks: [],
    smallBodies: [],
    turndownArtifacts: [],
    emptyPages: [],
  };

  for (const f of files) {
    const md = await readFile(f, "utf8");
    const { body } = splitFrontmatter(md);

    // Flag small bodies (excluding pure section-index hub pages)
    if (body.trim().length < SMALL_BODY_THRESHOLD) {
      report.smallBodies.push({ file: f, bytes: body.trim().length });
    }
    if (body.trim().length === 0) report.emptyPages.push({ file: f });

    // Flag HTML artifacts
    for (const re of ARTIFACT_PATTERNS) {
      if (re.test(body)) {
        report.turndownArtifacts.push({ file: f, pattern: String(re) });
        break;
      }
    }

    const links = extractLinks(body);
    for (const { kind, url } of links) {
      if (/^https?:/i.test(url)) continue; // external — skip
      if (url.startsWith("mailto:") || url.startsWith("tel:")) continue;
      if (url.startsWith("#")) continue; // in-page anchor
      const [pathPart] = url.split("#");
      if (!pathPart) continue;
      const resolved = resolveRelative(f, pathPart);

      // Asset under repo root ../.../assets/
      if (resolved.includes("/assets/")) {
        if (!(await exists(resolved))) {
          report.missingAssets.push({ file: f, url, resolved });
        }
        continue;
      }
      // Skip Heretto-internal DITA topic references that leaked into content.
      // Also skip emails and free-form parenthetical text that turndown may
      // have misparsed as a link target.
      if (/\.dita(\?|#|$)/i.test(url)) continue;
      if (/@/.test(url) && !/^[/.]/.test(url)) continue; // plain email addr
      if (!/\.(md|html)$/i.test(pathPart) && !pathPart.endsWith("/")) continue;

      // Internal doc link
      if (resolved.endsWith(".md") || resolved.includes("/docs/")) {
        const candidates = [resolved];
        if (!resolved.endsWith(".md")) candidates.push(resolved + ".md");
        let ok = false;
        for (const c of candidates) if (await exists(c)) { ok = true; break; }
        if (!ok) report.brokenInternalLinks.push({ file: f, url, resolved });
      }
    }
  }

  await writeFile(REPORT, JSON.stringify(report, null, 2));

  console.log(`[validate] audited ${report.filesAudited} files`);
  console.log(`  missing assets:           ${report.missingAssets.length}`);
  console.log(`  broken internal links:    ${report.brokenInternalLinks.length}`);
  console.log(`  small bodies (<${SMALL_BODY_THRESHOLD} chars): ${report.smallBodies.length}`);
  console.log(`  empty bodies:             ${report.emptyPages.length}`);
  console.log(`  turndown artifacts:       ${report.turndownArtifacts.length}`);
  console.log(`  → report: ${REPORT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
