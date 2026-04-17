---
title: "Event Participants"
description: "A brief overview of the Event Participants page, including the fields you'll find in this page and their definitions."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants"
section: "help-topics"
slug: "help-topics/platform/events/event-management/event-participants"
topic_type: "topicref"
topic_id: "reference-747"
uuid: "d03f2e40-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:28.468Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Event Management"
  - "Event Participants"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "This section includes information about managing Event records in MinistryPlatform, such as how to create, approve, and cancel events and event series, attendance and reports, event reminders, and more."
  - "A brief overview of the Event Participants page, including the fields you'll find in this page and their definitions."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Participants

> A brief overview of the Event Participants page, including the fields you'll find in this page and their definitions.

You can view event participants under People Lists > Event Participants. It's a line-by-line representation of all the Participant records associated with events.

You may have multiple lines per person; for example, if you attended an event last month and registered for an event occurring next month, you'll have two records on the Event Participants page - one from last month's Event and one for next month's Event.

## Event Participant Fields

Event

The event associated with the participant.

Participant

The applicable Participant record.

Participation Status

There are several Participation Statuses:

-   01 Interested: "I'm thinking about attending but haven't registered yet."
-   02 Registered: "I signed up for this event!" Event Registration uses this status.
-   03 Attended: "I am on campus somewhere and confirmed I am here, probably by checking in at a kiosk. I might not have made it to my appropriate room or class yet."
-   04 Confirmed: "Someone that can take attendance saw me in the room where I am supposed to be and confirmed that I actually came to class."
-   05 Canceled: "I thought I was coming but changed my mind, or someone thought they saw me but then realized I wasn't actually there." For more on canceling an Event Participant, see [Managing Big Event Registrations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/big-events/managing-big-event-registrations).
-   06 No Show: "I registered for the Event but did not show up."
-   20 Abandoned: "I started registering but didn't finish submitting the form." The Abandoned Invoice Clean Up Process uses this status. Learn more about abandoned invoices on [Default Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/default-processes).
-   21 Awaiting Payment: "I registered but may not have paid yet." Event Registration and the Abandoned Invoice Clean Up Process both use this status. If you receive payment, the Participation Status updates to Registered. Otherwise, If you don't receive payment, the Participation Status updates to Abandoned.

Time In

The time an attendance tool like Check-In or Roll Scan Attendance marked the participant as attended.

Time Confirmed

The time the participant plans to attend an event in response to an invitation.

Time Out

The time the Classroom Manager checks out the participant.

Notes

Additional comments added manually or through check-In, Classroom Manager, or widgets.

Group Participant

The event participant's Group Participant record, if the event relates to the group. Group and Event records are related. You can set this value manually or through widget registration, Check-In Suite attendance, the Roll Scan Attendance tool, various reports, or a nightly routine.

Once you set this field on the Event Participant record, MinistryPlatform doesn't record any changes to the Group record. These values become independent.

CAUTION: We do not recommend you set this value manually.

Check In Station

The IP address or what's in the Machine Name field on the Check-In Suite home screen of the Check-In station used to check in.

Call Parents

You can use this field to customize the Call Parents feature in the Classroom Manager.

Setup Date

The date and time the system created the Event Participant record.

Group

The group related to the Group Participant. You can set this value manually or through widget registration, Check-In Suite attendance, the Roll Scan Attendance tool, various reports, or a nightly routine.

Once you set this field on the Event Participant record, MinistryPlatform doesn't record any changes to the Group Participant record. These values become independent.

CAUTION: We do not recommend you set this value manually.

Room

The room related to the Rooms & Groups (Room Reservation) where they attended the event. You can set this value manually or through widget registration, Check-In Suite attendance, the Roll Scan Attendance tool, various reports, or a nightly routine.

CAUTION: We do not recommend you set this value manually.

Group Role

The group role from the associated Group Participant record.

Response

If applicable, the Response record of the opportunity configured to add to the event of those that responded.

Registrant Message Sent

If applicable, this field indicates whether the optional registrant message was sent.

Attending Online

If set to Yes, the participant attends the event virtually, not physically. You can set this field manually or based on an Option Price selection.

Related concepts  

-   [Event Approval](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-approval)
-   [Reminders & Emails](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reminders--emails)
-   [Event Series](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-series)
-   [Events & Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/events--groups)
-   [Participants or Members](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members)

Related tasks  

-   [Create an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event)
-   [Cancel an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/cancel-an-event)
-   [Posting Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/posting-attendance)
-   [Reporting on Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reporting-on-events)
