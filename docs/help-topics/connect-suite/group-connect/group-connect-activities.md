---
title: "Group Connect Activities"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-activities"
section: "help-topics"
slug: "help-topics/connect-suite/group-connect/group-connect-activities"
topic_type: "topicref"
topic_id: "concept-1744"
uuid: "cfe5eab0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:27.767Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Group Connect"
  - "Group Connect Activities"
keywords:
  - "grouplife"
  - "group life"
  - "group connect"
  - "groupconnect"
  - "group activities"
  - "group activity"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Connect Activities

The Activities tab in Group Connect displays upcoming and past events associated with the group. Associate activities with the group using the Room Reservation record created when scheduling.

![Example showing the Group Connect Activities tab on a laptop and a mobile device](../../../../assets/ffd144b7-a0a9-4c1c-92a3-2a72bc260385.png)

You can toggle between Upcoming Events (with a future Start Date) and Past Events (with a Start Date within the past three months) of the group. The list displays relevant activity information at a glance, which comes from the Event record:

-   Date: Event's date.
-   Location: Event's location. If there is none, the title of the Congregation associated with the event displays instead.
-   Meeting Instructions: Event's meeting Instructions that inform participants of what's needed to participate in the event.

## Managing Activities

You can view information about activities in the list. Authenticated users, if allowed by an admin, can also manage activities.

-   To edit activity information, click the ellipsis in the activity's row and select Edit. The Audit Log tracks changes made to Event and Group records through Group Connect.
    
    Note: If an activity is associated with more than one group, leaders cannot edit the event.
    
-   To cancel an upcoming event, click the ellipsis in the activity's row and select Cancel. This cancels the event, and it requires confirmation. If the event already passed, you can click the ellipsis and select Did Not Meet.
-   You can mark attendance for activities that already started (within the past 14 days) or are within one hour of their start time. Click the ellipsis in the activity's row and select Mark Attendance.

## Add a New Activity

If your admin allows it, you can add an activity for your group, right from Group Connect! If you have this ability, you'll see an Add Event button at the top of the Activities tab when you have Upcoming Events selected.

-   Title, dates, and times are required.
-   If the Event Date is within the eligible date range, the activity immediately displays in Group Connect.
-   When you save the information, the appropriate Event and Room Reservation records are created.
    -   The Congregation of the event is the one associated with the group.
    -   The Primary Contact is the authenticated user who scheduled the activity.
    -   The Visibility is set to 1-Private by default to ensure the event doesn't display on your website or app, but it will display as an option in Group Connect.
    -   The Event Type is the one configured for CLOUDAPPS, GroupMeetingEventTypeId.
    -   The Program is the one configured for CLOUDAPPS, GroupMeetingProgramId.
    -   The Meeting Room is the one configured for CLOUDAPPS, GroupMeetingRoomId. Remember to update the Room ID to best meet your needs. Best Practice: Create a Room record for an Off-Campus meeting or a "No Room" room.

Admins: To allow group leaders and primary contacts to add activities, configure the setting for CLOUDAPPS, ShowAddActivityButton with Value set to "1".

## RSVPs

People in the group can [RSVP for an upcoming activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity). This can help you gauge interest and plan ahead based on the number of people that attend.

Once someone selects an RSVP option, the following will occur:

-   Yes, I will be attending: An Event Participant record is created with a Participation Status of "02-Registered", and the RSVP Status is set to "Yes".
-   Maybe, I might be attending: An Event Participant record is created with a Participation Status of "01-Interested", and the RSVP Status is set to "Maybe".
-   No, I will not be attending: An Event Participant record is created with a Participation Status of "05-Cancelled", and the RSVP Status is set to "No".

If the participant changes their RSVP option, their Event Participation record updates with the appropriate Participation Status and RSVP Status. The Audit Log reflects these changes.

The number of people that responded to the RSVP for an activity displays on the Activities tab in Group Connect. You can click RSVPs: # to see the names of those who responded. The Attendance tab also shows each person's response for the selected activity.

Related concepts  

-   [Group Connect Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-attendance)
-   [Group Connect Participants](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-participants)
-   [Group Connect Sign-ups](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-sign-ups)
-   [Group Connect Info](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-info)
-   [Group Connect Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication)
-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)

Related tasks  

-   [RSVP for an Activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity)
