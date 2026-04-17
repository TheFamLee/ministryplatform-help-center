---
title: "Events"
description: "Put your event information in people's hands and empower them to take action when something catches their eye!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/events"
section: "help-topics"
slug: "help-topics/pocketplatform/events"
topic_type: "topicref"
topic_id: "concept-8122"
uuid: "1875d060-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:22.906Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Events"
keywords:
  - "app events"
  - "event calendar"
  - "minor registration"
  - "event finder"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Events

> Put your event information in people's hands and empower them to take action when something catches their eye!

The Events screen shows all current and upcoming events. Events must be approved and publicly visible (set to either 3-Staff & Church or 4-Public) to display in PocketPlatform. As soon as an event's end date passes, it no longer displays in the list.

You can add a navigation menu link to either a list of all events, a monthly calendar layout, or a specific event's details using the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager):

-   For a list, edit your app navigation, expand Events and locate Events.
-   For a calendar, edit your app navigation, expand Events and locate Events Calendar.
-   For a specific event, edit your app navigation, expand Events and locate Event Detail.

Alternatively, you can set up a [list of lists](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/lists-of-lists) to toggle between the event list and calendar. To point to a list of lists from your app menu, in the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager), edit your app navigation, expand General and locate Lists of Lists.

To promote events that are coming up soon, you can add the Upcoming Events dashboard recipe using the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager).

If an Event record has an image attached, it displays above the event's description. Compelling images can help draw people's attention to upcoming events. Users can click an event to see the full description, along with additional information and a call-to-action button if you've added one. A Register button displays for events that have a Registration Start date in the past and are not currently underway. Depending on how you configure your app, users may be able to send a message to the event's primary contact.

For more on fields that affect how your PocketPlatform events show up, see [Platform Configuration for Events in the App](#reference-9107).

| Events List | Events Calendar | Event Details |
| --- | --- | --- |
| ![Events screen showing a list of events with filters at the top](../../../assets/64dcaab4-4074-45d5-976a-9aac645f4e96.png) | ![Events screen showing a monthly calendar of events with filters at the top](../../../assets/f132185f-13e8-4abd-9e52-dc14f82808d1.png) | ![Event Details screen showing the description and Register button for an event](../../../assets/c5badd1b-40da-4e2d-9671-c7ad4848f1c1.png) |

## Filtering Events to Show

By default, no filters are displayed or applied to the list of events. You can allow users to filter by Event Type, Location, Ministry, or Month. To show or hide these filters at the top of your Events screen, use the options for your event link in the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager). You can also change the filter label wording to meet your needs.

-   Event Type – Available options include all Event Type records in MinistryPlatform (under Lookup Values > Event Types). Note that the Show On MPMobile field does not affect whether this shows in PocketPlatform.
-   Location – Available options include all [Congregations or Parishes](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/congregations-or-parishes) in MinistryPlatform that have Available Online set to Yes. Note that a congregation/parish's End Date is not taken into account. So an end-dated congregation/parish will display in the app unless you set Available Online to No.
-   Ministry – Available options include all [Ministries](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/ministries-departments) in MinistryPlatform that have Available Online set to Yes. Note that a ministry's End Date is not taken into account. So an end-dated ministry will display in the app unless you set Available Online to No.
-   Month – Available options include all months of the year. This filters the list based on the events that occur in the selected month.

## Event Registration

Authenticated users can register for events using the Register button in the app, assuming all conditions are met for the event. For example, you must have a registration product and form associated with the event, and the event must be within the Registration Start and End dates. If the event is for kids, the app user can select to register the child for the event and provide their contact information as the parent/guardian.

| Family Member Selection | Registration Info |
| --- | --- |
| ![Example showing the event registration screen where you can select a person to register](../../../assets/4359a76a-a50e-463e-8bdb-eb0df6dbfb4a.png) | ![Example showing the event registration screen where you can enter registration information for the attendee and the parent](../../../assets/dae3413d-f8dd-4b32-8713-9f27a7461cb2.png) |

## Remind Me and Add to Calendar

For every event, the Event Detail screen shows two actions that app users can take: Remind Me and Add to Calendar. The Remind Me action allows the user to set a reminder notification for either In 1 Hour or Tomorrow, and they will receive a push notification at that time with a link to the event. The Add to Calendar action downloads an ICS file that the user can import into their device calendar, which shows the event title, date and time for this particular event (not recurring), event description, and meeting instructions.

![Event detail screen showing action buttons for Remind Me and Add to Calendar](../../../assets/4cf63109-eab8-4dfb-ac11-3c8e47ac9589.png)

The heading text "Actions" is customizable through the language packs.

## Promoting Events

Take your PocketPlatform events up a notch by adding the most important ones to your app's [Dashboard](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard). And don't forget to leverage [Lists of Lists](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/lists-of-lists) to organize and customize your information. For example, you could set up a screen before your Events list that displays featured events that you want to promote.

## Platform Configuration for Events in the App

Once you set up your [event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event) in MinistryPlatform, there are a few things that determine if it displays in PocketPlatform.

To display an event in your app, make sure the Event record has the following fields set appropriately:

-   Approved must be "Yes", meaning the [approval process](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-approval) has been completed for the event.
-   Web Approved must be "Yes".
-   Cancelled must be "No".
-   Visibility must be set to "Staff and Church" or "Public".

To display for use in [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite), make sure the Event record has Allow Check-In set to Yes.

To display for use in [FastPass](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/fastpass--check-in), make sure the Event record has Allow Check-In AND Allow Fastpass set to Yes.

For the best app experience, you may also want to include these Event fields:

Image

The default image attached to the Event record in the Files panel. This displays prominently in the app, so make sure it's engaging and relevant to the event!

Event Title

A short, friendly name that describes the event.

Event Dates & Times

The date and time when the event will occur.

Description

Additional information about your event, such as what to expect. We recommend keeping it short so it displays well on mobile devices.

Note: This Platform field can support basic HTML formatting so you can include things like bold text and bulleted lists. However, you'll want to make sure your app allows for HTML formatting in order for it to display as expected. Contact [Support](https://account.acst.com) for assistance.

Meeting Instructions

Provide guidance to people attending your event. This could include things that they need to know or may not be intuitive, like where to park or what to bring.

Primary Contact

The primary contact for the event. If configured, users can tap their name to send a message.

Note: Want to hide the entire contact or just the contact's photo? Want to allow app users to click the contact's name to email them directly? Contact [Support](https://account.acst.com) to add that functionality to your app.

Building/Room

If the event has a Room Reservation (on the Rooms & Groups tab of the Event record), it also displays in the app as long as you set Show Building Room Info to Yes on the Event record.

Online Registration Product

You can allow authenticated users to register for an event via a Register button in the app. Make sure you have a registration product and form associated with the event, along with appropriate Registration Start and End dates, if needed.

Note: A Registration Fee card displays in the app when the event has a deposit price and the base price is greater than $0.

External Registration URL

As an alternative to the online registration product, you may want to send users to form outside of the Platform. If you enter a URL here, the Register button displays. Note that Registration Start and End dates do not apply to external registration forms.

Related concepts  

-   [Livestreams](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/livestreams)
