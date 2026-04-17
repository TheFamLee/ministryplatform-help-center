---
title: "Review Your Fund Activities"
description: "For each fund group, confirm there is only one Charge activity and at least one Payment activity."
source_url: "https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/review-your-fund-activities"
section: "guides"
slug: "guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/review-your-fund-activities"
topic_type: "topicref"
topic_id: "data_migration_review_fund_activities"
uuid: "2504f11d-4329-4fbf-9517-849ecd4f04b0"
last_modified: "2026-03-03T22:40:52.707Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Data Migration from PDS to MP"
  - "Clean Up Your PDS Data"
  - "Review Your Fund Activities"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "View a start-to-finish guide for Twilio, complex donations, data migration, or new user login."
  - "This guide can assist current PDS parishes that are starting the process of migrating to MinistryPlatform."
  - "Clean Up Your PDS Data"
  - "For each fund group, confirm there is only one Charge activity and at least one Payment activity."
  - "Training Getting_Started"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Review Your Fund Activities

> For each fund group, confirm there is only one Charge activity and at least one Payment activity.

-   [Back up your data](/pds/facility-scheduler/facility-scheduler-user-guide/back-up-restore-and-move-data/back-up-your-data-manually).
-   Watch the first two and a half minutes of the following video for an understanding of this step.
    
    [Watch on Vimeo](https://vimeo.com/833415013)
    
    It may take a minute for the video to display. To enlarge the video, click the Fullscreen icon in the video player (beside the play button).
    

Why is this required? In PDS, you can have one fund group with multiple fund activities of the Charge function. When your data is migrated to MinistryPlatform, each Charge must be in its own group, along with one Payment activity.

What does this step entail? You'll review your funds, looking for any that have more than one Charge per group. If you don't find any, you can move to the next task. If you find some, you'll need to add new groups, move each Charge to its new group, then move or add a Payment activity to the new group.

How long will this take? This process can take some time, so be sure to plan accordingly. If you need assistance, call PDS Support at 1-877-737-4457.

1.  On the Administration tab, click Fund Setup.
2.  Locate the fund you want to review.
3.  In the grid, review each group for activities that have a function of Charge.
4.  For groups that have more than one Charge activity:
    1.  Click the add icon ![green plus sign](../../../../assets/bb8c3a40-21fb-11ec-a495-02426f8c9dac.png) above the grid.
    2.  Enter a name for the new group. This can be the same as the activity name for clarity.
    3.  Repeat this for each Charge activity so that each one has its own group.
    4.  If needed, rename or remove the original group.
    5.  Click the reorder icon ![blue arrow pointing up next to blue arrow pointing down](../../../../assets/ba6a7690-21fb-11ec-a495-02426f8c9dac.png).
    6.  Move each Charge activity under its respective group.
    7.  Move each Payment activity under its respective group.
    8.  Click Save/OK.
5.  Confirm that each fund group has only one Charge activity and one Payment activity.
6.  Repeat these steps for each fund that will be migrated to MinistryPlatform.
7.  Make a note of the date you completed this process.

All funds have only one Charge activity and one Payment activity per fund group.

After you've reviewed your fund activities, you can [assign member phones and emails](https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/assign-member-phones--emails).

Related concepts  

-   [Clean Up Your PDS Data](https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data)
