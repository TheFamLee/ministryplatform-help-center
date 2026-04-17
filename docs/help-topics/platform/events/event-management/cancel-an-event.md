---
title: "Cancel an Event"
description: "Instructions to edit the Event record to cancel it, including what happens when you cancel the event and steps you may need to take afterward."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/cancel-an-event"
section: "help-topics"
slug: "help-topics/platform/events/event-management/cancel-an-event"
topic_type: "topicref"
topic_id: "task-126"
uuid: "e59ba020-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:19.814Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Event Management"
  - "Cancel an Event"
keywords:
  - "cancel event"
  - "duplicate event"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Cancel an Event

> Instructions to edit the Event record to cancel it, including what happens when you cancel the event and steps you may need to take afterward.

Sometimes things change, and you may need to cancel your carefully planned event. Or maybe you need to cancel a duplicate event that ended up on your calendar. Never fear! Edit a few fields to cancel it.

1.  In the navigation menu, click Events.
2.  Locate and open the event.
3.  Click Edit Record.
4.  Set the Cancelled field to Yes.
5.  If the event has active registration, set Registration Active to No.
6.  Update the Description and/or Meeting Instructions as needed.
7.  Click Save.

Once you cancel an event, a [trigger](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/database-triggers) causes the following to happen automatically:

-   The system adds \*\*\*CANCELLED\*\*\* to the beginning of the Event Title.
-   The event's Room Reservations set Cancelled to Yes, and the system adds \*\*CANCELLED\*\* to the Notes.
-   The event's Equipment Reservations set Cancelled to Yes, and the system adds \*\*CANCELLED\*\* to the Notes.
-   The event's Services Reservations set Cancelled to Yes, and the system adds \*\*CANCELLED\*\* to the Notes.
-   If applicable, the event is removed from Check-In Suite.

Did your event require payment? You must decide how to handle those payments. Some registrants may request a [refund](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments), and others may request you [change it to a donation](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/transferring-payments).

Need to cancel an Event Participant rather than the entire event? See [Manage Registrations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/managing-big-event-registrations).

What happens if you un-cancel an event? As long as you didn't manually edit the title of the event or reservations, the system removes the \*\*\*Cancelled\*\*\* text and displays the original event title. Allow a few minutes before making further changes to the event, as the "undo" overwrites new changes to the title.

Related concepts  

-   [Event Approval](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-approval)
-   [Reminders & Emails](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reminders--emails)
-   [Event Series](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-series)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants)
-   [Events & Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/events--groups)

Related tasks  

-   [Create an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event)
-   [Posting Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/posting-attendance)
-   [Reporting on Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reporting-on-events)
