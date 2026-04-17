# Source-Side Issues (for ACS Technologies)

This list enumerates typos, incomplete content, and other defects found during QA audits of the scraped MinistryPlatform Help Center corpus that originate in the **source pages** at help.acst.com — not artifacts of our HTML→markdown conversion. They are preserved as-is in the corpus to maintain provenance parity with the portal.

If you (the MinistryPlatform customer maintaining this corpus) want them corrected at the source, forward this list to ACS Technologies Help Center editors. Once ACS updates the source, re-run `npm run all` to pick up the corrections.

Each issue is identified by corpus file path (the markdown file that mirrors the source page) and the corresponding source URL.

## Typos

| Corpus file | Source URL (append to help.acst.com) | Issue |
| --- | --- | --- |
| `docs/help-topics/platform/data-quality/activity-log.md` (line 92) | `/en/ministryplatform/help-topics/platform/data-quality/activity-log` | `Rreview` → should be `Review` |
| `docs/help-topics/platform/notifications/background-check-notifications.md` (line 84) | `/en/ministryplatform/help-topics/platform/notifications/background-check-notifications` | `group rarticipant` → should be `group participant` |
| `docs/help-topics/platform/contacts--related-records/households-or-families/addresses.md` (line 59) | `/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses` | `Third-praty` → should be `Third-party` |
| `docs/help-topics/cloudservices/contact-status-management.md` (line 90) | `/en/ministryplatform/help-topics/cloudservices/contact-status-management` | `Reivew` → should be `Review` |
| `docs/help-topics/connect-suite/care-connect/care-connect-dashboard.md` (lines 39, 58) | `/en/ministryplatform/help-topics/connect-suite/care-connect/care-connect-dashboard` | `Case Cases` / `Case Case` → should be `Care Cases` / `Care Case` |
| `docs/help-topics/tools/background-check-request-tool.md` | `/en/ministryplatform/help-topics/tools/background-check-request-tool` | `Protect My Minsitry` → should be `Protect My Ministry` |

## Content defects

| Corpus file | Source URL | Issue |
| --- | --- | --- |
| `docs/developer-resources/developer-resources/swagger-ui.md` (line ~38) | `/en/ministryplatform/developer-resources/developer-resources/swagger-ui` | Sentence missing a verb: "developers and non-developers to interact with the API" — likely missing "can" (→ "developers and non-developers can interact with the API"). |
| `docs/developer-resources/developer-resources/rest-api/tables.md` (lines ~76-77) | `/en/ministryplatform/developer-resources/developer-resources/rest-api/tables` | SQL filter example missing closing single-quote: `...OR Last_Name='Administrator` should be `...OR Last_Name='Administrator'`. |
| `docs/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions.md` (lines ~443, 517) | `.../sql-functions` | MAX and SUM sections describe behavior mismatching the example (text describes one function, code demonstrates another). |
| `docs/help-topics/platform/customizations/extending-the-platform/table-lookup-convention.md` (line ~85) | `.../table-lookup-convention` | SQL example uses `-` (minus) instead of `=` (equals) in a WHERE clause: `WHERE P.Participant_ID - Contacts.Participant_Record`. |
| `docs/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/complex-comparisons.md` | `.../complex-comparisons` | "Multiple Value Comparisons" (lines ~38-68) and "BETWEEN (With Range)" (lines ~70-86) cover nearly identical material with duplicated screenshots. |
| `docs/help-topics/platform/events/event-management/create-an-event.md` | `.../event-management/create-an-event` | In-page anchor link to "Special Considerations for Events" points to `#reference-6008` which no longer exists; actual section is around line 230. |
| `docs/help-topics/platform/events/products--options/create-a-product.md` | `.../products--options/create-a-product` | Product Fields section ends without a clear closing — looks truncated mid-reference. |
| `docs/help-topics/platform/church-structure/accounting-companies.md` | `.../church-structure/accounting-companies` | Step-by-step procedure ends after step 6 without a clear completion/Related section. Might be incomplete. |
| `docs/help-topics/integrations/onlinegiving.org/onlinegiving.org-giving.md` (~lines 70-74) | `.../integrations/onlinegiving.org/onlinegiving.org-giving` | "Field Mappings" section has image references but no explanatory text. |

## Orphan internal references

These source pages include links to Heretto DITA topic files (`.dita` targets) that are not surfaced as portal URLs, so they cannot be followed by readers.

| Corpus file | Source URL | Dead target |
| --- | --- | --- |
| `docs/help-topics/platform/customizations/views.md` | `.../customizations/views` | `r_mp_views_faq.dita` |
| `docs/help-topics/platform/customizations/views/advanced-techniques-for-views.md` | `.../views/advanced-techniques-for-views` | `r_mp_views_faq.dita` |
| `docs/help-topics/platform/customizations/views/best-practices-for-views.md` | `.../views/best-practices-for-views` | `r_mp_views_faq.dita` |
| `docs/help-topics/integrations/accounting.md` (line ~52) | `.../integrations/accounting` | `c_mp_int_june_12_2024.dita` in a repository path |

## Cross-product links under `/en/giving/`

The `whats-new` landing page links to release notes under `/en/giving/` (MP eGiving) and `/ministryplatform/` without the `/en/` prefix. These cross-product links work in the portal but point outside the scope of this MP-only corpus. They are preserved in the source text but not mirrored.

## How to fix

1. Send this file to the ACS Technologies documentation team.
2. Wait for source updates to be published.
3. Re-run `npm run all` (or `RECRAWL=1 npm run crawl && npm run build && npm run index`) to refresh the corpus.
