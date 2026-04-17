---
title: "Add a Payment"
description: "Instructions on how to create a payment, including payment fields you'll encounter and what they mean."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/add-a-payment"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/add-a-payment"
topic_type: "topicref"
topic_id: "task-7584"
uuid: "f2832740-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:42.733Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Add a Payment"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses what you need to know about payments in the Platform, including initial setup, fields you'll encounter and what they mean, how to add, process, and reverse payments, and more."
  - "Instructions on how to create a payment, including payment fields you'll encounter and what they mean."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add a Payment

> Instructions on how to create a payment, including payment fields you'll encounter and what they mean.

You can record a payment against an event registration. The invoice or invoice detail records are created (if needed) along with the payment or payment detail records. You can distribute this process to multiple event coordinators, and those people can turn in their money to the accounting office to be deposited at the bank.

Note: While you can go to Products & Payments > Payments and click New, the payment record would not be associated with an invoice or event registration.

1.  In the navigation menu, click Events.
2.  Open the event record.
3.  Click the Participants tab and ensure the person you want to add the payment for is there.
4.  Go back to the General tab.
5.  From the Tools menu, select Add A Payment.
6.  Select the person.
7.  Complete any payment details or registration form questions.
8.  Select the payer.
9.  Enter the payment details.
10.  Click Submit.

## Payment Fields

A list of payment fields you'll see in the Platform and what they mean.

Payment Total

The total amount paid. This should match the sum of all payment details associated with this record.

Contact

The contact who made the payment.

Payment Date

The date the payment was made.

Gateway Response

The payment gateway response for this Payment record.

Transaction Code

The transaction code from the payment gateway.

Notes

Any additional comments that apply to this payment. This will often include the contact information entered for the payment.

Merchant Batch

The merchant batch that this payment is associated with. This is usually populated by exporting payments to the accounting system.

Payment Type

The name of the payment type.

Item Number

The item number when appropriate, usually used with check payments.

Processed

Whether this payment is processed (exported to the accounting system).

Currency

The currency for this payment.

Invoice Number

The invoice number that this payment is associated with. This is not the Invoice record associated in the Platform. This number is generated based on the payment information provided through Widgets and the Add a Payment Tool.

For example, the invoice number MP1-052214085241 means it was the second recurring transaction in the donor's cart (MP1) and was set up May 21, 2014 (052114) at approximately 8:52 AM (085241).

-   MPE = An event.
-   MPP = A payment from purchase history on open invoice.
-   MP0 = The first recurring donation using the Online Giving page in the donor's cart (MP1 would be the second, MP2 the third).
-   MPM = A mission trip donation using Mission Trip Giving page.
-   MPT = A one-time donation using Online Giving page.

Congregation

This value sets automatically to ensure users are limited to invoices allowed with [global filter](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters) permissions.

Related concepts  

-   [Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments)

Related tasks  

-   [Create a Payment Detail Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/create-a-payment-detail-record)
-   [Reversing Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments)
-   [Transferring Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/transferring-payments)
-   [Applying Scholarships](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/applying-scholarships)

Related reference  

-   [Payments FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/payments-faq)
