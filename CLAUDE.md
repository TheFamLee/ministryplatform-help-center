# MinistryPlatform Help Center — Agent Guide

You are working inside a reference corpus that mirrors the MinistryPlatform Help Center (help.acst.com/en/ministryplatform) as markdown. Use it to answer MP questions; do not guess.

## What this repo is

- 1,196 individual help-center pages, one markdown file each.
- 66 curated section READMEs summarizing each area with key concepts, page groupings, and typical workflows.
- 905 mirrored binary assets (images, GIFs, diagrams) served from `assets/` via relative paths.
- 35 Vimeo video entries with titles/descriptions/durations (videos themselves play on Vimeo).
- Every page carries YAML frontmatter: `title`, `description`, `source_url`, `breadcrumbs`, `topic_id`, `last_modified`, `keywords`.

Coverage is verified 100% against the portal's canonical `/api/structure/ministryplatform` endpoint. Source: © ACS Technologies, mirrored with permission.

## How to query this corpus

Retrieval-at-query-time — **do not** preload the whole tree.

1. Start at `llms.txt` (repo root) for the flat index of every file.
2. For broad questions, read the relevant `docs/<section>/README.md` first — it groups pages thematically with one-line summaries.
3. Drill into specific page files only when you need detail. Use `Read` or `Grep`, not `cat`/`grep`.
4. Every page's frontmatter includes `source_url` — cite that when answering users so they can verify on the live portal.

Section READMEs are at (count = number of content pages, not including READMEs):

- `docs/help-topics/README.md` (1,136) — the main product-reference tree
  - `.../platform/README.md` (604) — core MP web application
  - `.../pocketplatform/README.md` (109) — mobile app
  - `.../widgets/README.md` (85) — embeddable web widgets
  - `.../batch-manager-tool-bmt/README.md` (44) — contribution batch tool
  - `.../check-in-suite/README.md` (57) — check-in kiosks
  - `.../connect-suite/README.md` (49) — mobile-friendly portals
  - `.../tools/README.md` (47) — built-in MP tools
  - `.../integrations/README.md` (46) — third-party integrations
  - `.../reports/README.md` (26) — SSRS reports
  - `.../get-started/README.md` (28) — new-user orientation
  - `.../support--services/README.md` (38) — ACS support pathways
  - `.../cloudservices/README.md` (9) — CloudServices add-on
- `docs/guides/README.md` (43) — multi-page walkthroughs (Twilio, PDS migration, etc.)
- `docs/developer-resources/README.md` (12) — REST API, OAuth, Swagger, .NET wrapper
- `docs/video-library/README.md` (1 page + 35 video catalog entries)
- `docs/whats-new/README.md` (2)
- `docs/widget-configurator/README.md` (1)
- `docs/privacy--security/README.md` (1)

## Things to know before answering

- **Source typos are preserved.** `_discovery/source-issues.md` lists known typos and content defects that originate at help.acst.com — we did not "fix" them in the mirror. If a user reports something weird, check that file first.
- **Vimeo videos are external.** We have titles/descriptions; the actual video plays on Vimeo. Direct users to the live portal or the Vimeo URL — don't attempt transcripts.
- **Some pages link to `.dita` files.** Those are internal Heretto topic IDs that never got a portal URL; they're dead ends on the live portal too. Don't chase them.
- **`assets/` images resolve via relative paths** (e.g., `../../../../assets/<uuid>.png`). Depth is computed by the build script; just follow the link.
- **Backdated content is preserved as-is.** Some pages describe features marked "coming soon" relative to their last-modified date. Use the `last_modified` field to judge recency.

## Refreshing the corpus

If the user reports a page is out of date, or at user request:

```bash
npm install            # once per machine
npm run all            # discover → crawl → assets → build → enrich → index
```

Individual steps:
- `npm run discover` — regenerate URL manifest from `help.acst.com/en/ministryplatform/sitemap.xml`
- `npm run crawl` — fetch pages via `/api/content/<path>` (cached by slug; `RECRAWL=1` to force refetch)
- `npm run assets` — download Heretto-hosted images to `assets/` (cached by UUID)
- `npm run build` — convert cached payloads to markdown
- `npm run enrich` — rebuild `docs/video-library/README.md` with grouped video catalog
- `npm run index` — regenerate `llms.txt`
- `node scripts/validate.mjs` — verify asset + link integrity

## Directory layout

```
docs/                          # the corpus — markdown you should query
assets/                        # locally-mirrored images (320MB)
scripts/                       # build pipeline (ESM Node, deps: turndown + gfm)
_discovery/
  urls.json                    # sitemap-derived URL manifest
  assets.json                  # URL → local asset map
  source-issues.md             # known source-side defects
  playwright/                  # canonical structure API snapshot
  raw/                         # cached API payloads (gitignored — 85MB)
llms.txt                       # Context7 navigation index
CLAUDE.md                      # this file
NOTICE.md                      # source attribution + permission statement
README.md                      # human-facing entry point
```

## When Context7 MCP is available

This repo is designed to be queried via Context7 MCP. If the user is coding against MinistryPlatform and asks an MP question, prefer Context7 retrieval over live web requests. The Context7 library slug (once published) will be the primary access path; local files are the fallback.
