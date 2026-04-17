---
title: "Routines"
description: "Scheduled SQL Server Agent jobs that run nightly to automate data maintenance, engagement scoring, record promotion, and other background processing tasks in MinistryPlatform."
section: "help-topics"
path: "docs/help-topics/platform/routines"
type: "section-index"
page_count: 13
source: MinistryPlatform Help Center (ACS Technologies)
---

# Routines

MinistryPlatform Routines are scheduled SQL Server Agent jobs that execute automatically—typically nightly—under the job name "MinistryPlatform.Daily Routines." They automate repetitive maintenance work: cleaning up data inconsistencies, calculating engagement scores, moving group participants through promotion pipelines, syncing household records, and more. When a routine modifies a record, the Audit Log records the change under the username "SVC MNGR." Most routines run without manual intervention, but administrators with SQL Server access can view job history, check run status, or trigger a routine early through SQL Server Management Studio.

## Key concepts

- **SQL Server Agent jobs** — Routines are SQL jobs scheduled on the church's SQL Server instance. Viewing or restarting them requires SQL Server Management Studio access (a level-2 task).
- **SVC MNGR** — The system user identity written to the Audit Log whenever a routine creates or modifies a record.
- **Configuration settings** — Many routines are controlled by SERVICES and SSRS configuration settings in MinistryPlatform. Changing these values enables, disables, or tunes routine behavior without code changes.
- **Nightly cadence** — Most routines run once per day after hours. They can be triggered manually via SQL Server Agent when needed outside the normal schedule.

## Pages

### Data maintenance and quality

- [Data Quality Routine](./data-quality-routine.md) — Nightly cleanup covering contact syncing (donors, participants, users), email normalization, nickname population, contribution and pledge assignment, and group/participation housekeeping.
- [Household Updates Routine](./household-updates-routine.md) — Updates fields across Household records, including donation date summaries and congregation defaults.
- [Copy Shared Address Routine](./copy-shared-address-routine.md) — Detects households sharing an Address record and creates separate copies to prevent unintended address changes when one household moves.
- [Duplicate Finder Routine](./duplicate-finder-routine.md) — Scans the database for duplicate contact records and surfaces them for review and merging.

### Engagement scoring

- [Participant Engagement Routine](./participant-engagement-routine.md) — Updates the Participant Engagement field on each Participant record nightly; the result is available for use in custom views and queries.
- [Donor Engagement Routine](./donor-engagement-routine.md) — Updates the Donation Level and Donation Frequency fields on each Donor record nightly for use in user-defined views and reporting.

### People and group lifecycle

- [Promotion Routine](./promotion-routine.md) — Automatically moves group participants from one group to another based on age (weekly, age-in-months threshold) or date (a configured Promotion Date), covering both children's ministry and general group types.
- [Event Registration Routine](./event-registration-routine.md) — Manages event participant records for series registrations and turns off registration when an event's expected participant count is reached.
- [Group/Room Attended Routine](./grouproom-attended-routine.md) — Backfills Group ID and Room ID on historical Event Participant (attendance) records where those values are missing.
- [Background Check Routine](./background-check-routine.md) — Updates the Expired field on background check records marked "All Clear," using the Background Check Submitted and Started Date fields to determine expiration.

### Logging and audit support

- [Activity Log Routine](./activity-log-routine.md) — Supports Activity Log searches, management views, and related tasks driven by the nightly routine cycle.

### Reference and configuration

- [Routines Configuration Settings](./routines-configuration-settings.md) — Reference for all SERVICES and SSRS configuration settings that control routine behavior, including pledge assignment, notification templates, shared address handling, promotion mode, and more.
- [Routines FAQ](./routines-faq.md) — Answers common operational questions: how to view the routine schedule, check run history, identify SVC MNGR audit entries, manually trigger a routine, and recover from a missed nightly run.

## Typical workflows

**Checking whether last night's routines ran successfully**
1. Open SQL Server Management Studio and connect to the MinistryPlatform SQL Server.
2. Expand SQL Server Agent > Jobs.
3. Right-click "MinistryPlatform.Daily Routines" and select View History.
4. Green checkmarks indicate success; red circles indicate failure.
5. If a routine failed, right-click the job and select Start Job at Step 1 (preferably during off-peak hours).

**Configuring a promotion pipeline for children's ministry**
1. Set Age in Months to Promote, Promote Weekly, and Promote to Group on each Group record.
2. Set Auto Promote to Yes on each Group Participant record.
3. Verify Date of Birth is populated on Contact records for age-based promotion.
4. Use the SERVICES, WeeklyPromotionsByUpdate configuration setting to control whether promotion creates a new record or updates the existing one.

**Tuning nightly data behavior via configuration settings**
1. Navigate to Administration > Configuration Settings in MinistryPlatform.
2. Locate the relevant SERVICES or SSRS setting (see [Routines Configuration Settings](./routines-configuration-settings.md) for the full list).
3. Update the value; the change takes effect at the next nightly run.

## Related sections

- `docs/help-topics/platform/contributions` — Pledge and donation records affected by Data Quality and Donor Engagement routines.
- `docs/help-topics/platform/events/childrens-ministry/promotion` — Configuration guides for age-based and grade-based promotion that feed the Promotion Routine.
- `docs/help-topics/reports` — SSRS configuration settings referenced by several routines.
