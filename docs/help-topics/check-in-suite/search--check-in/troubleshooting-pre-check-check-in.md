---
title: "Troubleshooting Pre-Check Check-In"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in"
section: "help-topics"
slug: "help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in"
topic_type: "topicref"
topic_id: "reference-7099"
uuid: "0af627f0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:26.283Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Search & Check In"
  - "Troubleshooting Pre-Check Check-In"
keywords:
  - "pre-check"
  - "QR code"
  - "check-in"
  - "kiosk"
  - "troubleshooting"
  - "name tags"
  - "attended mode"
  - "unattended mode"
  - "Troubleshooting"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Troubleshooting Pre-Check Check-In

Note: Pre-Check is a great tool to make check-in faster (and touchless!), not make a reservation or holding a spot.

Scan a Pre-Check QR code to bypass the [Household](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families) search screen and print the appropriate name tags (if you need name tags). An unsuccessful scan may display the "No Results Found" or Household screen.

## The "No Results Found" Screen

-   The tool misread the Pre-Check QR code and didn't return any results.
-   The [kiosk](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk) isn't set up correctly to display the Event.
-   It is too early (or too late!) to check into the Event.

## Kiosk Set-Up

-   The Campus must have Events to be eligible (unless the Event is in the Global Congregation, as determined by the COMMON, GlobalCongregationID [Configuration Setting](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)).
-   During kiosk setup, you may choose All Events in Ministries or Selected Events. If you identify specific events with the Selected Events option, they are eligible for Pre-Check check-in. If you selected All Events in Ministries, only events related to the selected Ministry by a Program are eligible for Pre-Check check-in. For example, if you selected Children's ministry, you must identify a Program related to Children's ministry on the Event record.

## Check-In Time

-   In [Attended Mode](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in), the Check-In window starts at the beginning of the Early Check-In Period and ends when the event ends.
    -   Start: The Event Start Date minus Early Check-In Period (60 minutes if unspecified).
    -   End: The Event End Date and time.
-   In [Unattended Mode](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in), the Check-in window starts at the beginning of the Early Check-In Period and ends after the Late Check-In Period ends.
    -   Start: The Event Start Date minus Early Check-In Period (60 minutes if unspecified).
    -   End: The Event Start Date plus Late Check-In Period (30 minutes if unspecified) OR when the Event is over, whichever happens first.

Note: In Unattended Mode, the Start of the Event determines the Check-In window. It does not consider the Event End Date.

## Household Screen is Displayed

If an individual checked in on their mobile device using Pre-Check, but when you scan the generated QR code, the system displays their Household rather than prints their name tags, one (or both!) of the following might be the issue:

-   They scanned an old Pre-Check QR code. Each Pre-Check is associated with a date, which must match the Event date.
-   They are a registered [Event Participant](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants) for an event that is not available at the kiosk, but the kiosk shows the Household. They may be able to check into the event on the Kiosk, depending on the Event [check-in search results](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants) settings.

Related concepts  

-   [Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in)
