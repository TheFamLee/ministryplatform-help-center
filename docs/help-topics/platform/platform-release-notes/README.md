---
title: "Platform Release Notes"
description: "Chronological index of MinistryPlatform platform release notes."
section: "help-topics"
path: "docs/help-topics/platform/platform-release-notes"
type: "section-index"
page_count: 7
source: MinistryPlatform Help Center (ACS Technologies)
---

# Platform Release Notes

This section contains the monthly release notes for the MinistryPlatform core platform, published by ACS Technologies. Each page documents new features, enhancements, bug fixes, and schema changes shipped in that release cycle. Featured enhancements are called out at the top of each page; additional improvements, Catholic-instance-specific changes, and "Coming Soon" previews follow. Releases span from June 2024 through November 2025, with one or more releases per quarter.

## Releases (newest first)

### [November 2025](./november-2025.md)

- Introduced **Live Chat** directly inside the MinistryPlatform UI, allowing SPoCs and Parish Reps to chat with Support during business hours without leaving the application.
- Added a **Texting Opt-In** workflow to support Twilio's express written consent and double opt-in requirements, giving contacts control over receiving SMS messages.
- Reorganized the **Contact record** layout so that "Contact Information" appears at the top; introduced location categories, sortable list layout, and refund views on Payments and Invoices pages.

---

### [June 2025](./june-2025.md)

- Launched a free **Service for Account Verification Texts** (US-based customers) for MFA messages, removing the need for a third-party SMS provider for authentication.
- Renamed **Pledge Frequencies** to **Frequencies** across the platform (the old table will be deprecated in a future release).
- Added a **Projected Scheduled Donations** page under Contributions, PocketPlatform Analytics charts in the Platform, and sub-page filtering that honors the target page's filter criteria.

---

### [February 2025](./february-2025.md)

- Introduced **Catholic Personnel Management**, enabling diocesan staff to track clergy, religious, staff, and other personnel records including assignments, roles, and benefits.
- Improved messaging performance by **prioritizing MFA requests** in the message queue and added views for Large Messages and Large Templates to help manage oversized email assets.
- Added **Primary Language** and (Catholic) **Faith Background** fields to Contact records, and added SendGrid group **resubscribe** webhook support so publication subscriptions update automatically.

---

### [October 2024](./october-2024.md)

- Added **Unsubscribe Snippets** in the New Message Tool to simplify inserting publication and global unsubscribe links without copying SendGrid substitution tags manually.
- Began schema preparation for **forecasting recurring giving**, including a new Scheduled Donation Distributions table and associated field reorganization.
- Introduced a new **Active Status vs. Activity** view on the Contacts page (SPoC Views group) and added accent-character-insensitive name search.

---

### [August 2024](./august-2024.md)

- Added a built-in **Password Generator** for sensitive fields such as Link Shortener API Key, Client Secret, and Encryption Key, with configurable length and character-set options.
- Added **SMS opt-in language** to the Sign Up screen to support Twilio A2P campaign approval requirements.
- Moved **jumplinks** in front of their related record names and fixed layout issues in Reports (View Report button visibility) and dashboard charts on mobile devices.

---

### [July 2024](./july-2024.md)

- Featured a significant improvement to **publication-based unsubscriptions** via SendGrid: MinistryPlatform can now limit an unsubscribe to the specific publication rather than all communications.
- Required SendGrid API Key permission updates (Suppressions and Unsubscribe Groups) and Event Webhook updates (Group Unsubscribes) to enable the new publication unsubscription flow.

---

### [June 2024](./june-2024.md)

- Introduced **Alternate Email Addresses for Personnel**, enabling churches to send messages to staff at role-specific email addresses (e.g., diocesan vs. parish addresses).
- Added the ability to **exclude individual dates from recurring event series** by clicking calendar dates after setting the recurrence pattern.
- Added an unsaved-changes **warning in the New Message Tool**, a Last Token Request field on Authentication Log records, and removed the filter-clause requirement when creating new views.

---

## Related sections

The MinistryPlatform Help Center corpus contains release notes for several other product areas alongside the core Platform notes. The **Batch Manager Tool (BMT)** release notes (`docs/help-topics/batch-manager-tool-bmt/batch-manager-tool-release-notes/`) cover April–July 2025, December 2025, and March 2026 releases. **Connect Suite** (formerly Life Apps) release notes (`docs/help-topics/connect-suite/connect-suite-release-notes/`) document the Care Connect, Group Connect, Volunteer Connect, and Need Connect applications. **PocketPlatform** release notes (`docs/help-topics/pocketplatform/pocketplatform-release-notes/`) cover the mobile church app from April 2024 through April 2026. Additional release notes exist for **Tools** (`docs/help-topics/tools/tools-release-notes/`), **Widgets** (`docs/help-topics/widgets/widgets-release-notes/`), **Reports** (`docs/help-topics/reports/reports-release-notes/`), **CloudServices** (`docs/help-topics/cloudservices/cloudservices-release-notes/`), **Check-In Suite** (`docs/help-topics/check-in-suite/check-in-suite-release-notes/`), and the **Customer Portal** (`docs/help-topics/support--services/customer-portal/customer-portal-release-notes/`).
