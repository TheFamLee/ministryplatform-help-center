---
title: "Batch Manager Tool (BMT)"
description: "The Batch Manager Tool is MinistryPlatform's dedicated web application for entering, scanning, and finalizing contribution batches, supporting manual entry, check scanning, and third-party imports from creation through finalization."
section: "help-topics"
path: "docs/help-topics/batch-manager-tool-bmt"
type: "section-index"
page_count: 44
source: MinistryPlatform Help Center (ACS Technologies)
---

# Batch Manager Tool (BMT)

The Batch Manager Tool (BMT) is MinistryPlatform's dedicated web application for processing contribution batches. It supports the full lifecycle of a batch: creating it with expected totals, populating it via check scanning, manual entry, or file import, resolving donors and distributions, reviewing the batch summary, and finalizing so that the batch posts to MinistryPlatform and is ready for deposit. BMT is browser-based and accessible from any machine with internet access; check scanning requires the Batch Manager Scanning Service installed on a Windows 11 machine.

BMT shares authentication with MinistryPlatform — logging in or out of one logs in or out of the other. Access is controlled by security roles (Batch Manager Administrator, Batch Manager Operator, and optional add-on roles for pledges and diocese). Global filters applied in the Platform carry over to BMT, limiting visible congregations, programs, and batches for multi-campus environments.

## Key concepts

- **Batch** — A grouped set of donations (and optionally pledges) with a defined expected item count and expected total that must be matched before finalization.
- **Batch properties** — The batch name, date/time, payment type, congregation, item count, expected total, operator, and default programs set when a batch is created and editable until finalization.
- **Payment type** — Set per batch (e.g., Check, Cash, Scheduled Check); individual donations in the Platform can have a different payment type after finalization.
- **Scanning Service** — A Windows-only local service (installed by a local administrator) that bridges the browser-based BMT to a physical check scanner; it communicates over `https://127.0.0.1:1906`.
- **MICR / CAR / LAR** — Check scanning reads Magnetic Ink Character Recognition data from the check bottom strip; CAR (Courtesy Amount Recognition) and LAR (Legal Amount Recognition) are used to automatically read dollar amounts.
- **Donor matching** — When a check is scanned or a file is imported, BMT attempts to match the donation to a Donor record automatically using routing/account number, envelope number, or Contact ID; unmatched items are resolved manually.
- **Three D's** — The three required elements of every donation row before finalization: Donor, Dollars, and Distributions.
- **Distribution** — A program (or event) allocation that designates where within the church a donation dollar amount should be applied.
- **Finalization** — The one-way action that posts the batch to MinistryPlatform and removes it from BMT; finalized batches appear in the Platform's Batches page under the "Ready to Deposit" view.
- **Memorized donations** — Recurring scheduled donations set up in the Platform and automatically loaded into a batch by BMT using the Scheduled Check payment type.
- **Pledge batch** — A batch type that records pledges (and optionally donations in the same batch); only the donation portion flows into deposits and accounting integrations.
- **X937 / ICL file** — A bank-standard electronic check image and data file exported from BMT for remote deposit capture.

## Pages

### Getting started

- [Logging In to Batch Manager Tool](logging-in-to-batch-manager-tool.md) — Browser requirements and how BMT authentication ties to MinistryPlatform login.
- [Install Your Check Scanner](install-your-check-scanner.md) — Supported scanner models and driver installation instructions.

### Configuration and scanning service

- [BMT Configuration](bmt-configuration.md) — Overview of security roles, global filters, and the scanning service; entry point for initial setup.
- [Install Scanning Service](bmt-configuration/install-scanning-service.md) — Step-by-step setup of the Batch Manager Scanning Service on a Windows workstation.
- [Configure the Scanning Service](bmt-configuration/configure-the-scanning-service.md) — Post-install configuration of the scanning service and device selection.
- [BMT Settings](bmt-configuration/bmt-settings.md) — Platform configuration settings that control BMT behavior (e.g., PrependAccountNumber, DonorHistoryVisibility, IncludeDeceasedDonors).
- [Values & Defaults](bmt-configuration/values--defaults.md) — Reference for default field values and options available to control user-visible choices.

