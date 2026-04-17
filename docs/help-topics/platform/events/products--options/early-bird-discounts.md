---
title: "Early Bird Discounts"
description: "An overview on creating early bird discounts for your events in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/early-bird-discounts"
section: "help-topics"
slug: "help-topics/platform/events/products--options/early-bird-discounts"
topic_type: "topicref"
topic_id: "concept-6534"
uuid: "e86a5080-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:31.011Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Products & Options"
  - "Early Bird Discounts"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "In this section, you'll find everything you need to know about products and options for events in MinistryPlatform, including how to create products and option groups, option prices, promo codes and discounts, and more."
  - "An overview on creating early bird discounts for your events in MinistryPlatform."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Early Bird Discounts

> An overview on creating early bird discounts for your events in MinistryPlatform.

Early bird discounts can encourage people to register for an event earlier. To do this in MinistryPlatform, set the Days Out To Hide field on an Option Price. Once you reach the Days Out To Hide number, the discount automatically disappears from the event registration.

How does the system apply the discount?

For all negative products selected during the registration process, the system adds a payment detail line to the Payment. This ensures that the Product Details match the Product price for the Product(s) selected.

Example

Typically, the early bird discount takes dollars off of the full price, such as $10 off the $50 registration. So, you set up the event with a price of $50 for the entire registration period, and then you have an early bird discount Product Option that is negative $10. But, this Product Option is only available until two weeks before the event. To define this, you would set Days Out To Hide to 14 on the Product Option record.

If someone registers three weeks out, they see that it is $50, and they can select the early bird discount of $10. So, their total is $40. If someone registers one week out, the negative $10 Product Option is hidden. So, they will pay the full $50.

## Create an Early Bird Discount

-   Make sure you [created the product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product) that your early bird discount will apply to.
-   The Base Price should be greater than the discount you're creating. If people can pay only the deposit, make sure the Deposit Price is greater than the discount you're creating.

Early bird discounts are set up just like other product option prices. You can set the number of days before the event that the discount should be hidden.

1.  In the navigation menu, click Products & Payments > Product Option Groups.
2.  Create a new option group:
    1.  For Option Group Name, enter Early Bird Discount.
    2.  Select the product this discount will apply to.
    3.  Set Mutually Exclusive to Yes.
    4.  Set Required to Yes.
    5.  Click Save.
3.  Open the option group you created, and click the Option Prices tab.
4.  Create a new option price:
    1.  For Option Price, enter a negative amount for the dollars off of the full price. For example, \-10.00 for a $10 discount.
    2.  For Option Title, enter a name for the discount, such as Early Bird Discount.
    3.  Set Active to Yes to make the discount available for use.
    4.  Set the Qty Allowed to 1.
    5.  For Days Out To Hide, enter the number of days before the Event Start Date when the discount should no longer display. For example, if your event starts on the 25th and you want to hide the discount starting on the 10th, enter 15.
    6.  Click Save.

Once the Days Out To Hide value is reached, the discount automatically disappears from the event registration.

Related concepts  

-   [Products & Options](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options)
-   [Option Groups & Prices](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices)
-   [Promo Codes](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/promo-codes)
-   [Family Maximums](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/family-maximums)

Related tasks  

-   [Create a Product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product)
-   [Create an Event Waitlist](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-7912)
-   [Let People Pay at the Door](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-fbpbd0jg)
-   [Use Promo Codes for Offline Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-ci9lblql)
