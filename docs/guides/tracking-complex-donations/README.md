---
title: "Tracking Complex Donations"
description: "Guidance for recording, substantiating, and reporting non-standard gift types — including non-cash assets, QCDs, soft credits, and quid pro quo contributions — in MinistryPlatform."
section: "guides"
path: "docs/guides/tracking-complex-donations"
type: "section-index"
page_count: 5
source: MinistryPlatform Help Center (ACS Technologies)
---

# Tracking Complex Donations

This guide covers advanced donation-tracking scenarios that go beyond straightforward cash gifts. Each page addresses a specific gift type or regulatory situation — non-cash assets such as stock and cryptocurrency, IRA-sourced Qualified Charitable Distributions, soft credits for donor-advised funds and matching gifts, and quid pro quo contributions — explaining the IRS substantiation requirements involved and how MinistryPlatform's payment types, statement settings, and donor record fields support compliant recording and reporting.

## Key concepts

- **Payment types** — MinistryPlatform offers dedicated payment types (Non-Cash, Stock, Crypto, Qualified Charitable Distribution) that control how amounts appear on contribution statements and whether they count toward tax-deductible totals.
- **Deductibility vs. non-deductibility** — Some gift types (QCDs, soft credits) must appear separately from deductible cash totals on statements; MinistryPlatform enforces this by printing them on separate statement pages.
- **Written acknowledgment** — IRS Publication 1771 requires written acknowledgment for contributions of $250 or more; each page in this guide specifies what language the acknowledgment must include for that gift type.
- **Soft Credit Donor field** — A dedicated field on the Donation Distribution record lets staff assign informal recognition to a facilitating donor without creating a tax-deductible record for them.
- **Quid pro quo** — Contributions that are part donation and part purchase (over $75) require a written disclosure; MinistryPlatform does not track these natively, so they are handled outside the system.

## Pages

### IRS compliance and statement foundations

- [IRS Regulations Reference](irs-regulations-reference.md) — General reference for IRS substantiation and disclosure obligations under Publication 1771; describes what every contribution statement must include and how MinistryPlatform's statements meet those requirements.

### Non-standard gift types tracked in MinistryPlatform

- [Non-Cash Contributions](non-cash-contributions.md) — How to record physical-asset gifts (vehicles, stock, cryptocurrency) using the Non-Cash, Stock, or Crypto payment types; covers acknowledgment language, FMV rules, and how amounts are omitted from deductible statement totals.
- [Qualified Charitable Distributions (QCDs)](qualified-charitable-distributions-qcds.md) — How to record IRA distributions from donors aged 70½ or older using the Qualified Charitable Distribution payment type, which displays on a separate statement page and is excluded from deductible totals.
- [Soft Credits](soft-credits.md) — How to use the Soft Credit Donor field on a Donation Distribution record to recognize donors who influenced a gift (DAFs, employer matches) without creating a tax-deductible entry on their statement.

### Reference-only: gift types not tracked in MinistryPlatform

- [Quid Pro Quo](quid-pro-quo.md) — Regulatory overview of part-donation/part-purchase contributions and the disclosure requirements for gifts over $75; provided for reference only, as MinistryPlatform does not have a dedicated tracking mechanism for this gift type.

## Typical workflows

**Recording a stock or crypto gift**
1. Enter the donation in the Batch Management Tool (BMT).
2. Set the Payment Type to Stock or Crypto (or Non-Cash if separate categorization is not needed).
3. Enter a description in the Memo field (e.g., "1 share of Nvidia" or "0.5 Bitcoin"). Do not enter a dollar value that will appear alongside cash totals.
4. Finalize the batch; the amount is omitted from the deductible total on the statement.

**Recording a QCD**
1. Enter the donation in the BMT with Payment Type set to Qualified Charitable Distribution.
2. Add a Memo (e.g., "IRA Distribution").
3. Finalize the batch; the QCD prints on a dedicated second page of the statement, separate from deductible cash donations.

**Assigning a soft credit**
1. Open the Donation Distribution record for the primary donation.
2. Set the Soft Credit Donor field to the individual who facilitated the gift.
3. Optionally include soft credit donations on a separate page of the soft credit donor's statement via Statement Settings.

## Related sections

- [Donor Statements](../../help-topics/platform/contributions/donors/donor-statements.md)
- [Statement Settings](../../help-topics/platform/contributions/donors/donor-statements/statement-settings.md)
- [Non-Cash Donations](../../help-topics/platform/contributions/donations/managing-donations/non-cash-donations.md)
- [Qualified Charitable Distributions](../../help-topics/platform/contributions/donations/managing-donations/qualified-charitable-distributions.md)
- [Soft Credit Donors](../../help-topics/platform/contributions/donations/managing-donations/soft-credit-donors.md)
