---
title: "Tools"
description: "Reference documentation for MinistryPlatform's built-in tools — contextual actions that launch from page grids or open records to handle data cleanup, record management, financial operations, communications, attendance, and more."
section: "help-topics"
path: "docs/help-topics/tools"
type: "section-index"
page_count: 47
source: MinistryPlatform Help Center (ACS Technologies)
---

# Tools

MinistryPlatform tools are purpose-built actions accessible from the Tools menu on individual pages and records. Rather than requiring users to navigate through multiple screens to accomplish common tasks, each tool opens a focused interface that guides the user through a single operation — adding a family, merging duplicate contacts, importing donations, or building an email template, for example.

Access to every tool is controlled through security roles. SPoCs grant and revoke tool permissions from Administration > Security Roles and can see which tools are available on which pages via System Setup > Tools/Actions. Most tools also expose one or more configuration settings (documented in [Configuring Tools](configuring-tools.md)) that let SPoCs tailor default behavior for their environment.

## Key concepts

- **Tool access** — Users have no tool access by default. A SPoC must add individual tools to a security role and assign that role to the user. Changes take effect after the user refreshes their browser.
- **Page availability** — Each tool is registered to one or more permitted pages. A tool only appears in the Tools menu when the user is on a page where that tool is enabled.
- **Tool configuration settings** — Many tools read from the `TOOLS` or `CORETOOLS` configuration namespaces to set defaults (for example, `DefaultAddPaymentTypeID`, `AgeGroupTypeID`, or `GMapsAPI`). Settings typically refresh within 24 hours.
- **SPoC responsibilities** — System Point of Contact (SPoC) administrators are responsible for granting access, configuring settings, adding new tool records, and updating launch-page paths when tools are upgraded.

## Pages

### Configuration

- [Configuring Tools](configuring-tools.md) — How to grant user access, view tool availability by page, add new tools, configure existing tools, and reference all tool-level configuration settings.

### Record tools

Tools that create, update, or clean up contact, household, family, and related records.

- [Add/Edit Company Tool](addedit-company-tool.md) — Responsive interface to add or edit a company record; available on mobile.
- [Add/Edit Family Tool](addedit-family-tool.md) — Add or edit a family record, including age/grade group placement.
- [Add/Edit Sacrament Tool](addedit-sacrament-tool.md) — Add and edit sacrament records for contacts.
- [Combine Contacts Tool](combine-contacts-tool.md) — Merge duplicate contact records into a single record, with field-by-field selection of which data to keep.
- [Combine Households Tool](combine-households-tool.md) — Merge two household records into one.
- [Deceased Person Tool](deceased-person-tool.md) — Mark a contact as deceased and apply best-practice handling.
- [Inactivate Tool](inactivate-tool.md) — Inactivate or reactivate contact, participant, and household records.
- [Split Household Tool](split-household-tool.md) — Move one or more members out of a household into a new or existing household.

### Data and selection tools

Tools that operate on record selections across pages.

- [Transfer Selection Tool](transfer-selection-tool.md) — Copy, transfer, add to, or remove from a selection across pages; supports sharing selections with other users.
- [Trim Selection Tool](trim-selection-tool.md) — Narrow an existing selection by removing records that meet specified criteria.
- [Map My Selection Tool](map-my-selection-tool.md) — Plot a selection of records geographically on a map using address and geolocation data.
- [Transfer Responsibilities Tool](transfer-responsibilities-tool.md) — Reassign group leader, care-giver, and other responsibility records from one contact to another.

### Financial tools

Tools for managing donations, payments, batches, deposits, pledges, and envelope numbers.

