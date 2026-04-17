---
title: "Assigning Dollars"
description: "Learn how the Batch Manager Tool processes check amounts and donation totals using CAR/LAR technology, and the logic it follows for any discrepancies."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/assigning-dollars"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/assigning-dollars"
topic_type: "topicref"
topic_id: "concept-2095"
uuid: "d5280c10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:18.077Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Assigning Dollars"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Learn how the Batch Manager Tool processes check amounts and donation totals using CAR/LAR technology, and the logic it follows for any discrepancies."
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Assigning Dollars

> Learn how the Batch Manager Tool processes check amounts and donation totals using CAR/LAR technology, and the logic it follows for any discrepancies.

The Batch Manager Tool (BMT) has state-of-the-art Check Amount Recognition/Legal Amount Recognition (CAR/LAR) technology. If you scan checks, the BMT automatically reads the amount from the check image and enters your donation total. If you import donations from a file, the BMT also enters the donation total.

The BMT compares the CAR/LAR, and if there is a discrepancy between the two, it uses the following logic to select which one to auto-populate as the amount for the donation:

![Image displaying four different CAR/LAR scenarios and their results.](../../../assets/d52ec2d0-c3e6-11ee-be8e-02421039f189.png)

Note: Keep in mind "is readable" means it has a high accuracy probability.

If the BMT can't read the total or you manually entered the donation, add the appropriate donation total. Then you can distribute the donation total [to the appropriate programs](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/assigning-dollars).

![Image displaying the total donations column.](../../../assets/dd08e9ff-10a6-44c8-b157-c7fb50a3ba68.png)

Related tasks  

-   [Assigning Distributions](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/assigning-distributions)
-   [Importing a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch)
