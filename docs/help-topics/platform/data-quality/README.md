---
title: "Data Quality"
description: "Tools, views, logs, and step-by-step procedures for identifying and correcting data problems in MinistryPlatform, plus guidance on backups and disaster recovery."
section: "help-topics"
path: "docs/help-topics/platform/data-quality"
type: "section-index"
page_count: 26
source: MinistryPlatform Help Center (ACS Technologies)
---

# Data Quality

This section covers everything needed to keep a MinistryPlatform database clean and trustworthy. Topics span proactive monitoring (built-in "Fix:" views, reports, and a graded Data Health Report Card), reactive cleanup (correcting records misassigned to the Default Contact, fixing mismatched people records, mass-updating city names, and tracking down incorrectly edited records via the Audit Log), and infrastructure protection (SQL maintenance plans, SSL certificate backups, and the SSRS encryption key). Supplementary video resources and a best-practices guide round out the section.

## Key concepts

- **Default Contact** — A system placeholder contact used when an anonymous submission cannot be matched to an existing record. Minimizing records assigned to the Default Contact is a primary data quality goal.
- **Data Quality Views** — Built-in page views prefixed with "Fix:" that surface records needing review (duplicate donor records, duplicate participant records, mismatched households, etc.). Accessible to members of the Data Quality Team User Group.
- **Audit Log** — A per-record change history available on every page in MinistryPlatform. Tracks field-level previous and new values, the user who made the change, and impersonation context. Retention policies apply (90 days for high-volume areas; 15 years for others).
- **Activity Log and Export Log** — System-level logs that complement the Audit Log by recording platform activity and data exports respectively.
- **Data Health Report Card** — A graded scorecard available on the MinistryPlatform Customer Portal that benchmarks database health against key metrics.
- **SQL Maintenance Plans** — Scheduled backup jobs created at installation (Full, Log, and Weekly plans) that protect the MinistryPlatform and ReportServer databases.

## Pages

### Assessment and monitoring

- [Data Quality Best Practices](data-quality-best-practices.md) — Actionable guidance for keeping the database current, including minimum standards for adding records, using online giving and check-in data for updates, and empowering a data steward.
- [Data Quality Views](data-quality-views.md) — Reference table of all "Fix:" views, what each one surfaces, and which page it lives on.
- [Data Quality Reports](data-quality-reports.md) — Overview of the two built-in reports that help evaluate and improve data quality.
- [Data Health Report Card](data-health-report-card.md) — How to use the Customer Portal report card to benchmark and improve database health.
- [Data Quality Videos](data-quality-videos.md) — Video resources covering data quality concepts and workflows.

### Logging and audit trails

- [Audit Log](audit-log.md) — How the per-record Audit Log works, retention policies, impersonation context, and best practices for API integrations.
- [Activity Log](activity-log.md) — Overview of the platform-level Activity Log: what it captures, where to find it, and how it runs.
- [Export Log](export-log.md) — What the Export Log tracks, where to find it, and its fields.

### Fixing data quality issues

- [Fix Mismatched People Records](fix-data-quality-issues/fix-mismatched-people-records.md) — How mismatched Contact/Person/Household relationships occur and how to resolve them.
- [Search for Incorrectly Updated Records](fix-data-quality-issues/search-for-incorrectly-updated-records.md) — Using the User Audit Log Detail report to locate a record that was incorrectly edited.
- [Mass Update City Names](fix-data-quality-issues/mass-update-city-names.md) — Using the Assign tool to bulk-correct imported city name errors.

### Correcting Default Contact records

- [Records Assigned to the Default Contact](fix-data-quality-issues/records-assigned-to-the-default-contact.md) — Explains how anonymous submissions land on the Default Contact and the matching logic that determines assignment.
- [Correct Donations](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-dontations.md) — Move donation records from the Default Contact to the correct contact.
- [Correct Event Participants](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-event-participants.md) — Reassign event participant records from the Default Contact.
- [Correct Form Responses](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-form-responses.md) — Reassign form response records from the Default Contact.
- [Correct Group Inquiries](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-inquiries.md) — Reassign group inquiry records from the Default Contact.
- [Correct Group Participants](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-participants.md) — Reassign group participant records from the Default Contact.
- [Correct Opportunity Responses](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-opportunity-responses.md) — Reassign opportunity response records from the Default Contact.
- [Correct Pledges](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-pledges.md) — Reassign pledge records from the Default Contact.
- [Correct Prayer & Feedback Requests](fix-data-quality-issues/records-assigned-to-the-default-contact/correct-prayer--feedback-requests.md) — Reassign prayer and feedback request records from the Default Contact.

### Backups and disaster recovery

- [Backups](backups.md) — Overview of critical data components (SQL databases, file storage, SSRS encryption key, SSL certificate, custom apps) and suggested backup strategies.
- [Maintenance Plans](backups/maintenance-plans.md) — Details on the three SQL Maintenance Plan types: MinistryPlatform Full, MinistryPlatform Log, and MinistryPlatform Weekly.
- [Checking Your Backups](backups/maintenance-plans/checking-your-backups.md) — How to manually verify that full (.bak) and transaction log (.trn) backup files are being created.
- [Confirm Your Backup Destination](backups/maintenance-plans/confirm-your-backup-destination.md) — How to confirm the destination folder configured for SQL Maintenance Plan backup jobs.
- [Back Up an SSL Certificate](backups/back-up-an-ssl-certificate.md) — Step-by-step process for exporting and storing an SSL certificate backup.
- [SSRS Encryption Key](backups/ssrs-encryption-key.md) — What the SSRS encryption key is and how to back it up.

## Typical workflows

**Routine data hygiene** — Review Data Quality Views ("Fix:" views) on a regular cadence, act on flagged records, and subscribe to view-based notifications to stay current without manual polling.

**Cleaning up Default Contact records** — Start with the Records Assigned to the Default Contact overview page to understand the matching logic, then work through the record-type-specific correction pages (donations, events, groups, forms, pledges, etc.) to reassign records to their correct contacts.

**Investigating a data error** — Use the Audit Log on the affected record to see field-level changes and who made them. If the specific record is unknown, use the Search for Incorrectly Updated Records workflow via the User Audit Log Detail report.

**Disaster recovery preparation** — Follow the Backups overview to identify all critical components, configure SQL Maintenance Plans, verify backup destinations, and store the SSRS encryption key and SSL certificate backups in the database backup folder so they are included in nightly off-site jobs.

## Related sections

- `docs/help-topics/platform/contacts--related-records` — Contacts, households, participants, and the Combine Contacts tool referenced in data quality views.
- `docs/help-topics/tools` — Assign Donor and Assign Participant tools used during data cleanup workflows.
- `docs/help-topics/platform/communications` — Notifications for views and selections, used to automate data quality monitoring alerts.
- `docs/help-topics/support--services/customer-portal` — The Customer Portal home for the Data Health Report Card.
