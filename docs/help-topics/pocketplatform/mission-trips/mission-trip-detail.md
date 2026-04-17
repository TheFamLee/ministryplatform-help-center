---
title: "Mission Trip Detail"
description: "Just like the Mission Trip Detail widget — for your app!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-detail"
section: "help-topics"
slug: "help-topics/pocketplatform/mission-trips/mission-trip-detail"
topic_type: "topicref"
topic_id: "concept-9xnkvxvj"
uuid: "af3e32d2-e332-4bec-a449-eb60ef0ce44e"
last_modified: "2026-04-06T15:12:40.419Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Mission Trips"
  - "Mission Trip Detail"
keywords:
  - "mission trip"
  - "mission trip in pocketplatform"
  - "mission trip in app"
  - "mission trip detail"
  - "mission trip information"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mission Trip Detail

> Just like the Mission Trip Detail widget — for your app!

You can add the Mission Trip Detail screen to PocketPlatform. Once app users find a mission trip they're interested in, they can tap it to see more information.

![Example of the Mission Trip Detail screen for the Southeast Asia trip with trip dates, description, participant goal, spots remaining, registration date, and trip leader, with a button to apply for the trip](../../../../assets/cbad1837-1322-4e33-9f89-1d7e216eb189.png)

-   A mission trip's details display when the following criteria are met:
    -   Registration Start and End dates are defined, and today's date is between them.
    -   The Allow Online Pledge field is set to Yes.
    -   The amount of maximum registrants (if defined) has not been reached.
    -   The fundraising goal is defined. This will be the total pledge for each applicant.
    -   The mission trip's Event record has been approved, meaning both Approved and Web Approved are set to Yes.
-   If the pledge campaign is associated with an event, trip dates from the Event record display. Otherwise, the trip dates do not show.
-   The image is sourced from the Pledge Campaign record.
-   The title comes from the Campaign Name on the Pledge Campaign record.
-   The description is sourced from the Description on the Pledge Campaign record.
-   Participant Goal comes from the Fundraising Goal on the Pledge Campaign record.
-   Spots Remaining is the number of active pledges, and the total spots comes from the Maximum Registrants field on the Pledge Campaign record. If Maximum Registrants is blank, then Spots Remaining does not display at all.
-   The Register By date comes from the Registration End on the Pledge Campaign record.
-   The Trip Leaders section is a list of the contacts on active pledges where Trip Leader is set to Yes.
-   The Apply button opens the [Mission Trip Registration](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-registration) screen.
-   The Give Towards Trip button opens your [Giving](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving) screen and passes in the Program ID.
