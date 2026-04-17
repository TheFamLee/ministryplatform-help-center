# Source Attribution

All help-center content in this repository is © ACS Technologies Group, Inc. The canonical source is the MinistryPlatform Help Center at <https://help.acst.com/en/ministryplatform>.

This repository is a markdown mirror created and maintained by Jason Lee of Northwoods Church (a MinistryPlatform customer) with permission from ACS Technologies, for the purpose of making MinistryPlatform documentation queryable by AI coding assistants (Claude Code, Cursor, Context7 MCP, and similar tools) that cannot otherwise retrieve content from the help-center portal (which blocks search-engine and bot crawlers).

Repository is hosted under Jason Lee's personal GitHub account (`TheFamLee`) as a public mirror available to the MinistryPlatform community.

## What's transformed

- Each page's rendered content (HTML body, title, breadcrumbs, metadata) is converted to markdown with YAML frontmatter.
- The `source_url` frontmatter field on every page points back to its canonical URL on help.acst.com. Please verify there.
- Binary assets (images, GIFs, diagrams) are mirrored to `assets/` keyed by their Heretto object UUID and linked via relative paths. These are exact copies of the assets delivered by the Heretto CDN at scrape time.

## What's not included

- Vimeo-hosted videos are not mirrored — the `docs/video-library/` pages include titles, descriptions, and direct Vimeo URLs; playback happens on Vimeo.
- Heretto-internal DITA topic files (`.dita` targets) that never received a portal URL are preserved as orphan links (they don't resolve on the live portal either).
- ACS branding, logos, and trademarks remain the property of ACS Technologies.

## For ACS Technologies

If you are an ACS Technologies representative and would like:

- **Ownership of this repository** — we are happy to transfer the GitHub repository and the Context7 library to an ACS-owned account. GitHub's repo-transfer feature preserves stars, issues, history, and sets up redirects automatically.
- **A specific page removed or corrected** — open an issue on this repository or contact the maintainers directly.
- **The project taken down entirely** — open an issue or contact the maintainers; we will respond promptly.

Known source-side issues (typos and content defects discovered during scraping) are catalogued in `_discovery/source-issues.md` for your team's reference — these were preserved verbatim in the mirror rather than silently corrected.

## For MinistryPlatform customers and developers

- Clone this repository for local reference.
- Point your AI coding assistants at it via Context7 MCP (see README for the library slug).
- The repository is not affiliated with, endorsed by, or officially supported by ACS Technologies. It is a community mirror maintained by a MinistryPlatform customer.
- Source-side defects should be reported directly to ACS Technologies through normal support channels, not to this repository's maintainers. We will, however, refresh the mirror after ACS publishes corrections.

## Scrape date

Last full corpus refresh: see the `last_modified` field on individual pages. The most recent timestamp among all pages represents the effective scrape date.
