---
title: "Get Started with Group Connect"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/get-started-with-group-connect"
section: "help-topics"
slug: "help-topics/connect-suite/group-connect/get-started-with-group-connect"
topic_type: "topicref"
topic_id: "concept-enf6fi7l"
uuid: "dcae4e60-c515-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:24.691Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Group Connect"
  - "Get Started with Group Connect"
keywords:
  - "grouplife"
  - "group life"
  - "group connect"
  - "groupconnect"
  - "Getting_Started"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Get Started with Group Connect

Here are some tips to set your groups up for success:

-   Confirm your group leaders are the primary contact or have a Group Role Type of Leader.
-   On the appropriate Group Role record(s), set Manages Volunteers to Yes.
-   Confirm leaders and primary contacts have a [User record](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/the-user-record) if they want to send messages, mark attendance, and so on.
-   Confirm leaders and primary contacts don't share an email address with another user. Each must have a unique email address.
-   Confirm the Group record has Available Online set to Yes, and it is not a volunteer group (that is, its Group Type has Volunteer Group set to No).
    
    Note: Groups that have a Group Type with Volunteer Group set to Yes will only show in [Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect).
    
-   To display groups on the [Groups](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups) and [Groups Map](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-maps) screens in your PocketPlatform app, confirm the Group record is marked with a Group Type that has Show On Group Finder set to Yes. By default, the app only shows groups that have a Start Date in the past and either no End Date or an End Date in the future. If you'd like to show future groups, contact [Support](https://account.acst.com) to enable this in your app.

And here are some additional setup details you need to know:

-   All dates and times display in the congregation's time zone.
-   Group Connect uses the API User to send emails. Make sure your API User has both the Administrators security role as well as a sufficient [email quota](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas) for any emails sent through Group Connect.
    
    Note: If you use a proxy email, replies may go to that proxy if the email provider doesn't honor explicit "reply to" settings.
    
-   See your church's logo at the top of Group Connect? It's the default file attached to your [Domain record](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts).
-   Review the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings):
    -   CLOUDAPPS, GroupMeetingEventTypeId: Set to the Event Type ID to use when events are created via Group Connect.
    -   CLOUDAPPS, GroupMeetingProgramId: Set to the Program ID to use when events are created via Group Connect.
    -   CLOUDAPPS, GroupMeetingRoomId: This is set to "1" or the lowest existing ID on deployment to ensure the flow works in every system at deployment. Set to the Room ID to use when events are created via Group Connect.
    -   CLOUDAPPS, ShowAddActivityButton: Set Value to "1" to allow leaders to add new activities.
    -   CLOUDAPPS, ShowAddParticipantButton: Set Value to "1" to allow leaders to add new participants.
    -   CLOUDAPPS, ShowEditGroupButton: Set Value to "1" to allow leaders to edit group information.
    -   CLOUDAPPS, ShowEditParticipantButton: Set Value to "1" to allow leaders to edit participant information.
    -   CLOUDAPPS, ShowGuestAttendance: Set Value to "1" to allow leaders to track guest attendance.
    -   CLOUDAPPS, DefaultHouseholdPosition: Set Value to the Household Position ID of the default Household Position for newly added participants.

Note: Don't be alarmed if you change a configuration setting and don't immediately see it reflected Group Connect. It may take up to 15 minutes for changes to display in Group Connect.

Related concepts  

-   [Group Connect Info](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-info)
-   [Group Connect Participants](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-participants)
-   [Group Connect Sign-ups](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-sign-ups)
-   [Group Connect Activities](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-activities)
-   [Group Connect Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-attendance)
-   [Group Connect Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication)
-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)

Related tasks  

-   [Accessing Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/accessing-group-connect)
-   [Set My Privacy in Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/set-my-privacy-in-group-connect)
-   [RSVP for an Activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity)
