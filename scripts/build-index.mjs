// Generate llms.txt at the repo root — an index of every doc file, grouped
// by top-level section, following https://llmstxt.org/ conventions.

import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const DOCS_DIR = "docs";

const SECTION_ORDER = [
  "help-topics",
  "guides",
  "video-library",
  "whats-new",
  "widget-configurator",
  "developer-resources",
  "privacy--security",
];

const SECTION_LABELS = {
  "help-topics": "Help Topics",
  guides: "Guides",
  "video-library": "Video Library",
  "whats-new": "What's New",
  "widget-configurator": "Widget Configurator",
  "developer-resources": "Developer Resources",
  "privacy--security": "Privacy & Security",
};

async function walk(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

function parseFrontmatter(md) {
  const m = /^---\n([\s\S]*?)\n---/.exec(md);
  if (!m) return {};
  const obj = {};
  for (const line of m[1].split("\n")) {
    // Only simple scalar lines. Arrays are emitted as indented list items and ignored here.
    const km = /^([a-z_]+):\s*"(.*)"\s*$/.exec(line);
    if (km) obj[km[1]] = km[2];
  }
  return obj;
}

async function main() {
  const files = (await walk(DOCS_DIR)).sort();
  const bySection = new Map();
  for (const f of files) {
    const md = await readFile(f, "utf8");
    const fm = parseFrontmatter(md);
    const rel = path.relative(".", f);
    const section = fm.section || rel.split(path.sep)[1] || "_other";
    const title = fm.title || path.basename(f, ".md");
    const desc = fm.description || "";
    const isSectionIndex = fm.type === "section-index" || path.basename(f) === "README.md";
    (bySection.get(section) ?? bySection.set(section, []).get(section)).push({
      title,
      desc,
      rel,
      isSectionIndex,
    });
  }

  const ordered = [
    ...SECTION_ORDER.filter((s) => bySection.has(s)),
    ...[...bySection.keys()].filter((s) => !SECTION_ORDER.includes(s)),
  ];

  const totalPages = files.filter((f) => path.basename(f) !== "README.md").length;
  const totalIndexes = files.length - totalPages;

  const out = [];
  out.push("# MinistryPlatform Help Center");
  out.push("");
  out.push(
    "> Markdown reference corpus scraped from the MinistryPlatform Help Center " +
      "(help.acst.com/en/ministryplatform), structured for ingestion by Context7 MCP " +
      "and direct LLM consumption. Each page preserves its source URL, topic type, " +
      "last-modified timestamp, and breadcrumb trail in YAML frontmatter.",
  );
  out.push("");
  out.push(`Total pages: ${totalPages}`);
  out.push(`Section/subsection READMEs: ${totalIndexes}`);
  out.push("");
  out.push(
    "Each section below lists its section-level READMEs first (these are curated " +
      "summaries with page groupings, key concepts, and workflows), followed by the " +
      "flat list of every individual page.",
  );
  out.push("");

  for (const section of ordered) {
    const list = bySection.get(section).sort((a, b) => a.rel.localeCompare(b.rel));
    const indexes = list.filter((x) => x.isSectionIndex);
    const pages = list.filter((x) => !x.isSectionIndex);

    out.push(`## ${SECTION_LABELS[section] ?? section}`);
    out.push("");

    if (indexes.length) {
      out.push(`### Section READMEs (${indexes.length})`);
      out.push("");
      for (const item of indexes) {
        const suffix = item.desc ? ` — ${item.desc}` : "";
        out.push(`- [${item.title}](${item.rel})${suffix}`);
      }
      out.push("");
    }

    out.push(`### Pages (${pages.length})`);
    out.push("");
    for (const item of pages) {
      const suffix = item.desc ? ` — ${item.desc}` : "";
      out.push(`- [${item.title}](${item.rel})${suffix}`);
    }
    out.push("");
  }

  await writeFile("llms.txt", out.join("\n"));
  console.log(
    `[index] wrote llms.txt — ${totalPages} pages + ${totalIndexes} section READMEs across ${ordered.length} sections`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
