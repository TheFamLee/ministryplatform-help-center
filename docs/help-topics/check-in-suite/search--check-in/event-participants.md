---
title: "Event Participants"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants"
section: "help-topics"
slug: "help-topics/check-in-suite/search--check-in/event-participants"
topic_type: "topicref"
topic_id: "reference-1910"
uuid: "0a800d90-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:25.742Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Search & Check In"
  - "Event Participants"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Search & Check In"
  - "Event Participants"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Participants

## Check In and Event Participant Records

When a person checks in, the system creates or updates the person's Event Participant record as the labels print. You can see the Participant record on the Event record immediately.

If there is a printer error that prevents the labels from printing, the system doesn't create or update the Participant's Event Participant record. You'll need to address the error and check the person in again.

## Search Results and Events, Groups, and Rooms

When using the Check-In Kiosk, a Participant appears differently in search results based on how the Event, Group, and Rooms are set up in the Platform.

-   Expected (RSVP): This person is an Event Participant in the Event.
-   Expected (Group): This person is a Group Participant in a Group associated with a Room associated with the Event.
-   Not Expected (Guest): This person is not associated with the Event, but the Event allows guests to check-in.

## Expected Event Participants

When you check in an expected Event Participant with a status of "Registered" or "Attended", the related Groups & Rooms record determines the Group and Room. After you check in, the explicit Group and Room fields are set on the Event Participant record for reporting purposes. If the person is in a Group associated with a Room associated with the Event, their Group Role is included on Event Participant record.

While we don't recommend this, in the rare scenario where the Group or Room field is set on the Event Participant record before the Event Participant checks in, the following table helps you see how the system determines the Group and Room. If the Event Participant record has:

Important: Do not manually set the explicit Group Participant, explicit Group, or explicit Room fields on the Event Participant record. This is an explanation of how the system handles the data, not a recommendation for configuration. Best practice is to use the Rooms & Groups tab on the Event. The system sets the Group Participant, Group, and Room fields on the Event Participant record as appropriate during the registration and/or check-in process.

| Explicit Group Participant | Explicit Room | Group in Event > Rooms & Groups | Qualifier | Result |
| --- | --- | --- | --- | --- |
| True | True | True | If Groups Match | Show "Registered" using Group and explicit Room. |
| True | True | True | If Groups Don't Match | Shows "Registered" using explicit Group and explicit Room and "Expected" for each Group through Rooms & Groups. |
| True | True | False |  | Shows "Registered" using explicit Group and explicit Room. |
| True | False | True | If Groups Match | Show "Registered" using explicit Group, determines Room through Rooms & Groups. |
| True | False | True | If Groups Don't Match | Shows "Registered" using explicit Group, looks for Room Reservation sans Group and "Expected" for each Group through Rooms & Groups. |
| True | False | False |  | Show "Registered" using explicit Group, looks for Room Reservation without a Group. |
| False | True | True | If Rooms Match | Shows "Registered" using explicit Room and "Expected" for each Group through Rooms & Groups. |
| False | True | True | If Rooms Don't Match | Shows "Registered" using explicit Room and "Expected" for each Group through Rooms & Groups. |
| False | True | False |  | Shows "Registered" using explicit Room, no known Group |
| False | False | True |  | Shows "Expected" for each Room and Group Reservation |
| False | False | False |  | Shows "Registered", looks for Room Reservation without a Group |

Note: If a Room is unknown, the system looks at the Event to see if there are any Room(s) reserved for the Event without a Group specified. These Rooms become a "default Room" based on their current load and balance priority. The Check-In Suite does not reference explicit Group field on the Event Participant record.

Related concepts  

-   [Search Results Appearance](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/search-results-appearance)
-   [Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in)

Related tasks  

-   [Search & Check In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in)
-   [Adding Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-events#concept-6963)
-   [Add or Edit a Family](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family)
-   [Check in a Guest](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/check-in-a-guest)

Related reference  

-   [Troubleshooting Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in)
