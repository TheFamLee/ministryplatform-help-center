---
title: "Event Registration Routine"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/routines/event-registration-routine"
section: "help-topics"
slug: "help-topics/platform/routines/event-registration-routine"
topic_type: "topicref"
topic_id: "concept-3878"
uuid: "ca073b30-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:36.164Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Routines"
  - "Event Registration Routine"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Routines"
  - "Event Registration Routine"
  - "portal"
  - "MinistryPlatform Routines"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Registration Routine

## Expected Participants and Active Registration

When you update a row on the Event Participants table that exceeds an event's Participants Expected value, this routine sets Registration Active to No, turning off event registrations.

## Frequency

This routine runs every 15 minutes.

Note: This routine does not close event registration when it reaches the Expected Participants maximum. The system examines the event participants, counts those registered, and closes registration when that number is reached.

Note: This was previously a database trigger.

Related concepts  

-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines)

Related reference  

-   [Routines FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-faq)
