---
title: "Group Connect Sign-ups"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-sign-ups"
section: "help-topics"
slug: "help-topics/connect-suite/group-connect/group-connect-sign-ups"
topic_type: "topicref"
topic_id: "concept-5156"
uuid: "d00f92c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:28.214Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Group Connect"
  - "Group Connect Sign-ups"
keywords:
  - "grouplife"
  - "group life"
  - "group connect"
  - "groupconnect"
  - "sign-ups"
  - "signups"
  - "group inquiry"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Connect Sign-ups

The Sign-ups tab in Group Connect allows an authenticated leader or primary contact to respond to Group Inquiries without requiring access to MinistryPlatform. (Group Inquiry records are created when someone signs up using the [Group Details widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details), if you have the option configured.)

![Example showing the Group Connect Sign-ups tab on a laptop and a mobile device](../../../../assets/bc71ee94-50d0-48c3-8e15-6e4c0fc2c17b.png)

In the list, you can see all the individuals who expressed interest in the group. If the system can match the interested person to a Contact record, their information displays, including the default image attached to their Contact record. Nickname, last name, mobile phone, email, and inquiry date display for each interested person. If they left a comment when they requested to sign up, you can view it here as well. You can sort the list by name or inquiry date.

## Manage Sign-ups

You can manage inquiries without logging in to the Platform.

1.  In Group Connect, open your group.
2.  Click the Sign-ups tab.
3.  Click the ellipsis on the row of the request you want to accept or decline.
4.  Select the appropriate action:
    
    -   Accept: The pending participant will be added to the group, and the associated records will be created. This requires confirmation.
        -   Contact Record: If no associated Contact record exists, one is created with the Contact Status of Active.
        -   Household Record: If there is no associated Household record, one is created with the Congregation/Parish set to the value in the COMMON, defaultCongregationID [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings).
        -   Participant Record: A Participant record is created with the start date of the accepted date and with the Participant Type specified in COMMON, defaultParticipantType [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings). The Participant record shows the note, "Created by Group Connect App".
        -   Group Participant Record: A Group Participant record is created for all pending placed participants with the date accepted as the start date. A note of "Created by Group Connect App" is added to the Group Participant record. The Group Member Type is sourced from the Group Type's Default Role.
    -   Reject: The pending participant will not be added to the group, and the Placed field will be set to No. This requires confirmation.
    
    Note: Pending participants will not receive an email after they are accepted or declined unless you have set up a process to email them.
    

Related concepts  

-   [Group Connect Participants](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-participants)
-   [Group Connect Info](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-info)
-   [Group Connect Activities](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-activities)
-   [Group Connect Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-attendance)
-   [Group Connect Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication)
-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)

Related tasks  

-   [Accessing Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/accessing-group-connect)
-   [RSVP for an Activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity)
