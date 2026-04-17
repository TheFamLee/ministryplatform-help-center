---
title: "Mission Trip Registration"
description: "Just like the registration function in the Mission Trip Detail widget — for your app!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-registration"
section: "help-topics"
slug: "help-topics/pocketplatform/mission-trips/mission-trip-registration"
topic_type: "topicref"
topic_id: "concept-b4loxmcg"
uuid: "94a19ba4-ef75-4fe2-af28-f4832def0ada"
last_modified: "2026-04-06T15:12:50.804Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Mission Trips"
  - "Mission Trip Registration"
keywords:
  - "mission trip"
  - "mission trip in pocketplatform"
  - "mission trip in app"
  - "mission trip registration"
  - "mission trip signup"
  - "register for mission trip"
  - "sign up for mission trip"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mission Trip Registration

> Just like the registration function in the Mission Trip Detail widget — for your app!

You can add the Mission Trips Registration screen to PocketPlatform. App users can submit an application to register for a mission trip.

![Example of the Mission Trip Registration screen for the Southeast Asia trip with trip dates and a form to fill out information](../../../../assets/de7bf461-0ff3-4a65-a706-391994a5fdbc.png)

-   Registration is only possible based on the Registration Start Date and Registration End Date. (The custom form's End Date is not considered.)
-   The image is sourced from the Pledge Campaign record.
-   The title comes from the Campaign Name on the Pledge Campaign record.
-   The dates are sourced from the related event.
-   The form begins below the dates, starting with the Form Instructions and followed by the Form Fields.
-   When a user submits the form:
    -   A Pledge record is created with the following information:
        -   The Donor record is set to the user signing up; If the donor doesn't exist yet, a new record is created.
        -   Pledge Campaign ID is the mission trip.
        -   Pledge Status is set to Active.
        -   The Total Pledge is the Fundraising Goal on the Pledge Campaign record.
        -   The First Installment Date is set to today.
    -   The Form Response and Form Answers records are created. The Pledge Campaign ID is set on the Form Response.
    -   The user sees a confirmation message that their form has been submitted, and they will be taken back to the [Mission Trip Detail](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-detail) screen.
