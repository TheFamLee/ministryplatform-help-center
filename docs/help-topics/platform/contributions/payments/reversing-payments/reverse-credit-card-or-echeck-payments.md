---
title: "Reverse Credit Card or eCheck Payments"
description: "Learn how to reverse Authorize.net payments made by credit card or eCheck, or remove copied details."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments/reverse-credit-card-or-echeck-payments"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/reversing-payments/reverse-credit-card-or-echeck-payments"
topic_type: "topicref"
topic_id: "task-9428"
uuid: "f2efa4b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:20.658Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Reversing Payments"
  - "Reverse Credit Card or eCheck Payments"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses what you need to know about payments in the Platform, including initial setup, fields you'll encounter and what they mean, how to add, process, and reverse payments, and more."
  - "Learn more about how to reverse payments for NSF checks, refunded payments, credit cards, and eChecks, as well as additional cleanup to perform."
  - "Learn how to reverse Authorize.net payments made by credit card or eCheck, or remove copied details."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Reverse Credit Card or eCheck Payments

> Learn how to reverse Authorize.net payments made by credit card or eCheck, or remove copied details.

1.  Required: Use the Authorize.net gateway to refund the payment if necessary.
    
    Note: If you do not refund the payment through the Authorize.net gateway, the payment is not refunded.
    
2.  In the navigation menu, click Products & Payments > Payments.
3.  Open the Payment record.
4.  Click Copy.
5.  Select the Payment Detail tab to copy the detail.
6.  Click OK.
7.  Click Edit Record on the newly-created record.
8.  Make the payment total a negative amount.
9.  Change Processed to No.
10.  Save the Payment record.
11.  Click the Payment Details tab. For each of the newly created Payment Detail records that are greater than $0, do the following:
     1.  Click the record to open it (don't click the jump link).
     2.  Click Edit Record.
     3.  Make the payment amount negative.
     4.  Click Save.
     5.  Repeat as needed.
12.  For each of the newly created Payment Detail records that are less than $0 (for example, an early bird discount), do the following:
     1.  Click the record to open it (don't click the jump link).
     2.  Click Edit Record.
     3.  Make the payment amount $0.
     4.  Click Save.
     5.  Repeat as needed.

This negative payment can now be processed normally as part of the correct merchant batch.

## Remove Copied Details

Alternatively, you can remove the copied details.

1.  In the navigation menu, click Products & Payments > Payments.
2.  Open the Payment record.
3.  Click the jump link to go to the Payment Detail record.
4.  Click Delete. There shouldn't be any dependent records.
5.  Repeat as needed.

This negative payment can be processed normally as part of the correct merchant batch.
