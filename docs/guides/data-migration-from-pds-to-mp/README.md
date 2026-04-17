---
title: "Data Migration from PDS to MP"
description: "A start-to-finish guide for PDS parishes preparing and cleaning up their data before migrating to MinistryPlatform."
section: "guides"
path: "docs/guides/data-migration-from-pds-to-mp"
type: "section-index"
page_count: 11
source: MinistryPlatform Help Center (ACS Technologies)
---

# Data Migration from PDS to MP

This guide walks PDS parishes through every step required to successfully migrate to MinistryPlatform (MP). It begins with software and data prerequisites, moves through a structured cleanup process that removes duplicates, corrects fund activities, standardizes contact records, and resolves data discrepancies, and concludes with submitting an analysis report so the ACS Technologies team can schedule the actual migration. The cleanup steps are mandatory — skipping them results in the same data quality problems appearing inside MinistryPlatform.

## Key concepts

- **PDS Version 11 required** — the cleanup tooling is only available in the latest PDS release (or PDS OnDemand).
- **Church Office + Formation Office merge** — parishes using both products must share or merge data before cleanup begins.
- **Duplicate records** — duplicate Family and Member records must be combined in PDS; they cannot be easily corrected after migration.
- **Phone and email assignment** — contact information stored at the Family level must be moved to the correct Member records before migration; this cannot be easily fixed afterward.
- **Fund activities** — each fund group must have exactly one Charge activity and at least one Payment activity with correct totals.
- **Analysis report** — a Totals Worksheet submitted at the end signals readiness and gates entry into a migration wave.

## Pages (in recommended order)

### Preparation

- [Prepare Your PDS Data](prepare-your-pds-data.md) — Overview of why data cleanup is needed and what the process covers; start here.
- [Preliminary Steps](preliminary-steps.md) — Ensure PDS is updated to Version 11 and, if applicable, merge Church Office and Formation Office data.

### Cleanup

- [Clean Up Your PDS Data](clean-up-your-pds-data.md) — Hub page listing the six cleanup tasks in required order; attend the mandatory training call before starting.
- [Combine Duplicate Records](clean-up-your-pds-data/combine-duplicate-records.md) — Use PDS System Processes to automatically merge matching Family and Member records, then manually review potential duplicates.
- [Review Your Fund Activities](clean-up-your-pds-data/review-your-fund-activities.md) — Confirm each fund group has one Charge activity and at least one Payment activity with correct balances.
- [Assign Member Phones & Emails](clean-up-your-pds-data/assign-member-phones--emails.md) — Move phone numbers and email addresses from Family records to the appropriate Member records (critical; cannot be easily fixed post-migration).
- [Run the Clean Up Data Process](clean-up-your-pds-data/run-the-clean-up-data-process.md) — Execute the in-app cleanup tool to standardize types, keywords, sacrament types, sponsor types, and marital statuses.
- [Fix Data Discrepancies](clean-up-your-pds-data/fix-data-discrepancies.md) — Resolve issues surfaced by the cleanup tool, including families without members and members without families.
- [Confirm Your Data Cleanup](clean-up-your-pds-data/confirm-your-data-cleanup.md) — Generate and review the analysis report (Totals Worksheet) that documents cleanup completion.
- [Other Considerations](clean-up-your-pds-data/other-considerations.md) — Additional checks: envelope families, non-deductible fund activities, member-level donation separation, numeric-only ID numbers, and deceased member dates.

### Verification and Handoff

- [Completion of Data Cleanup](completion-of-data-cleanup.md) — Submit the Data Cleanup Completion Form and final Totals Worksheet to notify ACS Technologies (or your diocesan contact) that the parish is ready for migration.

## Typical workflow

1. Read [Prepare Your PDS Data](prepare-your-pds-data.md) to understand the full scope and objectives.
2. Complete [Preliminary Steps](preliminary-steps.md) — update PDS to Version 11 and merge Church/Formation data if needed.
3. Attend the mandatory PDS data cleanup training call, then open [Clean Up Your PDS Data](clean-up-your-pds-data.md) as your checklist.
4. [Combine Duplicate Records](clean-up-your-pds-data/combine-duplicate-records.md) — back up first, then merge duplicate families and members.
5. [Review Your Fund Activities](clean-up-your-pds-data/review-your-fund-activities.md) — correct any funds with missing or incorrect Charge/Payment activities.
6. [Assign Member Phones & Emails](clean-up-your-pds-data/assign-member-phones--emails.md) — reassign contact info from Family to Member records.
7. [Run the Clean Up Data Process](clean-up-your-pds-data/run-the-clean-up-data-process.md) — execute the automated standardization tool.
8. [Fix Data Discrepancies](clean-up-your-pds-data/fix-data-discrepancies.md) — resolve all flagged issues.
9. Work through [Other Considerations](clean-up-your-pds-data/other-considerations.md) — envelopes, non-deductible payments, member Env IDs, ID number formats, deceased dates.
10. [Confirm Your Data Cleanup](clean-up-your-pds-data/confirm-your-data-cleanup.md) — produce the final analysis report.
11. [Complete the data cleanup workflow](completion-of-data-cleanup.md) — submit the completion form and Totals Worksheet to schedule your migration wave.

## Related sections

- `docs/guides/` — other MinistryPlatform implementation guides (Twilio, complex donations, new user login).
- MinistryPlatform Help Center welcome and post-migration reference: see the "Welcome to the MP Help Center" and "Comparable Reports to PDS Reports" topics in the help-topics section.