### Creating and managing batches

- [Create a New Batch](create-a-new-batch.md) — Walk-through of all batch property fields and their effect on downstream donation entry.
- [Open an Existing Batch](open-an-existing-batch.md) — Steps to view and resume an unfinalized batch.
- [Edit Batch Properties](edit-batch-properties.md) — Update batch name, date, payment type, or expected totals before finalization.
- [Add or Edit Donations Manually](add-or-edit-donations-manually.md) — Manage individual donation rows directly in the donation list without scanning.
- [Delete a Batch](delete-a-batch.md) — How to remove an unfinalized batch entirely from BMT.
- [Finalizing a Batch](finalizing-a-batch.md) — Pre-finalization checklist (balance confirmation, row completeness, batch summary) and the finalize action.

### Check scanning

- [Scanning Checks](scanning-checks.md) — Full reference for scanning options, MICR reading, endorsement, and handling missing or unreadable data.
- [Scanner Troubleshooting](scanner-troubleshooting.md) — Hardware, software, and configuration checks for when scanning fails.
- [Scanning Errors](scanner-troubleshooting/scanning-errors.md) — Catalogue of common scanning error messages for SPoC escalation to Support.
- [Canon Scanner Tips & Tricks](scanner-troubleshooting/canon-scanner-tips--tricks.md) — Canon-specific scanner guidance and known issues.

### Assigning donors, dollars, and distributions

- [Assigning Donors](assigning-donors.md) — All donor-matching methods: automatic MICR match, name/address search, envelope number search, account/routing search, and multiple-match resolution; includes donor notes and history.
- [Creating a Donor](creating-a-donor.md) — How to create a new Donor/Contact record from within BMT when no match is found.
- [Assigning Dollars](assigning-dollars.md) — How BMT uses CAR/LAR to read check amounts and how to resolve discrepancies.
- [Assigning Distributions](assigning-distributions.md) — Default and manual distribution assignment to programs and events, including pledge linking.

### Importing a batch

- [Importing a Batch](importing-a-batch.md) — Supported import file types (XML, BankOne.txt, ParishSoft.csv) and one-time third-party setup requirements.
- [Format Your CSV File for Importing](importing-a-batch/format-your-csv-file-for-importing.md) — How to prepare a CSV from a third party before importing into BMT.
- [Import Batches](importing-a-batch/import-batches.md) — Step-by-step import procedure.
- [Envelope Matching](importing-a-batch/import-batches/envelope-matching.md) — How envelope numbers are used to match donors during import.
- [Using RemitPlus with BMT](importing-a-batch/using-remitplus-with-bmt.md) — Comparison of RemitPlus and BMT capabilities and how to import RemitPlus XML files.
- [Online Giving Import using the BMT](importing-a-batch/online-giving-import-using-the-bmt.md) — Importing ConnectNow CSV files from Online Giving, Vanco, and similar services.

### Exporting a batch

- [Exporting a Batch](exporting-a-batch.md) — Overview of supported export formats: CSV, Excel, and X937 bank file.
- [Export a Batch](exporting-a-batch/export-a-batch.md) — Step-by-step export procedure.
- [X937 (ICL) Files](exporting-a-batch/x937-icl-files.md) — Overview of the ICL X937 bank file format, configuration requirements, and usage.
- [X937 File Setup](exporting-a-batch/x937-file-setup.md) — Initial bank and BMT configuration needed before exporting X937 files.
- [Send a Test File](exporting-a-batch/send-a-test-file.md) — How to send a test X937 file to verify bank setup before live use.

### Memorized donations and pledge batching

- [Memorized Donations](memorized-donations.md) — Overview of recurring scheduled donations and the Scheduled Check payment type.
- [Create a Memorized Batch](memorized-donations/create-a-memorized-batch.md) — How to set up a Memorized Batch record and process it in BMT.
- [Pledge Batching](pledge-batching.md) — Overview of creating pledge-only or mixed pledge-and-donation batches; campaign matching rules.
- [Cash vs. Accrual Accounting](pledge-batching/cash-vs.-accrual-accounting.md) — How pledge batching supports accrual accounting alongside cash-based donation batches.
- [Create a Pledge Batch](pledge-batching/create-a-pledge-batch.md) — Step-by-step instructions for creating and finalizing a pledge batch.

