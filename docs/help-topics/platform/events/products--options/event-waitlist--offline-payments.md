---
title: "Event Waitlist & Offline Payments"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments"
section: "help-topics"
slug: "help-topics/platform/events/products--options/event-waitlist--offline-payments"
topic_type: "topicref"
topic_id: "TH_ID__1_event-waitlist--offline-payments"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Products & Options"
  - "Event Waitlist & Offline Payments"
keywords:
  - "waitlist"
  - "wait-list"
  - "wait list"
  - "waiting list"
  - "hold list"
  - "pay at door"
  - "pay at event"
  - "pay by check"
  - "pay with cash"
  - "pay on day of event"
  - "receive event payment"
  - "in person payment"
  - "offline payment"
  - "pay cash for event"
  - "pay by check for event"
  - "pay in person"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Waitlist & Offline Payments

## Create an Event Waitlist

Certain events may have limited space or high demand. In this situation, you can create a waitlist so interested individuals have the chance to snag a spot if a registered participant has to cancel.

If a space opens up, you can pull the next person from the waitlist. Then, you'll update the Invoice and Invoice Details records so the person can pay the registration fee.

Set Up the Waitlist:

1.  [Create a Product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product) for the event, and set the Base Price to $0.
2.  [Set up a Product Option Group](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices#task-1563) for the product called "Registration Type", and make it required and mutually exclusive.
3.  Include the appropriate Product Options. For example:
    
    -   Option 1: "Adult" - $20
    -   Option 2: "Child" - $20
    -   Option 3: "Adult Waiting List" - $0
    -   Option 4: "Child Waiting List" - $0
    

Use the Waitlist:

4.  Update the [Invoice record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/invoice-record-fields) to include the new Invoice Total and Invoice Status.
5.  Update the [Invoice Detail record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/create-an-invoice-detail#reference-6674) to reflect any relevant option price(s).
6.  Receive and record the payment:
    -   If a staff member takes a payment in person, they can use the [Add A Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool).
    -   If you email the person to let them know they can come to the event, you can include a link to the [My Invoices widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices).

## Let People Pay at the Door

There may be times when you want people to register online and pay at the door on the day of the event. Here's the best way to do that!

Tip: Need to limit the availability of a "pay in-person" option? You can [use promo codes](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-ci9lblql) instead!

Set Up the Product and Options:

1.  [Create a Product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product) for the event.
2.  [Set up a Product Option Group](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices#task-1563) for the product called "Payment Option", and make it required and mutually exclusive.
3.  Include the appropriate Product Options. For example:
    
    -   Option 1: "Pay Now" - $20
    -   Option 2: "Pay at Event" - $0
    

For "Pay at Event" Participants:

4.  Update the [Invoice record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/invoice-record-fields) to reflect the amount to pay in Invoice Total and "None Paid" for Invoice Status.
5.  Update the [Invoice Detail record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/create-an-invoice-detail#reference-6674) to reflect the amount to pay.
6.  Receive and record the payment at the door:
    -   If a staff member takes a payment in person, they can use the [Add A Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool).
    -   If you email the person to let them know they can come to the event, you can include a link to the [My Invoices widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices).

## Use Promo Codes for Offline Payments

You can use promo codes to provide a limited number of cash/check options for events that require payment. This way, people can register online but pay in person next time they're at the church.

CAUTION: Since promo codes are recorded as payments in MinistryPlatform, this approach requires you to manually clear out the associated Payment Detail records before recording the in-person payments.

If you don't need to limit the availability of a "pay in-person" option, see [Let People Pay at the Door](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-fbpbd0jg) instead.

Create the Promo Codes:

1.  In the navigation menu, click Products & Payments > Product Option Groups.
2.  Open your promo code option group.
3.  Click the Option Prices tab, and create a new option price:
    1.  For Option Price, enter a negative amount for the full cost of the event. For example, if your event costs $100 total, enter \-100.00.
    2.  For Option Title, enter a name, such as Cash or Check Payment
    3.  Set Active to Yes to make the code available for use.
    4.  For Promo Code, enter the code a registrant should enter, such as CASH or CHECK
    5.  Click Save.

For "Cash or Check Payment" Participants:

4.  Since promo codes are recorded as a [payment](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments) in MinistryPlatform, you'll need to zero out the payment fields in the associated Payment Detail record.
5.  Follow up with those who used the promo code and get their payment.
6.  Update the [Invoice record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/invoice-record-fields) to include the new Invoice Total and Invoice Status.
7.  Update the [Invoice Detail record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/create-an-invoice-detail#reference-6674) to reflect any relevant option price(s).

Related concepts  

-   [Products & Options](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options)
-   [Option Groups & Prices](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices)
-   [Promo Codes](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/promo-codes)
-   [Early Bird Discounts](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/early-bird-discounts)
-   [Family Maximums](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/family-maximums)

Related tasks  

-   [Create a Product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product)
