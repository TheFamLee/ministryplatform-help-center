---
title: "Reports"
description: "Documentation for MinistryPlatform's SQL Server Reporting Services (SSRS)-based reporting system, covering built-in report catalogs by functional area, report management, subscriptions, configuration, troubleshooting, and release notes."
section: "help-topics"
path: "docs/help-topics/reports"
type: "section-index"
page_count: 26
source: MinistryPlatform Help Center (ACS Technologies)
---

# Reports

MinistryPlatform delivers reports through SQL Server Reporting Services (SSRS). Each report is composed of an RDL file stored on the SSRS server, a metadata record in the MinistryPlatform Setup Area (which controls the file location, page deployment, and security role access), and one or more stored procedures in the MinistryPlatform database. Reports are surfaced within the application on a per-page basis and can be run, exported, and scheduled from the report viewer.

The section covers the full catalog of built-in reports organized by functional area — contributions, contacts, households, events, communications, ministries, products, and more — along with administrative tools for deploying reports to pages, subscribing to scheduled deliveries, tuning configuration settings, and resolving common issues. Catholic instances of MinistryPlatform also have a dedicated set of sacramental reports.

## Key concepts

- **SSRS-based reports** — All reports run through Microsoft SQL Server Reporting Services. The report viewer is embedded in MinistryPlatform; some reports require a browser other than Chrome due to .NET dependencies.
- **Report metadata record** — Found under System Setup > Reports, this record controls which pages a report appears on, which security roles can access it, and the RDL file name and location. Do not edit the record directly unless experienced with SSRS.
- **Selected reports** — Reports with "Selected" in the title operate on the current MP selection and are only valid on specific pages. Contact Support before deploying them elsewhere.
- **Subscriptions** — Reports can be scheduled for automatic delivery by email or file archive via Microsoft Reporting Services subscriptions.
- **Configuration settings** — Several SSRS configuration settings (e.g., `CurrentCampaignFilters`) control global report behavior and are managed under Administration > Configuration Settings.

## Pages

### Contributions reports

- [Contributions Reports](contributions-reports.md) — Full catalog of giving and stewardship reports available in the Contributions section, including campaign dashboards, pledge tracking, donor statements, and deposit summaries.
- [Donor Standard Statement](contributions-reports/donor-standard-statement.md) — Details on the standard donor giving statement report and its parameters.
- [Selected Campaign Fulfillment Report](contributions-reports/selected-campaign-fulfillment-report.md) — Report showing fulfillment status for selected pledge campaigns.

### Contact & household reports

- [Contact Reports](contact-reports.md) — Reports on the Contacts page, including nametags, mail merge (family detail, one per family), and contact-level exports.
- [Household Reports](household-reports.md) — Reports on the Households/Families page, including donation summary exports, household source analysis, and new/returning household tracking.

### Attendance, groups & ministry reports

- [Participants & Participation Reports](participants--participation-reports.md) — Reports on the Participants/Members page covering new participants by week, participant analysis, response summaries, and background check status.
- [Ministry Group & Congregation Reports](ministry-group--congregation-reports.md) — Reports for ministry groups and congregations, including the 3D Ministry Grid, care log summary, and congregation summary.

### Events & facilities reports

- [Events & Facilities Reports](events--facilities-reports.md) — Reports in the Events and Facilities sections, including room use forecasts, servicing analysis, and selected event reports.

### Communication reports

- [Communication Reports](communication-reports.md) — Reports in the Communications section, including communications summary, feedback reports, feedback summary, and planned contact listings.
- [Run the SMS Usage Report](communication-reports/run-the-sms-usage-report.md) — Step-by-step guide for running the SMS usage report.

### Products & payments reports

- [Products & Payments Reports](products--payments-reports.md) — Reports specific to the Products & Payments section for tracking product and payment activity.

### Sacramental reports (Catholic instances)

- [Sacramental Reports](sacramental-reports.md) — Overview of reports available in Catholic instances of MinistryPlatform for tracking sacramental records.
- [Selected Sacrament Certificates](sacramental-reports/selected-sacrament-certificates.md) — Parameters and preview for the Selected Sacrament Certificates and Landscape reports.
- [Selected Sacrament Export](sacramental-reports/selected-sacrament-export.md) — Export sacramental data for selected records.
- [Selected Sacrament Notification Letter](sacramental-reports/selected-sacrament-notification-letter.md) — Generate notification letters for selected sacramental records.

### Administration reports

- [Administration Reports](administration-reports.md) — Reports for platform administrators, including About This Page, Audit Log Search Selected, Data Quality Report, Deleted Record Research, Page Listing, Procedure Manual, and Supervisor List.
- [Compare & Combine Security Roles Report](compare--combine-security-roles-report.md) — Compare the rights and restrictions of two or more security roles and optionally combine them.

### Reference & discovery

- [Alphabetical List of Reports](alphabetical-list-of-reports.md) — Complete alphabetical index of all reports in MinistryPlatform with descriptions and the pages on which each report appears.
- [Comparable Reports to PDS Reports](comparable-reports-to-pds-reports.md) — Cross-reference for organizations migrating from PDS, mapping PDS reports to their MinistryPlatform equivalents.

### Report management & configuration

- [Deploy Reports to Pages](deploy-reports-to-pages.md) — How to add an existing report to additional pages via the Permitted Pages tab on the Report record.
- [Subscribe to Reports](subscribe-to-reports.md) — How to create SSRS subscriptions to deliver reports automatically by email or archive them to files on a schedule.
- [Reports Configuration Settings](reports-configuration-settings.md) — Configuration settings that control report behavior, such as active campaign filters.
- [Reports Troubleshooting](reports-troubleshooting.md) — Common issues and resolutions, including SSL certificate binding, browser compatibility, cache clearing, date formatting, and label printing.

### Release notes

- [November 2025](reports-release-notes/november-2025.md) — Two new reports, enhancements to standard statements and Catholic sacrament reports, and additional improvements.
- [November 2024](reports-release-notes/november-2024.md) — QCDs on statements, new Selected Campaign Fulfillment report, new report parameters, and removal of global filters for Catholic instances.
- [June 2024](reports-release-notes/june-2024.md) — Participant Type filtering by Member Status, Holy Orders grades on Baptism Certificates, deprecated legacy Sacraments Report, and bug fixes.

## Related sections

- [Help Topics](../README.md) — Parent section covering all MinistryPlatform help topics.
- [Contributions](../platform/contributions/README.md) — Contribution management pages where many giving reports originate.
- [Events](../platform/events/README.md) — Event management pages where event and facilities reports are available.
- [Communications](../platform/communications/README.md) — Communications pages where communication and procedure reports are available.
- [Platform / Advanced Users](../platform/README.md) — Advanced topics including database triggers referenced in reports troubleshooting.
