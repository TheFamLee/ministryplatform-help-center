---
title: "Group Connect Participants"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-participants"
section: "help-topics"
slug: "help-topics/connect-suite/group-connect/group-connect-participants"
topic_type: "topicref"
topic_id: "concept-7254"
uuid: "cffbe3b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:28.096Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Group Connect"
  - "Group Connect Participants"
keywords:
  - "grouplife"
  - "group life"
  - "group connect"
  - "groupconnect"
  - "participant"
  - "group participant"
  - "current member"
  - "past member"
  - "deactivate member"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Connect Participants

The Participants tab in Group Connect displays a list of current group participants and information about them.

![Example showing the Group Connect Participants tab on a laptop and a mobile device](../../../../assets/8b14936b-33ba-4a4c-a888-af1c780115b7.png)

## Current Members / Past Members

You can toggle between Current Members and Past Members (those who have an end date) of the group. The list displays relevant participant information at a glance, which comes from the Participant record:

-   Name: Participant's Last Name, Nickname. If the Nickname field is empty, the Group Member's First Name displays.
-   Birthday: Participant's Birthday (month and day), if entered and shared.
-   Phone Number: Participant's mobile and home phone numbers, if available.
-   Email Address: Participant's email address.
-   Home Address: Participant's address.
-   Member Since: Participant's Start Date.
-   Group Role: Participant's Group Role.
-   Last Attended: The last time the Participant attended a Group Meeting. Updated through a routine.
-   Image: The image attached to the participant's Contact record. If there is no image attached, an image with the person's initials displays instead.
    
    Note: If you can edit participant information in Group Connect, you can add a photo!
    

Group leaders can see all participant information. However, participants may not want other group members to access their information (as determined by their [privacy settings](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/set-my-privacy-in-group-connect)). When a participant selects to hide certain fields, the text grays out and a lock icon displays next to it. That way, you know not to share it with others. If there is no data entered for a field, it displays "--".

You can filter participants by Role Type and Role(s). From your selection, you can send a message!

## Managing Participants

Primary Contacts of the group and members with the Group Role Type of "Leader" can:

-   Remove or deactivate a group member. Click the ellipsis on their row and select Remove.
    -   This adds the End Date on the Group Participant record with the current date and time.
    -   This requires a note with the reason for removal and confirmation.
    -   Once remove, the individual is moved to the Past Members list.
-   Reactivate a past member. Click the ellipsis on their row and select Reactivate.
    -   This adds a new Group Participant record with the start time as the current date and time and no end date.
-   Send a message to all or selected participants. Select the participants and select Send message from the Select An Action drop-down menu. See [Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication) for details.

### Add a New Participant

If your admin allows it, you can add a participant to your group right from Group Connect! If you have this ability, you'll see an Add Participant button at the top of the Participants tab.

-   First name, last name, household position, email, and start date are required.
-   Phone number is optional.
-   Group Connect attempts to match on Nickname or First Name, Last Name, and Email or Mobile Phone. If there is a match not currently in the group, they are added. If there is a match but they are a current group participant, the duplicate will not be added and a message displays. If there is no match, the appropriate Contact, Household, Participant, and Group Participant records are created. The new Contact has a Contact Status of "Active".
-   The date and time you add the person is the Participant and Group Start Date.
-   Group Role is determined by the Default_Role_Table.[Group_Role_ID] field on the group's Group Type record.
-   The Participant Type is the value in Configuration Setting COMMON, defaultParticipantType.

Admins: To allow group leaders and primary contacts to add participants, configure the setting for CLOUDAPPS, ShowAddParticipantButton with Value set to "1". To set a default Household Position for new participants, configure the setting for CLOUDAPPS, DefaultHouseholdPosition.

### Edit a Participant's Info

If your admin allows it, you can edit information about a participant in your group, right from Group Connect! This includes name, household position, email address, phone number, and photo. If you have this ability, you'll see an Edit option when you click the ellipsis at the end of a participant's row. The Audit Log tracks changes made to Contact, Household, and Participant records using Group Connect.

Admins: To allow group leaders and primary contacts to edit participant information, configure the setting for CLOUDAPPS, ShowEditParticipantButton with Value set to "1".

Related concepts  

-   [Group Connect Info](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-info)
-   [Group Connect Sign-ups](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-sign-ups)
-   [Group Connect Activities](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-activities)
-   [Group Connect Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-attendance)
-   [Group Connect Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication)
-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)

Related tasks  

-   [Set My Privacy in Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/set-my-privacy-in-group-connect)
-   [RSVP for an Activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity)
