---
title: "Events & Groups"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/events--groups"
section: "help-topics"
slug: "help-topics/platform/events/event-management/events--groups"
topic_type: "topicref"
topic_id: "concept-2466"
uuid: "e5f35d10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:25.857Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Event Management"
  - "Events & Groups"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "This section includes information about managing Event records in MinistryPlatform, such as how to create, approve, and cancel events and event series, attendance and reports, event reminders, and more."
  - "Events & Groups"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Events & Groups

Important: Check-In Suite does not use the Event Groups concept. This article is for My Groups and various attendance reports. You don't need to associate Groups with Events using the Groups or Events sub-pages. Use the Rooms & Groups or Rooms & Events sub-pages. The nightly Data Quality Routine creates Event Groups for any Groups in the Event Rooms table associated with future Events. This way, reports and tools that use Event Groups are still helpful while you transition to using Event Rooms as part of Check-In Suite.

-   You can associate Groups with Events to:
    -   Make it easier to take attendance (for example, in My Groups or the Group Attendance Tool).
    -   Make it easier to manage Groups (for example, the event displays on the group's calendar in My Groups).
    -   Make it easier to run reports (for example, if you wanted to see event attendance specific to a certain group).
    -   Use [group features](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups) in your PocketPlatform app.
-   To associate a Group with an Event, you can do one of the following:
    -   Add the Group to the Rooms & Groups tab of your Event. The nightly Data Quality Routine then creates the Event Groups record;
    -   Go to the Event record, click the Groups tab, then add Groups; or
    -   Go to the Group record, click the Events tab, then add Events.
-   If you associate a Group with an Event, you can select the Groups option in the Copy window to copy the association into future Events in a series.
-   When you associate a Group with an Event, you create an Event Group record in the Facilities folder.

Note: To use Check-In Suite or the Group Attendance Tool, you must add the Group to the Rooms & Groups tab on the Event record.

## Group Members Becoming Event Participants

Group Participants of a Group associated with an Event become Event Participants when:

-   They check into the event using Check-In.
-   Someone marks them present in Check-In Suite.
-   Someone invites them or marks them as attended from the [My Groups](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups) widget or [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect).
-   Someone marks them as attended from the Group Attendance Tool.
-   They sign up for the event online.

## Associate Groups with Multiple Events

The easiest way to associate groups with multiple events is to associate them when you create an event series. To do so, you would create your first event, associate the groups, and select the Groups option in the Copy window when you create the series. You can also manually associate a group with existing events.

1.  In the navigation menu, click Events.
2.  Select all the events you want to associate the group with. You can save this selection for later.
3.  In the navigation menu, click Groups.
4.  Open the appropriate Group record.
5.  Click the Events tab.
6.  From the Actions menu, select Add Events.
7.  In the Events field, click the ![magnifying glass](../../../../../assets/c14d7af7-197d-4f22-8a21-35156573534c.png).
8.  In the selection drop-down, choose the selection you created or saved earlier.
9.  Click Confirm Selection.
10.  Click Add.

## Associate an Event with Groups

You can manually associate an event with existing groups.

1.  In the navigation menu, click Groups.
2.  Select all the groups you want to associate with an event. You can save this selection for later.
3.  In the navigation menu, click Events.
4.  Open the appropriate Event record.
5.  Click the Groups tab.
6.  From the Actions menu, select Add Groups.
7.  In the Groups field, click the ![magnifying glass](../../../../../assets/c14d7af7-197d-4f22-8a21-35156573534c.png).
8.  In the selection drop-down, choose the selection you created or saved earlier.
9.  Click Confirm Selection.
10.  Click Add.

The groups you selected display on the event's Groups tab.

## Remove Associations Between Events and Groups

-   You must have Delete rights on the Event Groups page and the Groups tab of Events.

To end the association between events and groups, you must delete the Event Group records. This doesn't delete the events or the groups themselves, just the connection between them.

Warning: Delete with care! This is a powerful tool and you should use it with extreme caution. Any data you delete from MinistryPlatform is completely gone. To recover deleted data requires Professional Services and incurs a cost. As such, you should limit this feature to users trained to use it wisely and correctly.

Option 1 - Delete from the Event Record:

1.  In the navigation menu, click Events.
2.  Open the Event record.
3.  Click the Rooms & Groups tab.
4.  Select the groups to remove.
5.  From the Actions menu, select Delete.
6.  Click Delete.
7.  Click OK.

Option 2 - Delete from the Group Record:

8.  In the navigation menu, click Facilities > Event Groups.
9.  Clear any existing selection.
10.  Select the records to remove.
11.  From the Actions menu, select Delete.
12.  Click Delete.
13.  Click OK.

Related concepts  

-   [Event Approval](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-approval)
-   [Reminders & Emails](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reminders--emails)
-   [Event Series](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-series)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants)

Related tasks  

-   [Create an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event)
-   [Cancel an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/cancel-an-event)
-   [Posting Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/posting-attendance)
-   [Reporting on Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/reporting-on-events)
