---
title: "Mission Trips List"
description: "Just like the Mission Trip Finder widget — for your app!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trips-list"
section: "help-topics"
slug: "help-topics/pocketplatform/mission-trips/mission-trips-list"
topic_type: "topicref"
topic_id: "concept-kruvi3lt"
uuid: "dd390ee9-a87b-4e96-a2a7-5f82124bb423"
last_modified: "2026-04-06T15:13:01.570Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Mission Trips"
  - "Mission Trips List"
keywords:
  - "mission trip"
  - "mission trip in pocketplatform"
  - "mission trip in app"
  - "list of mission trips"
  - "mission trip finder"
  - "search mission trips"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mission Trips List

> Just like the Mission Trip Finder widget — for your app!

You can add the Mission Trips list screen to PocketPlatform. App users can search for available mission trips, which are sorted by soonest dates first.

![Example of the Mission Trips list screen showing a trip to South Asia with trip dates, capacity, and description](../../../../assets/755abda0-e4b3-446a-ba70-6a7f74841452.png)

-   A mission trip displays in the list when it meets the following criteria:
    -   The Pledge Campaign record has Allow Online Pledges set to Yes.
    -   The Pledge Campaign record has Event set to the mission trip.
    -   The mission trip's Event record has an End Date in the future.
    -   The mission trip's Event record has been approved, meaning both Approved and Web Approved are set to Yes.
-   You can pass in the Campaign Type ID to the screen. This is useful, for example, if you want to have separate screens for short-term mission trips and community mission trips.
-   Mission trips are sorted chronologically by start date.
-   The file attached to the campaign (if available) displays at the top of the card.
-   The title is sourced from the Campaign Title on the Pledge Campaign record.
-   The capacity is calculated based on the number of active pledges on the campaign compared to the Max Registrants value on the Pledge Campaign record.
-   The description comes from the Description field on the Pledge Campaign record. It shows up to three lines of text.
-   If the pledge campaign is associated with an event, trip dates from the Event record display. Otherwise, the trip dates do not show.
-   When the user taps a card, the [Mission Trip Detail](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-detail) screen opens.