### Tips, tricks, and reference

- [BMT Tips & Tricks](bmt-tips--tricks.md) — General recommendations for batch composition (50-100 items, single payment type per batch) and workflow.
- [Navigation & Data Entry](bmt-tips--tricks/navigation--data-entry.md) — Keyboard shortcuts and efficient data entry patterns within BMT.
- [Set the Default Batch View](bmt-tips--tricks/set-the-default-batch-view.md) — How to configure which batch list view opens by default.
- [Batch Manager Tool FAQ](batch-manager-tool-faq.md) — Answers to common questions on usage, compatibility, security, corrections (NSF checks, adjusting entries), and common error messages.

### Release notes

- [April & July 2025](batch-manager-tool-release-notes/april--july-2025.md) — Original upgraded BMT release (April 2025) and follow-on enhancements (July 2025).
- [December 2025](batch-manager-tool-release-notes/december-2025.md) — Visual enhancement, bug fixes, and reminder additions.
- [March 2026](batch-manager-tool-release-notes/march-2026.md) — Behind-the-scenes performance and reliability improvements.

## Typical workflows

1. **Standard check batch (manual scanning)**
   1. Log in to BMT via MinistryPlatform.
   2. Install the scanning service and check scanner driver on the Windows workstation (one-time).
   3. Create a new batch — enter batch name, date, payment type (Check), item count, and expected total.
   4. Open the batch and click Scan to run checks through the scanner; MICR data and check images are captured automatically.
   5. Assign donors for any rows without an automatic match (by name, address, envelope number, or account/routing).
   6. Confirm dollar amounts; correct any CAR/LAR discrepancies.
   7. Assign or confirm distributions to programs.
   8. Review the batch summary and confirm the batch is in balance (total shown green).
   9. Click Finalize; the batch posts to MinistryPlatform and appears in Batches > Ready to Deposit.

2. **Third-party or online-giving import batch**
   1. Export the donation file from the third-party system (XML, BankOne.txt, ParishSoft.csv, or ConnectNow CSV).
   2. Create a new batch in BMT or use the import flow to create the batch from the file.
   3. Import the file; BMT auto-matches donors and distributions based on Contact IDs, envelope numbers, and program account codes.
   4. Resolve any unmatched donors or distributions manually.
   5. Confirm balance and finalize.

3. **Pledge batch**
   1. Assign the Batch Manager Pledges security role to the operator (one-time, if not already done).
   2. Create a new batch using the Pledges & Donations tab; enter expected pledge count and total pledged amount.
   3. Add pledge rows, linking each to the appropriate donor and campaign.
   4. If the batch includes donations, complete donor/dollar/distribution assignment for those rows.
   5. Confirm both pledge totals and donation totals are in balance, then finalize.

4. **Memorized (recurring) donation batch**
   1. Set up Memorized Batch and Scheduled Donation records in MinistryPlatform (one-time per recurring donor group).
   2. Open BMT and select the memorized batch; BMT creates donation rows automatically from the scheduled records.
   3. Use the Scheduled Check payment type to skip MICR/image capture.
   4. Confirm distributions and finalize.

## Related sections

The BMT section works alongside several other MinistryPlatform areas. The **Contributions** help topic covers Donors, Donor Accounts, Batches, Donations, Pledges, and related pages in the Platform itself — records that BMT creates and that you must manage (corrections, reports, deposits) after finalization. **Reports > Contributions Reports** provides post-finalization reconciliation and audit reports that BMT intentionally does not replace. The **Tools** section includes the Add/Edit Family Tool, which is useful to open alongside BMT when resolving unknown donors. **System Administration** (Configuration Settings, Users, Global Filters) governs the BMT security roles and platform-level settings referenced throughout BMT Configuration.
