---
title: "Group Record Security"
description: "This section examines why and how to keep Group records and Group Participant records secure."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-record-security"
section: "help-topics"
slug: "help-topics/platform/groups/group-record-security"
topic_type: "topicref"
topic_id: "concept-7217"
uuid: "e8e54ce0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:26.036Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Groups"
  - "Group Record Security"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A brief overview of groups in MinistryPlatform."
  - "This section examines why and how to keep Group records and Group Participant records secure."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Record Security

> This section examines why and how to keep Group records and Group Participant records secure.

You may need to limit access to Group and/or Group Participant records for security reasons. For example, you might secure the records of a group that deals with sensitive subject matter, such as Alcoholics Anonymous or Domestic Violence Survivors Support. This way, your staff and group members can participate and know that their information is secure.

You can secure a Group record and the Group Participant records using [record restrictions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/record-restrictions).

Related concepts  

-   [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups)
-   [Group Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/initial-setup-for-groups/group-roles)
-   [Group Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-participants)
-   [Events & Programs](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/events--programs)
-   [Group Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-attendance)
-   [Group Communication](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-communication)
-   [Group Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-reports)
-   [Inquiries](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/inquiries)
-   [Small Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/small-groups)

## Secure a Group Record

Limit access to a group's information.

-   If needed, a SPoC can create a User Group that can see a particular group.

Note: Be aware of the following:

-   If someone adds this group to an event for check-in, it works like any other groups in Check-In.
-   If the Group record has Available Online set to Yes, it shows on My Groups for group leaders and participants.
-   If this group's Group Type record has Show On Group Finder set to Yes, then it shows there (unless Is Full is set to Yes).
-   Third-party applications are unlikely to check group security.

1.  In the navigation menu, click Groups.
2.  Open the group's record.
3.  From the Actions menu, select Secure.
4.  Select Allow NOBODY except, then select the Users and/or User Groups that can see this group.
5.  Click Secure.

Now, only those users or those in the user group you selected can see this group.

Make sure you also secure any Group Participant records, as needed.

## Secure Group Participants

Limit access to a group participant's information.

-   If needed, a SPoC can create a User Group that can see the participants of a particular group.

Security is record-specific, so you must secure each Group Participant record you add to a secure group.

1.  In the navigation menu, click People Lists > Group Participants.
2.  Use the Group Name column to search for the relevant group(s).
3.  Select everyone in the group.
4.  From the selection drop-down list, select Current/Unsaved Selection.
5.  Review the list to ensure you have all the participants you want to secure.
6.  From the Actions menu, select Secure.
7.  Select Allow NOBODY except, then select the Users and/or User Groups that can see this group's participants.
8.  Click Secure.

Users outside of the specified User Group will not be able to find secured group members from the Group Participants page or tabs (sub-pages).
