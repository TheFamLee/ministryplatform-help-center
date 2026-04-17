---
title: "Event Widgets"
description: "Learn more about event widgets, including the Event Finder, Event Details & Registration, Invoice Details & Payment, My Invoices, and Plan Your Visit widgets."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets"
section: "help-topics"
slug: "help-topics/widgets/event-widgets"
topic_type: "topicref"
topic_id: "concept-5425"
uuid: "c2aa2910-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:02.312Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Event Widgets"
keywords:
  - "Partner Payment Page"
  - "Church Events"
  - "Seamless Experience"
  - "Event Registration"
  - "Plan Your Visit"
  - "My Invoices"
  - "Invoice Details & Payment"
  - "Event Details & Registration"
  - "Event Finder"
  - "Event Widgets"
  - "widget"
  - "widgets"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Widgets

> Learn more about event widgets, including the Event Finder, Event Details & Registration, Invoice Details & Payment, My Invoices, and Plan Your Visit widgets.

Our event widgets work together to provide a seamless experience from searching for an event to seeing its details to registering and paying. We even have a widget for visitors to plan a visit - their first event at your church!

-   [Event Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder): Displays featured available online [events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management) occurring in the next 360 days, and displays all non-featured available online events occurring in the next 120 days.
-   [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration): Displays details for a single event and allows for free or paid registration.
-   [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment): People can register themselves and others for free or paid events.
-   [My Invoices](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices): Authenticated users can view invoices from the past 360 days and pay outstanding balances.
-   [Plan Your Visit](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/plan-your-visit): People can express interest in attending and prepare to visit your church.

## Widget Synergy

Want to use the event widgets so people can find an event, register for it, and pay? You'll need to add three pages: Event Finder, Event Details & Registration, and Invoice Details & Payment. Use those page URLs to reference each other.

When you configure each of your event widgets and include another event widget in your required attributes, they work together to guide people through the event registration process.

![An infographic showing how the event widgets work together: the navy blue block displays the Event Finder widget; the light blue block displays the Event Details & Registration widget; the green block displays the Invoice Details & Payment widget; and the yellow block displays the Partner Payment page. All blocks include the end of the relevant page's URL and the relevant attribute URLs, and there are gray arrows between each colored block.](../../../assets/c89868f0-c3e6-11ee-be8e-02421039f189.png)

Event Finder

-   Use the Event Details URL as the Target URL attribute.

Event Details & Registration

-   Use the Event Finder URL as the Return URL attribute.
-   Use the Invoice Details & Registration URL as the Checkout URL attribute.

Invoice Details & Payment

-   Use the Event Details & Registration URL as the Back to Event Target URL attribute.
-   Use the Partner Payment Page URL as the Payment Processor URL attribute.
    
    Note: You can get this URL from your online giving provider.

## Pages in this section

- [Event Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder) — Learn more about the Event Finder widget, including its sections and what it does.
- [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration) — Learn more about the Event Details & Registration widget, including its sections and what it does.
- [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment) — Learn more about the Invoice Details & Payment widget, including its sections and what it does.
- [My Invoices](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices) — Learn more about the My Invoices widget, including its sections and what it does.
- [Plan Your Visit](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/plan-your-visit) — Learn more about the Plan Your Visit widget, including its sections and what it does.
