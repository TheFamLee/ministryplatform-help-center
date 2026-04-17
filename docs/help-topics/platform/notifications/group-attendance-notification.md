---
title: "Group Attendance Notification"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-attendance-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/group-attendance-notification"
topic_type: "topicref"
topic_id: "concept-9551"
uuid: "cad33dc0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.963Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Group Attendance Notification"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A general overview on automated emails, or notifications, in MinistryPlatform."
  - "Group Attendance Notification"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Attendance Notification

This notification does two things: it sends an attendance reminder to the group leader, reminding them to take attendance, and it schedules the group's next meeting. If needed, you can stop either or both of these things directly from the Group record.

Note: The previous version of the Group Attendance notification relied on both Group and Event Group records to create the group's next meeting and send the attendance notification. The Group Attendance notification relies only on the Group record.

Note: This notification works best for groups that meet weekly. These groups typically are not part of a corporate worship service — think small groups or life groups not Sunday School classes.

## Examples

An important feature is the ability to use the Next Scheduled Meeting field to schedule one-time meetings and get back on track with the regular schedule without disruption. Consider the following examples:

-   The Group Leader schedules a future, one-off event. The Anderson Small Group usually meets on Tuesday evenings. But when they learn it's Sue's birthday, the group leader schedules a meeting for Friday night to celebrate. So this week (and only this week), the group meets on Tuesday, Friday, and then the next Tuesday.
    -   The routine adds the date of the one-off event to the Next Scheduled Meeting field.
    -   The group will meet on Friday to celebrate Sue.
    -   If eligible, the attendance reminder email sends on Saturday morning.
    -   The routine looks at the date in the Next Scheduled Meeting field, sees that it is in the past, and replaces it with the next meeting according to the group's Meeting Day and Time.
-   A future date is added to the Next Scheduled Meeting Field. The Smith Life Group pauses each winter when most of its members head south for warmer climates. But they regather the first Monday of May when everyone returns home. The Life Group administrator enters the months-away May meeting date into the Next Scheduled Meeting field.
    
    -   The routine schedules the next meeting for the date set in the Next Scheduled Meeting field.
    -   The routine looks at the date in the Next Scheduled Meeting and, seeing it's in the future, does not send the attendance reminder or schedule a meeting according to the regular schedule.
    -   The group will regather on the first Monday in May, sharing photos of their adventures.
    -   On the first Tuesday in May, the attendance reminder email is sent, if eligible.
    -   The routine looks at the date in the Next Scheduled Meeting field, sees that it is in the past, and replaces it with the next meeting according to the group's Meeting Day and Time.

## Troubleshooting

