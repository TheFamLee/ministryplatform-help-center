---
title: "Additional Cleanup"
description: "A list of additional areas to clean up once you reverse a payment, including for canceled event registrations or invoices, refunded or returned transactions from MP eGiving, and partial refunds or discounts."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments/additional-cleanup"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/reversing-payments/additional-cleanup"
topic_type: "topicref"
topic_id: "concept-5667"
uuid: "f2fb3d70-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:20.504Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Reversing Payments"
  - "Additional Cleanup"
keywords:
  - "reverse a payment"
  - "refunds"
  - "returns"
  - "cancel event payment"
  - "cancel invoice"
  - "refund payment"
  - "return payment"
  - "mp egiving refund"
  - "mp egiving return"
  - "partial refund"
  - "discount on invoice"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Additional Cleanup

> A list of additional areas to clean up once you reverse a payment, including for canceled event registrations or invoices, refunded or returned transactions from MP eGiving, and partial refunds or discounts.

## For Canceled Event Registrations/Invoices

Update the Invoice Record:

1.  In the navigation menu, click Products & Payments > Invoices.
    
    Tip: You can select the Refunds view on the Invoices page to see all invoices associated with a negative payment. There's also a Refunds view on the Payments page, which shows records with a negative Payment Total.
    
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
     
     This ensures people won't get confused if they look at their purchase history online because it won't look like they owe what you just refunded them.
     

Update the Event Participant Record:

Note: Update the Event Participant record if you refunded the payment because the person is no longer attending an event they registered for.

12.  In the navigation menu, click People Lists > Event Participants.
13.  Open the related Event Participant record.
14.  Click Edit Record.
15.  Update the Participation Status to Cancelled.
16.  Click Save.

Process the Payment:

17.  [Process the payment](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/processing-payments/payments-assigned-to-default-contact) as per your usual process. The payment must have Processed set to Yes for th correction to display online.

## For Refunds or Returns from MP eGiving

When you refund or return an online donation or payment made through MP eGiving, a reversal is created. In MinistryPlatform, records are deleted or created as follows:

-   For pending transactions, refunds delete any records created from the initial transaction.
-   For processed transactions, refunds create a second transaction that's identical to the initial one with a negative amount to negate the initial donation/payment.

In certain scenarios, like event registration, you may need to clean up records that were affected by the Abandoned Invoice Process. When an event payment is initially processed and recorded in the Platform, the Event Participant's status is updated from Awaiting Payment to Registered, and the Invoice's status is updated from None Paid to Some Paid or Paid in Full. Then, if a refund is issued, you'll need to address those records manually depending on how you want to handle the refund/return.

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
     
     This ensures people won't get confused if they look at their purchase history online because it won't look like they owe what you just refunded them.
     

Update the Event Participant Record:

Note: Update the Event Participant record if you refunded or returned the payment because the person is no longer attending an event they registered for.

12.  In the navigation menu, click People Lists > Event Participants.
13.  Open the related Event Participant record.
14.  Click Edit Record.
15.  Update the Participation Status to Cancelled.
16.  Click Save.

## For Partial Refunds/Discounts

Update the Invoice Record:

1.  In the navigation menu, click Products & Payments > Invoices.
2.  Open the invoice.
3.  Click Edit Record.
4.  Update the Invoice Total to reflect the correction.
5.  If needed, update the Invoice Status.
6.  Click Save.

Update the Invoice Detail Record:

7.  Keep the invoice detail with the original total.
8.  Add a [new Invoice Detail record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/create-an-invoice-detail) to the Invoice for the amount of the refund or discount. This will probably need to be a negative amount.

Update the Payment & Payment Detail Records:

9.  [Create a payment](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/add-a-payment) for the refund or discount.
10.  [Create a payment detail](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/create-a-payment-detail-record) for the refund or discount. Be sure to select the new invoice detail to connect it to the payment detail.
