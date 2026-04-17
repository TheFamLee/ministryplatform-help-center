---
title: "Team Progress for Mission Trips"
description: "Just like the team progress function in the My Mission Trips widget — for your app!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/mission-trips/team-progress-for-mission-trips"
section: "help-topics"
slug: "help-topics/pocketplatform/mission-trips/team-progress-for-mission-trips"
topic_type: "topicref"
topic_id: "concept-17axpbsx"
uuid: "b3e45838-2546-4213-8aac-a46a98c1f006"
last_modified: "2026-04-06T15:13:36.057Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Mission Trips"
  - "Team Progress for Mission Trips"
keywords:
  - "mission trip"
  - "mission trip in pocketplatform"
  - "mission trip in app"
  - "mission trip team progress"
  - "mission trip fundraising"
  - "mission trip leader"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Team Progress for Mission Trips

> Just like the team progress function in the My Mission Trips widget — for your app!

You can add the Team Progress screen to PocketPlatform. Mission trip leaders to see their team's progress like the My Mission Trips widget. This includes trip participant fundraising information. If a user is not a leader, they only see their own progress in the app, not anyone else's progress.

![Example of the Team Progress screen for the logged-in leader showing the participants in the Southeast Asia trip, their goal and amount raised](../../../../assets/684154c1-23a3-435b-abe4-0acf60012b72.png)

-   App users can access the Team Progress screen from the Detail screen of the mission trips they are leading.
-   This screen is only available if the authenticated user is a team leader for the selected mission trip.
-   The headline is sourced from the language pack.
-   The subtitle shows the Campaign Name from the Pledge Campaign record and the trip leader's Display Name.
-   Each card displays a trip participant where their pledge matches the selected mission trip.
    -   The optional participant image comes from the file attached to the Contact record associated with the participant.
    -   The participant's information comes from the Contact record, including the Display Name, Email Address, Mobile Phone. The Status comes from the Pledge Status on the Pledge record, and the Support Goal is the Total Pledge on the Pledge record. The Amount Raised is the total of the Donation Distributions where the Pledge ID matches the participant. If any of this information is blank, it does not display.
    -   The team leader can tap the participant's email address or phone number to initiate an email or call on their device.
