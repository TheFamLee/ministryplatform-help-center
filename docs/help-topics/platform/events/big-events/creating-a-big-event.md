---
title: "Creating a Big Event"
description: "A guide on creating a big event, highlighting the importance of public presentation, registration options, and registration settings and actions."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/creating-a-big-event"
section: "help-topics"
slug: "help-topics/platform/events/big-events/creating-a-big-event"
topic_type: "topicref"
topic_id: "concept-5913"
uuid: "c2d64220-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:39.211Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Big Events"
  - "Creating a Big Event"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "A guide with links to helpful information regarding managing big events in MinistryPlatform."
  - "A guide on creating a big event, highlighting the importance of public presentation, registration options, and registration settings and actions."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Creating a Big Event

> A guide on creating a big event, highlighting the importance of public presentation, registration options, and registration settings and actions.

The logistics of creating and working with a big event are like working with other events in MinistryPlatform. What distinguishes a "big event" is that you promote it publicly, it may involve complex registration options, and it may involve volunteer teams. For all of these reasons, it is important to create your event with the public in mind.

To create an event, see the [Event Management](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management) section to get started.

## Reminders

When you create a big event, keep in mind the following:

-   You don't have to get it all right immediately. You can come back and edit later.
-   Get the big picture details as right as possible before you submit your event for approval.
-   Pay attention to what the public sees. Once your event is approved, review your event widgets to determine if the information would be clear to website guests.
-   Setting up a multi-day event? Consider the registration process. See the Settings and Actions section below.
-   Talk to your SPoC about whether you need a new Product or a Custom Form to gather additional information from registrants.
-   Talk to your SPoC about whether you need a special Process that notifies you when people register.
    
    Note: By default, the Form Response Submitted Process will notify the primary contact of the form when someone submits a response. You can always create a [Process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) that does exactly what you need!
    
-   Talk to your SPoC about whether you want a special nametag design for Check-In.

## Settings and Actions for Widgets

The following settings and actions impact what people see in Widgets.

-   Event Title: Name it exactly as you will promote it in your communication.
-   Congregation: This field determines the Congregation filter that the event displays for in event widgets.
-   Location: This field determines the name and address that displays in the Event Details & Registration widget. If you don't provide a location on the Event record, the location associated with the Congregation displays.
-   Meeting Instructions: This field displays on the Event Details & Registration widget and can display in the email receipt each registrant receives.
-   Event Description: This field displays on the Event Finder and Event Details & Registration widgets.
-   Program: This field determines the Ministry filter that the event displays under on the Event Finder.
-   Image: This displays on both the Event Finder and Event Details & Registration widgets.
-   Primary Contact: This field displays on the Event Details & Registration widget.
-   Event Start Date: Enter the exact date and time that the event starts. This is the date and time your website visitors see on the Event Finder and Event Details & Registration widgets.
-   Event End Date: Enter the exact date and time that the event ends.
-   Visibility Level: For the event to display in the Event Finder widget, set the Visibility Level to 4- Public.

## Settings and Actions for Registration

The following settings and actions impact event registration.

-   Participants Expected: You can automatically close registration when the event meets a specified number of Event Participants.
-   Registration Form: To gather additional information, select a Custom Form here.
-   Online Registration Product: The price and options for each person registering for the event.
-   Registration Start and Registration End: These fields determine when people can register. If you leave these blank, people can register immediately and register right up until the Event Start Date.
-   Registration Active: To allow people to register, set this to Yes.
-   Force Login: Set this field to Yes to require registrants to log in before they register.
    
    Note: Even when this is set to Yes, authenticated users can still register someone else who isn't in MinistryPlatform. When they do this, you will see a Default Participant record in the event. You can reassign the Default Participant using the [Assign Participant Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool).
    
-   External Registration URL: (Optional) Enter a third-party application link to redirect people to this URL for registration.
-   Submit: Submit this event for approval so that it can display in the widgets.

## Create One Registration Form for Multiple Event Dates

Create an event registration that allows people to register for multiple event dates with a single registration form.

For example, you might choose to create a single registration form for multiple event dates for a weekly event where people pick and choose which weeks they want to attend.

1.  Create a Group for each of the Events.
2.  Create an Event for registration.
    
    Note: This should be a dedicated registration event. This is not the event that displays on the calendar and do not use it to reserve a room.
    
3.  Create a Product with Product Option Prices.
    1.  Create one Product Option Price for each Group (event date).
    2.  For each Product Option, select the Add the Group option and associate the corresponding Group.
4.  Create an Event for each date.
5.  Associate the appropriate Group with each date.

You can view Participants that registered for each date within the appropriate Group.

Related tasks  

-   [Managing Big Event Registrations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/managing-big-event-registrations)
-   [Managing Volunteers for Big Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/managing-volunteers-for-big-events)
-   [Checking in to Big Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/checking-in-to-big-events)
-   [Communicate with Event Attendees](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/following-up-with-event-attendees#task-6013)
-   [Update Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/following-up-with-event-attendees#task-8469)
-   [Assign Milestones to Event Attendees](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/following-up-with-event-attendees#task-1199)
