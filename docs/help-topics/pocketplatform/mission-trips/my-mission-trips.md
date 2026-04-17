---
title: "My Mission Trips"
description: "Just like the My Mission Trips widget — for your app!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/my-mission-trips"
section: "help-topics"
slug: "help-topics/pocketplatform/mission-trips/my-mission-trips"
topic_type: "topicref"
topic_id: "concept-18pzcjuu"
uuid: "67d6d31f-2d56-4e99-81ab-ed5cb29b40f2"
last_modified: "2026-04-06T15:13:26.925Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Mission Trips"
  - "My Mission Trips"
keywords:
  - "mission trip"
  - "mission trip in pocketplatform"
  - "mission trip in app"
  - "my mission trips"
  - "mission trip participant"
source: MinistryPlatform Help Center (ACS Technologies)
---

# My Mission Trips

> Just like the My Mission Trips widget — for your app!

You can add the My Mission Trips screen to PocketPlatform. When an app user logs in, they can view progress for their mission trips. They can view past, present, and future trips in the list.

![Example of the My Mission Trips screen showing the trips that the logged-in participant is going on](../../../../assets/e61be4c7-db72-412b-b9ff-e11b0ca1cf3e.png)

-   This screen lists any pledge campaigns that match the Campaign Type ID, where the authenticated user has a Pledge record.
-   A user's mission trip displays when the following criteria are met:
    -   The Pledge Campaign record has Allow Online Pledge set to Yes.
    -   The Pledge Campaign record has Event set to the mission trip.
    -   The mission trip's Event record has an End Date in the future.
    -   The mission trip's Event record has been approved, meaning both Approved and Web Approved are set to Yes.
-   Mission trips are sorted alphabetically by campaign name.
-   The status (such as "Active") comes from the Pledge Status on the Pledge record.
-   If the user is a head of household, they can see mission trips for other household members.
-   The mission trip's image is the file attached to the campaign.
-   When the user taps a card, the [Mission Trip Detail](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/mission-trip-detail) screen opens.