- [Add A Payment Tool](add-a-payment-tool.md) — Add a payment for an event registration or apply a scholarship.
- [Assign Donor Tool](assign-donor-tool.md) — Link a donation to a specific donor record.
- [Assign Envelope Number Tool](assign-envelope-number-tool.md) — Assign giving envelope numbers to donor records.
- [Copy Batch Tool](copy-batch-tool.md) — Duplicate an existing donation batch.
- [Copy/Reverse Donation Tool](copyreverse-donation-tool.md) — Copy or reverse a posted donation record.
- [Copy/Reverse Payment Tool](copyreverse-payment-tool.md) — Copy or reverse a payment record.
- [Create Batch Tool](create-batch-tool.md) — Create a new donation batch.
- [Create Deposit Tool](create-deposit-tool.md) — Create a deposit from closed batches; includes Realm Accounting integration guidance.
- [Create Pledge Tool](create-pledge-tool.md) — Create a pledge record for a contact.
- [Deposit Export Tool](deposit-export-tool.md) — Export deposit data for GL and contributions reporting.
- [Donations & Pledges Import Tool](donations--pledges-import-tool.md) — Bulk-import donations and pledges from a CSV file; includes field definitions and error-download instructions.
- [Process Payments Tool](process-payments-tool.md) — Review a selection of payments and process them in batch.

### Event and attendance tools

Tools for event setup, room management, registration, and attendance tracking.

- [Add/Edit Event Tool](addedit-event-tool.md) — Add or edit an event record using a guided interface.
- [Assign Participant Tool](assign-participant-tool.md) — Add a participant to an event or group registration.
- [Event Metrics Tool](event-metrics-tool.md) — Record headcount and other custom metric values for an event.
- [Event Rooms & Groups Tool](event-rooms--groups-tool.md) — Add, update, or cancel room reservations and groups for a single event or an entire event series.
- [Group Attendance Tool](group-attendance-tool.md) — Mark attendance for group members; supports alphabetical sorting of event groups.
- [Roll Scan Attendance Tool](roll-scan-attendance-tool.md) — Record group attendance using a barcode reader.

### Communication and outreach tools

Tools for building messages, logging contact, and following up with people.

- [Template Editor Tool](template-editor-tool.md) — Drag-and-drop editor for responsive email and SMS templates; supports merge fields, AI-assisted content, saved blocks, and stock images.
- [Form Editor Tool](form-editor-tool.md) — Edit the configuration and layout of a form record.
- [Form Responses Tool](form-responses-tool.md) — Export form response data from a form record.
- [Contact Log Tool](contact-log-tool.md) — Log a pastoral or care contact interaction against a record.
- [Create Household Care Log Tool](create-household-care-log-tool.md) — Log a care interaction at the household level.
- [Connection Card Tool](connection-card-tool.md) — Capture connection card information including milestones, event registrations, publication subscriptions, and follow-up needs.
- [Response Follow-Up Tool](response-follow-up-tool.md) — Record and track follow-up actions on form or connection card responses; available on desktop and mobile.

### Admin and security tools

Tools for system administration, user access, and security management.

- [Background Check Request Tool](background-check-request-tool.md) — Submit background check requests through integrated providers (Active Screening Faith, Protect My Ministry, Verified First); supports re-submission before expiration.
- [Certification Tool](certification-tool.md) — Create and track certifications via integrated providers such as MinistrySafe.
- [Combine Security Roles Tool](combine-security-roles-tool.md) — Merge two security role records into one.
- [Reset User Security Tool](reset-user-security-tool.md) — Reset a user's security settings from the Administration > Users page.

## Release notes

- [September 2025](tools-release-notes/september-2025.md) — Protect My Ministry integration update, expanded searching, and new capabilities.
- [December 2024](tools-release-notes/december-2024.md) — Realm Accounting integration and background check enhancements.
- [September 2024](tools-release-notes/september-2024.md) — Alphabetical sorting in Group Attendance Tool and general stability improvements.
- [July 2024](tools-release-notes/july-2024.md) — New background check integration and Donations & Pledges Import Tool enhancements.
- [May 2024](tools-release-notes/may-2024.md) — New tool introduction and Add/Edit Sacrament Tool enhancements.

## Related sections

- [Platform — Communications](../platform/communications) — New Message Tool, publications, and messaging workflows that consume templates built with the Template Editor tool.
- [Platform — Security Roles](../platform/advanced-users/system-administration/security-roles) — How to configure security roles that control tool access.
- [Platform — Configuration Settings](../platform/advanced-users/system-administration/configuration-settings) — Full reference for all configuration setting namespaces, including `TOOLS` and `CORETOOLS`.
- [Widgets](../widgets) — Client-facing widgets (such as My Subscriptions) that complement outreach tools.
