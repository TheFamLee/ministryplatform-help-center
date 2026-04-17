---
title: "Transferring Payments"
description: "You may need to transfer payments. You can do this by changing the payee, changing the beneficiary, or converting a payment into a donation."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/transferring-payments"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/transferring-payments"
topic_type: "topicref"
topic_id: "concept-uu8pp0k0"
uuid: "f30b4300-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:20.683Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Transferring Payments"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses what you need to know about payments in the Platform, including initial setup, fields you'll encounter and what they mean, how to add, process, and reverse payments, and more."
  - "You may need to transfer payments. You can do this by changing the payee, changing the beneficiary, or converting a payment into a donation."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Transferring Payments

> You may need to transfer payments. You can do this by changing the payee, changing the beneficiary, or converting a payment into a donation.

Related concepts  

-   [Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments)

Related tasks  

-   [Add a Payment](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/add-a-payment)
-   [Create a Payment Detail Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/create-a-payment-detail-record)
-   [Reversing Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments)
-   [Applying Scholarships](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/applying-scholarships)

Related reference  

-   [Payments FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/payments-faq)

## Update the Payee

You may need to update the payee if you accidentally assigned the payment to the wrong person when using the [Add a Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool). Not a problem! Follow these steps.

1.  In the navigation menu, click Products & Payments > Payments.
2.  Open the Payment record.
3.  Click Edit Record.
4.  Change the contact to the correct payee.
5.  Click Save.
6.  Use the jump link to jump to the Payment Detail record(s), and make any edits, if needed.
7.  Use the jump link to jump to the Invoice Detail record(s), and make any edits, if needed.
8.  Use the jump link to jump to the Invoice record, and make any edits, if needed.
9.  Click Save.

## Update the Beneficiary

-   The person receiving the gift must already have an invoice and paid the deposit.

Occasionally, you may need to update a beneficiary when one person pays a deposit for an event then decides to cancel, but they want to apply their deposit to another person.

1.  In the navigation menu, click Products & Payments > Payments.
2.  Open the Payment record of the person no longer attending.
3.  Click the Payment Detail tab.
4.  Open the record that you want to transfer to another person's invoice.
5.  Click Edit Record.
6.  In the Invoice Detail drop-down list, select the Invoice Detail record of the person who benefits from the gift.
7.  Click Save.

Don't forget to set the Event Participant record of the person no longer attending to Cancelled and update their invoice to reflect that you don't expect future payment from this person.

Note: For this change, you may need to make a journal entry in your accounting system if the payment originally credited a different income account than the one the event used.

## Convert a Payment into a Donation

A registrant may request that the church keep their payment for a [canceled event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/cancel-an-event) as a donation. There are a few steps you'll need to complete to do this: issue a refund in MinistryPlatform (not actually refunding money, but treating the records as though you are), and add the donations through the Batch Manager Tool (BMT).

### Update Invoice & Invoice Detail Records

Update these records so the original registrant won't get confused when they look at the [My Invoices](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices) widget. You don't want it to look like they owe what they requested to be a donation.

Update the Invoice Record:

1.  In the navigation menu, click Products & Payments > Invoices.
2.  Open the related Invoice record.
3.  Click Edit Record.
4.  Update the Invoice Total to 0.00.
5.  Update the Invoice Status to Cancelled.
6.  Click Save.

Update the Invoice Detail Record:

7.  In the navigation menu, click Products & Payments > All Invoice Detail.
8.  Open the related Invoice Detail record.
9.  Click Edit Record.
10.  Update the Line Total to 0.00.
11.  Click Save.

### Reverse the Payment

We recommend using the [Copy/Reverse Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/copyreverse-payment-tool) to reverse any payments.

1.  In the navigation menu, click Products & Payments > Payments.
2.  Open the payment or select payments to reverse.
3.  Click Tools, then click Copy/Reverse Payment.
4.  Review the summary information to be sure you selected the correct payments.
5.  In the Payment Date field, set the date. It defaults to the current date, but you can click the calendar icon to change it.
6.  Select to reverse the payment amounts.
7.  In the Merchant Batch field, enter a name for the batch. It defaults to "[Date] Reversal", but you can change it if needed.
8.  Use the Processed toggle to select whether to mark the payment records as processed.
9.  Click Copy Payments.
10.  Close the tool.

You've copied the payment(s) and, if selected, created a reversing entry for each payment. If selected, the payment records are marked as Processed in the Platform.

You can then export the payment if you also export the donation for general ledger records. If you make a manual journal entry, then mark the payment exported.

Tip: It may help to also add a note to those payments indicating they've been moved over to donations.

### Add the Donation with the BMT

Transfer a donation using the Batch Manager Tool.

Note: If you did not export both the refunded payment and new donation to your general ledger, you must add a manual journal entry to address these. Also, if you have separate processing accounts for donations and payments, you likely can't move the payment records. Internally note or track the transfer as needed for reconciliation purposes.

1.  Using the Batch Manager Tool, [create a new batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch).
2.  At the bottom, click Add to create a new donation.
3.  Add the donor name, amount, and appropriate distribution information.
4.  Use the payment type of the original donation.
5.  Add a note that this donation was transferred from a payment.
6.  [Finalize the batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/finalizing-a-batch).
7.  Put the batch in its own [deposit](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/create-a-deposit).
8.  If you exported the deducted payment, [export](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/export-a-batch) the batch. Otherwise, edit the deposit, mark it exported, and adjust the general ledger appropriately with a manual entry.

When all these steps are complete, you created a new donation and credited a negative Payment or Payment Detail record.

## Allow Others to Complete Online Payment

Warning: We don't recommend allowing this because you won't be able to see the original purchases paying part of the invoice (you can still see it at the payment level, but not the invoice level). This can make it difficult to answer questions in the future, like report, receipts, and more.

In certain circumstances, you might want to allow someone to make a final payment for someone else, even though they didn't make the initial deposit. For this example, a parent made the initial deposit, but their child wants to pay the remaining balance.

1.  In the navigation menu, click Products & Payments > Invoices.
2.  Open the invoice record.
3.  Click Edit Record.
4.  Change the Purchaser Contact to the person paying the balance.
5.  Click Save.

Now when the child logs in to the widget, the invoice with the remaining balance displays on their My Invoices page.
