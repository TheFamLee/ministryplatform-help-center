---
title: "Products & Options FAQ"
description: "This FAQ provides answers to common questions about managing products and options for events, including creating a wait list, pricing configurations, promo code applications, and registration details."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/products--options-faq"
section: "help-topics"
slug: "help-topics/platform/events/products--options/products--options-faq"
topic_type: "topicref"
topic_id: "reference-9742"
uuid: "e87c78f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:31.712Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Products & Options"
  - "Products & Options FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "In this section, you'll find everything you need to know about products and options for events in MinistryPlatform, including how to create products and option groups, option prices, promo codes and discounts, and more."
  - "This FAQ provides answers to common questions about managing products and options for events, including creating a wait list, pricing configurations, promo code applications, and registration details."
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Products & Options FAQ

> This FAQ provides answers to common questions about managing products and options for events, including creating a wait list, pricing configurations, promo code applications, and registration details.

Q1: Is there a way to create a wait list for an event or have people pay at the door on the day of an event?

Yes, you can set up a Product Option Group with Product Options to handle these scenarios. For steps, see [Create an Event Waitlist](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-7912), [Let People Pay at the Door](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-fbpbd0jg), or [Use Promo Codes for Offline Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-ci9lblql).

Q2: I have a Product Option associate with my event, but it's showing up as "free" online. Why is this?

Product Options do not change the "free" text because many times Product Options are optional. For example, the Bible study is free, but childcare is $10 for up to two kids or $20 for three or more kids.

Also, you can change your Product setup so that there is a Base Price and then the Product Options are additional amounts. For example, the conference is $50 for everyone with an option to add a $10 lunch. Additionally, consider using promo codes.

Lastly, SPoCs can change the FreeAmountText configuration setting to change what the "Free!" text displays.

Q3: Since promo codes are currently designed to be used online, is there a way to give someone who's paying "offline" credit for a promo code?

To give someone paying offline credit for a Promo Code, you could do one of the following. This example uses a $30 Event with a $5 promo code.

-   Use the [Add A Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool) to mark the person to owe $30 and paid $25. Once complete, edit the related Invoice Detail and Payment Detail records to change the amount owed to $25 and Paid in Full. This way is simple, but you wouldn't be able to tell that you used the promo code.
-   Use the Add A Payment Tool to mark the person to owe $30 and paid $25. Once complete, edit the related Invoice Detail and Payment Detail records to add the promo code line item and adjust any total as needed. This way is more steps, but you can see that you used the promo code.
-   Use the Add A Payment Tool to process their payment of $25. Then, use the Add A Payment Tool to process the remaining balance of $5 and select the payment method of "internal/scholarship" or "adjustment" with the church as the Payer.

Q4: Do people need to pay product options at the time of registration?

Yes. The deposit feature is currently only for the base price. You should not manually add Products Options to an Invoice after registration and pay them using My Purchase History because this will cause errors.

Q5: What does the Days Out to Hide field calculate based on?

The Days Out to Hide field is based on the Event's Start Date. The day before the event start date is considered day one when counting the number of days. To disable your early bird discount ten days before your event starts, enter 10. Time is not considered when calculating the date to hide.

For example, the Event Start Date is 12/31/2019 and you need to disable the Option Price on 12/20/19. Count backwards from, but don't include, the event start date to 12/20/19. This is 11 days. Count 12/30 as 1, 12/29 as 2, and so on. There are outside resources that can help calculate the number of days between two dates. For a View example that displays calculated expiration dates, see [Expiring Product Option Prices](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples#concept-4918).

Q6: Could you use a product to allow someone to buy a "block" of tickets without the purchaser entering their personal information for each ticket?

Yes! You can create a Product with a base price of $0. Then, you would create a Product Option Group with the various ticket price or block levels as the Product Option Prices.

Q7: Can I create a promo code that can be used only once by only one person?

Yes! Set the Max Quantity field to 1 and the Quantity Allowed field to 1.

Q8: Can I create and sell a product without tying it to an event?

No. The system is designed specifically for Events. There is no way to sell a Product that is not part of an Event.

Q9: Can I have promo codes (Product Option Prices) with the same name?

No. You should name each one of the Product Option Prices something unique.

Q10: Can I change the Base Price of a product after some people already registered for an event?

Yes, you can change the Base Price of a product and it will not affect previously registered event participant invoices.

Related concepts  

-   [Products & Options](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options)
-   [Option Groups & Prices](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices)
-   [Promo Codes](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/promo-codes)
-   [Early Bird Discounts](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/early-bird-discounts)
-   [Family Maximums](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/family-maximums)

Related tasks  

-   [Create a Product](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/create-a-product)
-   [Create an Event Waitlist](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-7912)
-   [Let People Pay at the Door](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-fbpbd0jg)
-   [Use Promo Codes for Offline Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/event-waitlist--offline-payments#task-ci9lblql)
