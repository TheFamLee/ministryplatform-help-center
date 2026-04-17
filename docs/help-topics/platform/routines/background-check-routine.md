---
title: "Background Check Routine"
description: "This routine updates the Expired field on \"All Clear\" Background Checks (that is, records that have the All Clear field set to 1)."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/routines/background-check-routine"
section: "help-topics"
slug: "help-topics/platform/routines/background-check-routine"
topic_type: "topicref"
topic_id: "concept-y2scdjta"
uuid: "bb15d570-f0f8-11ee-9028-02421039f189"
last_modified: "2026-03-03T22:41:35.910Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Routines"
  - "Background Check Routine"
keywords:
  - "background check"
  - "portal"
  - "MinistryPlatform Routines"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Background Check Routine

> This routine updates the Expired field on "All Clear" Background Checks (that is, records that have the All Clear field set to 1).

Here's what it looks for and how it updates the values:

-   If the Background Check Submitted field is empty, the routine sets it to the Background Check Started Date.
-   If the Background Check Returned field is empty, the routine sets it to the Background Check Submitted Date.
-   If the Background Check Expires field is empty, the routine updates it.
    -   The routine uses either the Months Till Expires value from the Background Check Type record or, if that's not available, from the COMMON, MonthsTillBackgroundCheckExpires configuration setting.
    -   That value is added to either the Background Check Returned Date, or, if that's not available, the Background Check Submitted Date.

Related concepts  

-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines)

Related reference  

-   [Routines FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-faq)
