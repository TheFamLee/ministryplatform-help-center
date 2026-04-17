---
title: "Participants Dashboard"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/participants-dashboard"
section: "help-topics"
slug: "help-topics/check-in-suite/classroom-manager/participants-dashboard"
topic_type: "topicref"
topic_id: "concept-2528"
uuid: "0b034750-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:26.361Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Classroom Manager"
  - "Participants Dashboard"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Classroom Manager"
  - "Participants Dashboard"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Participants Dashboard

From Classroom Manager, choose the appropriate event from the Event drop-down list. The options selected on the [Check-In Suite Home page](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home) determine the list of available events.

Then, a dashboard displays for an individual to see all the active Participants for the Groups associated with the selected Event. This includes each Participant's Name, gender, date of birth, age, check-in status, attributes (for example, allergies or photo preferences), Group, Room, Call Number, and Group Role. You can sort the dashboard by Last Name, First Name, Group, or Role.

Note: The dashboard displays up to 10,000 participants. If the Groups for the selected Event exceed that limit, some participants do not display in the Classroom Manager. However, they can still check in for the Event.

Once you select an Event, you can select a Participant from the grid to update their status, update their allergy information, and add other notes. When a Participant checks in, the system timestamps their record. The timestamp updates if the Participant moves from status Checked-in to Present.

## Page Views

These views show all of the Group Participants who meet the selected criteria. Each Group Participant displays one time per Event they belong to, so you may see the same person listed multiple times.

All Group Members

This shows every Group Participant in every Group associated with the selected Event. They may be checked in, marked present in a room, checked out, or not checked in or present at all.

Checked In

This only shows Group Participants who have already checked into the Event.

Marked Present

This only shows Group Participants who have checked in and have been marked present in a classroom.

Checked Out

This shows all Group Participants who have been successfully checked out of a classroom.

![Classroom Manager page views showing All Group Members, Check-in, Present, and Checked Out](../../../../assets/ac9df680-d5be-11ee-80bb-02421039f189.png)

## Filters

Search

Perform a simple search for the participant. You cannot use commas or wildcards.

Groups drop-down list

Display all groups associated with the selected event. You can choose specific groups to filter, and participants display accordingly on each page view. The Groups list is sorted alphabetically.

Rooms drop-down list

Display everyone who is checked in and confirmed to a room. If no one is checked into the room yet, the room won't show in the view. Participants listed under the "No Room" filter haven't been marked present in a room. You can choose specific rooms to filter, and participants display accordingly on each page view.

When you select groups and/or rooms, filtered values display under each Page View regardless of which View you selected.

In the example below, the individual selected the Babies and Fourth Grade groups in the Groups drop-down list filter, and the user is on the Checked Out page view of the Participants Dashboard. The filter displays six participants in the Fourth Grade and Babies groups that checked out.

![Classroom Manager showing Checked Out individuals filtered by the two groups](../../../../assets/aca1c710-d5be-11ee-80bb-02421039f189.png)

Note: Filters update the Participant grid but not counts. Total counts are related to the selected event and not the filters applied.

## Auto URL

After admins make all other selections, they can copy a read-only URL to use on other workstations to:

-   Automatically log in as the Auto Login User. To assign the Auto Login User, set the appropriate values for the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings):
    -   CIM, AutoLoginPassword
    -   CIM, AutoLoginUsername
-   Load the same [Home Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home) and Classroom Manager Settings.

Each URL you generate includes a church-specific token. All tokens issued do not expire and validate when you use the Auto URL. If you change the Auto Login Configuration Settings, the token becomes invalid. If token is invalid or not provided, an error displays. You can use the same Auto URL on multiple machines or stations, if needed.

Note: After you use the Auto URL, you must select the appropriate event in the upper-right corner.

Related concepts  

-   [Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager)
-   [Participant Details](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/participant-details)

Related tasks  

-   [Configuring Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/configuring-classroom-manager)

Related reference  

-   [Classroom Manager Use Cases](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/classroom-manager-use-cases)