-   Group Primary Contact not receiving their notification? Make sure they have a valid email address and a user account.
-   Group Primary Contact not receiving their notification (and you've confirmed they have a valid email address and user account)? Confirm that Send Attendance Notification is set to Yes.
-   Next Group Meeting wasn't created? Confirm that Create Next Meeting is set to Yes.

## Views

Want to see which groups receive notifications? There's a view for that! Use the Attendance Notification Groups view on the Groups page to see which groups receive the notification with a current or future event. You can also explore fields to determine why a group does or does not receive the nightly Attendance Notification.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)

Related tasks  

-   [Group Attendance Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/group-attendance-tool)
-   [Roll Scan Attendance Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/roll-scan-attendance-tool)

## Attendance Notification

The first part of the Group Attendance Notification sends a reminder email to the primary contacts of groups that have met in the past 24 hours and haven't posted attendance. The email includes an auto-login link directly to the event so they can post attendance using tools or Group Connect. This makes it easy to keep updated attendance records.

-   Frequency: Daily.
-   Recipients: The group's primary contact where the group met within the previous 24 hours, they didn't post attendance, and the group meets the initial configuration eligibility requirements listed below.
-   From/Reply To: This field populates with the From and Reply To fields of the message template in the SERVICES, AttendanceNotificationTemplateID configuration setting.
-   Contents: The message template contents are in the SERVICES, AttendanceNotificationTemplateID configuration setting.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: Yes. Attendance reminders are available in MinistryPlatform, and you can view them on the Messages page. They are recorded in the audit log.
-   Configuration Settings:
    -   SERVICES, AttendanceNotificationTemplateID specifies which template to use for notifications. Set this to 0 (zero) to turn off all attendance notifications.
-   Merge Fields Supported: [Nickname], [Event_Group_Listing].
-   Initial Configuration for Eligibility: To send the attendance notification to the group primary contact, confirm these settings on the Group record:
    -   Primary Contact: The primary contact must have an email address and a user account.
    -   End Date: This must be a future date or left blank.
    -   Available Online set to Yes: This ensures the group is available in tools and Group Connect.
    -   Send Attendance Notification set to Yes: Set this to No if you don't want to send attendance reminders.
-   Optional Configuration: Modify the template to fit your church.
-   How to Stop:
    -   For One Group: Set Attendance Notification to No on the Group record.
    -   For All Groups: Set the value field on SERVICES, AttendanceNotificationTemplateID to 0 (zero).

## Create Next Group Meeting

If you haven't already manually created the Group's next meeting, the second part of the Group Attendance Notification creates the Group's next meeting according to each Group's configuration.

-   Frequency: Daily.
-   Configuration Settings:
    -   CLOUDAPPS, GroupMeetingRoomId specifies the Room to use when you create a Room Reservation from a Group record that doesn't have a Default Group Meeting Room.
    -   SERVICES, AttendanceNotificationEventVisibility specifies the Event Visibility for automatically created Events.
    -   CLOUDAPPS, GroupMeetingEventTypeId specifies the Event Type for automatically-created events.
    -   CLOUDAPPS, GroupMeetingProgramId specifies the Program for automatically-created events.
-   Initial Configuration Eligibility: To schedule the Group's next meeting, confirm these settings on the Group record:
    -   Start Date: This must be a past date. You can't create Meetings for Groups with a future Start Date.
    -   End Date: This field must be a future date or left blank.
    -   Meeting Time: Select your Group's meeting time. Use this to schedule future events.
    -   Meeting Day: Select your Group's meeting day. Use this to schedule future events.
    -   Meeting Frequency: Select how often your Group meets. If Meeting Frequency is blank and Create Next Meeting is set to Yes, the routine assumes the Group meets weekly.
    -   Default Meeting Room: Select where your group meets. Use this to schedule future events. If you don't select a room, the routine uses the room identified on CLOUDAPPS, GroupMeetingRoomId.
    -   Create Next Meeting is set to Yes: A nightly routine automatically schedules the next meeting and advance Next Scheduled Meeting date. Set to No to turn off or pause meeting creation.
-   How to Stop: Set Create Next Meeting to No.

If Create Next Meeting is set to Yes and you haven't manually created the next event:

-   MinistryPlatform creates your Group's Next Meeting based on the Group's Configuration and Configuration settings.
    -   The Event's Title is "[Group Name] Meeting".
    -   The Event's Congregation is the Group's Congregation.
    -   The Event's Primary Contact is Group's Primary Contact
    -   The Event's Start Date and Time is the Group's Meeting Day and Meeting Time.
    -   The Event's End Date and Time is the Group's Meeting Day, Time, and Duration.
        
        Note: If Group Meeting Duration is blank and Create Next Meeting is set to Yes, the routine assumes the Group Meeting Duration is 60 minutes. (You can run the Audit Log Search Selected report to view meetings with the specified Meeting Duration.)
        
    -   The Event's Room is the Group's Default Meeting Room. If there is no Default Meeting Room, the routine uses the room identified in CLOUDAPPS, GroupMeetingRoomId.
        
        Tip: Create a room record for an Off-Campus or "No Room" room and set that as the Group Default Meeting Room.
        
    -   The Event's Program is the Group's Default Program, as identified in CLOUDAPPS, GroupMeetingProgramId.
    -   This routine creates the events when it runs overnight. It creates the Next Scheduled Meeting Event depending on the Group's configuration, so it may vary based on the Group's setup. It won't create any meetings more than seven days in the future.
-   The Next Scheduled Meeting field populates with the next Group Meeting.
    -   If the date is in the past and Create Next Meeting is set to Yes, the nightly routine moves this date forward and creates the next Event based on Meeting Day, Frequency, and Duration.
    -   If you manually create a future event, the nightly routine adds that date and time to this field.
-   The routine that creates the Next Scheduled Meeting that creates the new event runs nightly. It will not create an event more than seven days in the future.

Note: MinistryPlatform schedules group meetings according to the group's Meeting Day and Time unless there is a future date in the Next Scheduled Meeting field. If there is a future date, MinistryPlatform creates the group meeting according to the Next Scheduled Meeting regardless of whether this aligns with Meeting Day and Meeting Time. This means you can manually schedule a one-time meeting that is different than the regularly scheduled Meeting Day and Time, and the routine returns you to your regular schedule when that event ends. Win-win!

Tip: Have a group of snowbirds who don't meet during the winter or a parents group that takes the summer off? You can pause the routine! To do this, either:

-   Set Send Attendance Notification to No; or
-   Add the meeting date to the Next Scheduled Meeting field.

In both cases, MinistryPlatform won't send notifications or schedule future meetings until the date specified in the Next Scheduled Meeting field.
