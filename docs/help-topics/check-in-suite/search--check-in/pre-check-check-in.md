---
title: "Pre-Check Check-In"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in"
section: "help-topics"
slug: "help-topics/check-in-suite/search--check-in/pre-check-check-in"
topic_type: "topicref"
topic_id: "concept-4834"
uuid: "0ae2ee10-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:26.240Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Search & Check In"
  - "Pre-Check Check-In"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Search & Check In"
  - "Pre-Check Check-In"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Pre-Check Check-In

Note: Pre-Check is a great tool that is all about making check-in faster (and touchless!), not about making a reservation or holding a spot.

Both the PocketPlatform and Online Giving apps provide an avenue for users to check in on their mobile device. Points North also offers mobile check-in. After you select Pre-Check, the individual's [Household](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families) and check-in options display. You can select the events and/or groups Household members check into. The app creates an [Event Participant](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants) record with the participant status of 02-Registered. If checked into a Group, the Group Participant field on the Event Participant record (not the Group field) is completed. The app also generates and displays a QR code.

When you scan the Pre-Check QR code, [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite) searches for 02-Registered Event Participants registered for check-in events available at that kiosk. If found, Check-In Suite bypasses kiosk search options, changes the Event Participant status to 03-Attended, and prints name tags, if configured to do so.

If there are no 02-Registered Event Participants, Check-In Suite displays the Household search screen. Depending on the kiosk configuration, the individual may check in using the kiosk.

## Event Set-Up Requirements

-   An Event occurring at that [Campus](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home).
-   Allow Check-In field set to Yes.
-   The Participant is either in a group associated with the Event or the Search Results field is set to Allow Guests (Show Everyone).

## Equipment Requirement

-   PocketPlatform or Online Giving app or [Points North](https://help.acst.com/en/ministryplatform/help-topics/integrations/points-north-systems) integration
-   [2D Scanner](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup)

Related concepts  

-   [Search Results Appearance](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/search-results-appearance)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants)

Related tasks  

-   [Search & Check In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in)

Related reference  

-   [Troubleshooting Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in)
