---
title: "Contributions"
description: "Complete reference for recording, processing, and reporting on financial contributions in MinistryPlatform, covering donations, batches, deposits, donors, pledges, payments, invoices, and annual appeals."
section: "help-topics"
path: "docs/help-topics/platform/contributions"
type: "section-index"
page_count: 128
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contributions

The Contributions section covers everything related to the flow of money into and out of a church in MinistryPlatform. Incoming gifts move through a defined pipeline: donations are entered or scanned, grouped into batches, assembled into deposits, and then exported to an external accounting system. Alongside that core pipeline, the section addresses donor recordkeeping and giving history, pledge campaigns for capital or fundraising drives, annual appeals, event-related payments and invoices, and the generation of year-end donor statements.

Whether you are a finance administrator processing Sunday offerings, a development director managing a capital campaign, or a staff member correcting a misapplied gift, this section contains the procedural guides, field references, and troubleshooting resources you need.

## Key concepts

- **Donation** — the primary record of a gift from a donor, linked to a program (fund) and optionally to a pledge or campaign.
- **Batch** — a grouping of donations entered together (e.g., one Sunday's cash and checks); batches are balanced, finalized, and rolled into deposits.
- **Deposit** — an aggregation of finalized batches ready to be exported to the accounting system; deposits can be created, unprocessed, undone, or deleted.
- **Donor / Giving unit** — the contact record that receives credit for a gift; giving units allow household-level aggregation, and the Giving Unit Summary provides a dashboard view of giving activity.
- **Pledge campaign** — a structured campaign (capital, budget, mission trip, memorial, etc.) to which donors commit future gifts; pledges track the promised amount and balance remaining.
- **Annual appeal** — a Catholic-diocese-oriented stewardship campaign with its own campaign, pledge, and donation workflow distinct from general pledge campaigns.
- **Payment** — a record of money received for event registrations or other non-donation fees; payments link to invoices and can be reversed or transferred.
- **Invoice** — a record of an amount owed by a registrant or contact, created automatically during event registration and settled by one or more payments.
- **Donor statement** — a tax-acknowledgment document generated for each giving unit summarizing qualifying donations for a period; supports both standard (generated in MP) and online delivery methods.
- **Soft credit** — an attribution mechanism that credits a donation to a secondary donor (e.g., a spouse or matching-gift employer) without duplicating the gift amount.
- **NSF / correction workflows** — procedures for handling returned checks, wrong-donor assignments, GL coding errors, and bank discrepancies after finalization.
- **Accounting system export** — the step that transfers finalized deposit data to a third-party general ledger (ShelbyNext, Shelby v5, Intacct, Financial Edge, ACS, Fund-E-Z, etc.).

## Pages

### Donations

- [Donations](donations.md) — overview of the donations sub-section and links to configuration, management, and correction topics.
- [Donation Process Overview](donations/donation-process-overview.md) — step-by-step summary of cash/check scanning, manual entry, and online giving pipelines.
- [Donation Record Fields](donations/donation-record-fields.md) — reference for every field on a donation record.
- [Donations FAQ](donations/donations-faq.md) — answers to common questions about donation behavior and edge cases.
- [Configuration: Donor Records](donations/configuration/donor-records.md) — configuring donor record defaults that feed the donation entry process.
- [Configuration: Events & Projects](donations/configuration/events--projects.md) — linking donations to events or projects for fund accounting.
- [Managing Donations](donations/managing-donations.md) — overview of day-to-day donation management tasks.
- [Enter Donations Manually](donations/managing-donations/enter-donations-manually.md) — step-by-step guide for manual donation entry on the Donations page.
- [Non-Cash Donations](donations/managing-donations/non-cash-donations.md) — recording in-kind gifts, stock, and other non-monetary contributions.
- [Qualified Charitable Distributions](donations/managing-donations/qualified-charitable-distributions.md) — handling IRA QCD gifts for statement purposes.
- [Soft Credit Donors](donations/managing-donations/soft-credit-donors.md) — overview of soft-credit attribution.
- [Enable Soft Credit Donations](donations/managing-donations/soft-credit-donors/enable-soft-credit-donations.md) — system setup steps to turn on soft crediting.
- [Soft Credit Donations](donations/managing-donations/soft-credit-donors/soft-credit-donations.md) — how to apply soft credit to a donation record.
- [Unassign Donations from a Batch](donations/managing-donations/unassign-donations-from-a-batch.md) — removing a donation from its batch without deleting it.
- [Updating Default Donors](donations/managing-donations/updating-default-donors.md) — correcting donations recorded against a default/anonymous donor.

### Corrections & error recovery

- [Making Corrections](donations/making-corrections.md) — overview of the correction workflows available after a donation is entered.
- [Bank Corrections](donations/making-corrections/bank-corrections.md) — reconciling discrepancies reported by the bank.
- [GL Corrections](donations/making-corrections/gl-corrections.md) — correcting general ledger coding on a finalized donation.
- [Non-GL Corrections](donations/making-corrections/non-gl-corrections.md) — non-accounting corrections such as changing the fund or program on a donation.
- [NSF Donations](donations/making-corrections/nsf-donations.md) — processing a returned check or non-sufficient-funds notification.
- [Fix Scanned Checks with the Wrong Donor](donations/making-corrections/fix-scanned-checks-with-the-wrong-donor.md) — reassigning a scanned check to the correct contact.
- [Convert a Donation into a Payment](donations/making-corrections/convert-a-donation-into-a-payment.md) — reclassifying a gift as a payment for event fees.

### Batches

- [Batches](batches.md) — overview of batch records and how they group donations.
- [Un-Finalize a Batch](batches/un-finalize-a-batch.md) — reopening a finalized batch to make corrections before deposit creation.

### Deposits

- [Deposits](deposits.md) — overview of deposit creation, management, and lifecycle.
- [Create a Deposit](deposits/create-a-deposit.md) — step-by-step instructions for assembling finalized batches into a deposit.
- [Delete a Deposit](deposits/delete-a-deposit.md) — safely removing a deposit that has not yet been exported.
- [Un-Process a Deposit](deposits/un-process-a-deposit.md) — reversing a processed deposit to make corrections.
- [Undo a Deposit](deposits/undo-a-deposit.md) — rolling back deposit creation entirely.
- [Exporting Deposits](deposits/exporting-deposits.md) — overview of accounting system export options.
- [ACS Export](deposits/exporting-deposits/acs-export.md) — exporting a deposit to ACS financials.
- [eCheck Reconciliation in Authorize.Net](deposits/exporting-deposits/echeck-reconciliation-in-authorize.net.md) — reconciling eCheck transactions against Authorize.Net.
- [Financial Edge Export](deposits/exporting-deposits/financial-edge-export.md) — exporting to Blackbaud Financial Edge.
- [Fund-E-Z Export](deposits/exporting-deposits/fund-e-z-export.md) — exporting to Fund-E-Z accounting.
- [Intacct Export](deposits/exporting-deposits/intacct-export.md) — exporting to Sage Intacct.
- [Print Reports for Manual Journal Entries](deposits/exporting-deposits/print-reports-for-manual-journal-entries.md) — generating printable reports for systems without a direct export.
- [Shelby v5 Export](deposits/exporting-deposits/shelby-v5-export.md) — exporting to Shelby Systems v5.
- [ShelbyNext Export](deposits/exporting-deposits/shelbynext-export.md) — exporting to ShelbyNext financials.

### Donors

- [Donors](donors.md) — overview of donor records, tracking, and related sub-topics.
- [Default Donor Records](donors/default-donor-records.md) — understanding and managing anonymous or placeholder donor records.
- [Donor Deletion Scenarios](donors/donor-deletion-scenarios.md) — rules and steps for removing donor records safely.
- [Envelope Files](donors/envelope-files.md) — importing and managing giving envelope assignments.
- [Reassign Donations of the Wrong Donor](donors/reassign-donations-of-the-wrong-donor.md) — bulk or individual reassignment of gifts recorded under the wrong contact.
- [Donor Accounts](donors/donor-accounts.md) — overview of donor login/portal accounts.
- [Managing Donor Accounts](donors/donor-accounts/managing-donors-accounts.md) — creating and maintaining donor portal credentials.
- [Donor Tracking](donors/donor-tracking.md) — overview of tracking giving patterns and donor history.
- [Find First-Time Donors](donors/donor-tracking/find-first-time-donors.md) — using views or reports to identify first-time givers.
- [Reporting on Donors](donors/reporting-on-donors.md) — overview of donor-focused reports.
- [Donor Reports](donors/reporting-on-donors/donor-reports.md) — descriptions of standard donor reports available in MP.
- [Giving Bands or Levels](donors/reporting-on-donors/giving-bands-or-levels.md) — segmenting donors by cumulative giving ranges.
- [Giving Unit Summary](donors/giving-unit-summary.md) — overview of the household-level giving dashboard.
- [Configure Settings for the Giving Unit Summary](donors/giving-unit-summary/configure-settings-for-the-giving-unit-summary.md) — admin settings that control Giving Unit Summary display.
- [Giving Unit Summary Fields](donors/giving-unit-summary/giving-unit-summary-fields.md) — field-by-field reference for the Giving Unit Summary page.
- [Set Online Payment Types](donors/giving-unit-summary/set-online-payment-types.md) — configuring which payment types appear in the donor-facing giving summary.

### Donor Statements

- [Donor Statements](donors/donor-statements.md) — overview of statement types, methods, and the statement workflow.
- [Donor Statement Year-End Checklist](donors/donor-statements/donor-statement-year-end-checklist.md) — ordered checklist for annual statement preparation.
- [Donor Statements FAQ](donors/donor-statements/donor-statements-faq.md) — answers to common statement questions.
- [Print Donor Statements](donors/donor-statements/print-donor-statements.md) — printing statements directly from MinistryPlatform.
- [Statement Header & Footer](donors/donor-statements/statement-header--footer.md) — customizing the header and footer text on printed statements.
- [Statement Settings](donors/donor-statements/statement-settings.md) — overview of global statement configuration options.
- [Attach a Logo for Statements](donors/donor-statements/statement-settings/attach-a-logo-for-statements.md) — adding a church logo to statement output.
- [Troubleshoot the Accounting Company Logo](donors/donor-statements/statement-settings/troubleshoot-the-accounting-company-logo.md) — resolving logo display problems on statements.
- [Preparing Statements](donors/donor-statements/preparing-statements.md) — overview of the statement preparation process.
- [Prepare Your Statements](donors/donor-statements/preparing-statements/prepare-your-statements.md) — step-by-step statement preparation walkthrough.
- [Assign Online Statements to Families](donors/donor-statements/preparing-statements/assign-online-statements-to-families.md) — routing statements to the correct household portal.
- [Audit Views](donors/donor-statements/preparing-statements/audit-views.md) — using audit views to verify statement data before generation.
- [Remove Donors Without Emails](donors/donor-statements/preparing-statements/remove-donors-without-emails.md) — filtering out contacts who cannot receive electronic statements.
- [Standard Statements](donors/donor-statements/standard-statements.md) — overview of the standard statement generation tool.
- [Configure Standard Statements](donors/donor-statements/standard-statements/configure-standard-statements.md) — setting up the standard statement template.
- [Standard Statement Generator](donors/donor-statements/standard-statements/standard-statement-generator.md) — using the generator tool to produce statement batches.
- [Standard Statement Reports](donors/donor-statements/standard-statements/standard-statement-reports.md) — reports available within the standard statements workflow.
- [Standard Statement Routines & Processes](donors/donor-statements/standard-statements/standard-statement-routines--processes.md) — scheduled routines that automate statement generation.
- [Standard Statement Troubleshooting](donors/donor-statements/standard-statements/standard-statement-troubleshooting.md) — diagnosing and resolving common statement generation errors.
- [Accounting Company Standard Statement Settings](donors/donor-statements/standard-statements/accounting-company-standard-statement-settings.md) — statement settings scoped to an accounting company record.
- [Archiving Standard Statements](donors/donor-statements/standard-statements/archiving-standard-statements.md) — storing completed statement runs for future reference.
- [Correcting Statements](donors/donor-statements/standard-statements/correcting-statements.md) — reissuing or amending a statement after it has been generated.
- [Statement Donors](donors/donor-statements/standard-statements/statement-donors.md) — managing the list of donors included in a statement run.
- [Statements Page](donors/donor-statements/standard-statements/statements-page.md) — reference for the Statements page views and columns.

### Pledge Campaigns

- [Pledge Campaigns](pledge-campaigns.md) — introduction to pledge campaign records and use cases.
- [Pledge Campaign Fields](pledge-campaigns/pledge-campaign-fields.md) — field reference for the Pledge Campaign record.
- [Pledge Fields](pledge-campaigns/pledge-fields.md) — field reference for individual Pledge records.
- [Pledge Campaigns FAQ](pledge-campaigns/pledge-campaigns-faq.md) — answers to common pledge campaign questions.
- [Campaign Setup](pledge-campaigns/campaign-setup.md) — overview of the campaign configuration process.
- [Set Up Budget or Capital Campaigns](pledge-campaigns/campaign-setup/set-up-budget-or-capital-campaigns.md) — configuring a standard budget or capital campaign.
- [Multi-Site Capital Campaign Setup](pledge-campaigns/campaign-setup/multi-site-capital-campaign-setup.md) — configuring a capital campaign that spans multiple campuses.
- [Mission Trip or Fundraising Campaign Setup](pledge-campaigns/campaign-setup/mission-trip-or-fundraising-campaign-setup.md) — setting up individual fundraising campaigns for trips or projects.
- [Set Up Memorial Campaigns](pledge-campaigns/campaign-setup/set-up-memorial-campaigns.md) — creating campaigns in honor or memory of individuals.
- [Pledge Management](pledge-campaigns/pledge-management.md) — overview of managing active pledges.
- [Crediting Donations to Pledges](pledge-campaigns/pledge-management/crediting-donations-to-pledges.md) — linking incoming gifts to open pledge balances.
- [Find New Donors](pledge-campaigns/pledge-management/find-new-donors.md) — identifying first-time or lapsed donors within a campaign.
- [Credit a Gift to Multiple Pledges](pledge-campaigns/credit-a-gift-to-multiple-pledges.md) — splitting a single donation across more than one pledge record.
- [Pledge Campaign Matching](pledge-campaigns/pledge-campaign-matching.md) — employer or third-party gift matching within campaigns.
- [Pledge Campaign Reporting](pledge-campaigns/pledge-campaign-reporting.md) — standard reports for tracking campaign progress and fulfillment.
- [Donation Entry](pledge-campaigns/donation-entry.md) — entering gifts against a pledge campaign.
- [Communicating with Pledge Donors](pledge-campaigns/communicating-with-pledge-donors.md) — sending reminders and updates to pledgers.
- [Communicate with Potential Donors](pledge-campaigns/communicating-with-pledge-donors/communicate-with-potential-donors.md) — outreach strategies for prospects who have not yet pledged.
- [Recreating Annual Pledges](pledge-campaigns/recreating-annual-pledges.md) — rolling forward pledges from a prior year into a new campaign.
- [Orphan or Child Sponsorship](pledge-campaigns/orphan-or-child-sponsorship.md) — using pledge campaigns to manage recurring sponsorship commitments.
- [Support Missionaries](pledge-campaigns/support-missionaries.md) — tracking individual missionary support pledges and fulfillments.

### Annual Appeals

- [Annual Appeals](annual-appeals.md) — overview of the annual appeal feature and its distinct workflow.
- [Annual Appeal Campaigns](annual-appeals/annual-appeal-campaigns.md) — setting up and configuring annual appeal campaign records.
- [Donation Sources](annual-appeals/donation-sources.md) — tracking where annual appeal gifts originate.
- [Non-Catholic Setup for Annual Appeals](annual-appeals/non-catholic-setup-for-annual-appeals.md) — adapting the annual appeal workflow for non-Catholic organizations.
- [Pledge Adjustments](annual-appeals/pledge-adjustments.md) — modifying pledge amounts within an annual appeal.
- [Pledges & Donations for Annual Appeals](annual-appeals/pledges--donations-for-annual-appeals.md) — entering and managing pledges and gifts within an appeal.
- [Reporting for Annual Appeals](annual-appeals/reporting-for-annual-appeals.md) — reports specific to annual appeal campaign performance.

### Payments

- [Payments](payments.md) — overview of the payment record type and its role in event and registration finances.
- [Add a Payment](payments/add-a-payment.md) — manually recording a payment against an invoice or balance.
- [Create a Payment Detail Record](payments/create-a-payment-detail-record.md) — adding line-item detail to a payment.
- [Applying Scholarships](payments/applying-scholarships.md) — crediting a scholarship or discount against a payment.
- [Payments FAQ](payments/payments-faq.md) — answers to common questions about payment records.
- [Processing Payments: Greater Than Zero](payments/processing-payments/process-payments-greater-than-zero.md) — processing standard positive-amount payments.
- [Processing Payments: Zero Dollar](payments/processing-payments/process-zero-dollar-payments.md) — handling fully discounted or waived-fee registrations.
- [Process Payments for Financial Edge](payments/processing-payments/process-payments-for-financial-edge.md) — payment processing steps specific to Financial Edge integration.
- [Payments Assigned to Default Contact](payments/processing-payments/payments-assigned-to-default-contact.md) — identifying and reassigning payments on anonymous records.
- [Reversing Payments](payments/reversing-payments.md) — overview of the payment reversal process.
- [Reverse Credit Card or eCheck Payments](payments/reversing-payments/reverse-credit-card-or-echeck-payments.md) — reversing electronic payments.
- [Reverse NSF Checks or Refunded Payments](payments/reversing-payments/reverse-nsf-checks-or-refunded-payments.md) — handling returned checks and refunds on payment records.
- [Remove a Discount](payments/reversing-payments/remove-a-discount.md) — undoing a scholarship or discount applied to a payment.
- [Additional Cleanup](payments/reversing-payments/additional-cleanup.md) — post-reversal steps to keep records in a clean state.
- [Transferring Payments](payments/transferring-payments.md) — moving a payment from one invoice or event registration to another.

### Invoices

- [Invoices](invoices.md) — overview of invoice records and their relationship to event registrations.
- [How Invoices Relate to Payments](invoices/how-invoices-relate-to-payments.md) — conceptual explanation of the invoice-payment data model.
- [Invoice Record Fields](invoices/invoice-record-fields.md) — field reference for the Invoice record.
- [Invoice Page Views](invoices/invoice-page-views.md) — descriptions of the available views on the Invoices page.
- [Create an Invoice Detail](invoices/create-an-invoice-detail.md) — adding line items to an existing invoice.
- [Create an Invoice Without Payment](invoices/create-an-invoice-without-payment.md) — generating an invoice that is not immediately tied to a payment.
- [Contact People with Outstanding Balances](invoices/contact-people-with-outstanding-balances.md) — using MP to identify and communicate with registrants who owe money.

## Typical workflows

**Processing a weekly offering:**
Batch donations while counting → scan or manually enter → balance and finalize batches → create a deposit → export deposit to the accounting system.

**Year-end donor statements:**
Run audit views to verify data → configure statement settings and logo → prepare statement list (assign online, remove no-email contacts) → generate via standard statement generator → print or deliver electronically → archive the run.

**Capital campaign:**
Create pledge campaign record → configure programs and funds → enter donor pledges → process incoming gifts and credit to pledges → run campaign progress reports → communicate with pledgers on outstanding balances.

**Correcting a misapplied donation:**
Identify the error type (wrong donor, wrong GL, bank discrepancy) → use the appropriate correction workflow (reassign, GL correction, bank correction, or NSF) → verify the batch/deposit status before and after.

## Related sections

- **Platform / Accounting** — general ledger configuration, programs, and fund setup that underpin donation distributions.
- **Platform / Events** — event registration creates the invoices and payments that flow into this section.
- **Platform / Contacts** — donor records are contact records; household and giving-unit relationships are managed there.
