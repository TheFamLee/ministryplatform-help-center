---
title: "X937 File Setup"
description: "Learn more about the initial setup process for X937 files, including bank and Batch Manager Tool configurations, to export batches to X937 format."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/x937-file-setup"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/exporting-a-batch/x937-file-setup"
topic_type: "topicref"
topic_id: "concept-7400"
uuid: "b9ed5fe0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:40:55.688Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Exporting a Batch"
  - "X937 File Setup"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Export files with batch information to use outside of MinistryPlatform."
  - "Learn more about the initial setup process for X937 files, including bank and Batch Manager Tool configurations, to export batches to X937 format."
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# X937 File Setup

> Learn more about the initial setup process for X937 files, including bank and Batch Manager Tool configurations, to export batches to X937 format.

Before you [export a batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/export-a-batch) from the Batch Manager Tool (BMT) to a X937 file, a SPoC must perform the following one-time setup. File setup incurs a one-time fee. For pricing, call 1-800-736-7425. Contact [Support](https://account.acst.com) to request an integrations project.

## Bank Setup

To use the bank (X937) file, work with your bank to set up the needed features to your account so you can accept and process an Image Cash Letter (ICL) file in X937 format.

We need two sets of information to set up your file:

-   Ask your bank for a copy of their ICL file specifications document for standard X937 files. This is typically a multiple-page PDF.
-   Ask your bank (or find it in your account information) for the following values specific to your account:
    -   Origin Name
    -   Origin Contact Name
    -   Origin Phone Number
    -   Origin Routing Number
    -   Country Code
    -   Institution Routing Number
    -   Destination Routing Number
    -   Destination Account Number
    -   Destination Name
    -   File Name format and example

Once you have this information, email both to [Support](https://account.acst.com) so they can configure your BMT export.

If your bank requires, requests, or allows:

-   An electronic deposit slip: Provide a sample and any HTML formatting requirements.
-   Virtual endorsement: Provide the required content of the endorsement. For example: For Deposit Only to Acct#1234567 Your Church, Inc.

Note: It doesn't matter if we have other churches with a bank file from your bank already set up. We need this information from you because it is specific and potentially unique to your account.

## Batch Manager Tool Setup

Once received, Support updates your BMT with the bank's file specifications.

If you have multiple accounts that need to accept and process an ICL, you must set up a distinct file for each. You can select the file settings to use in the Export dialog box in the Bank Settings drop-down list in the BMT.

Note: The BMT does not honor [user congregations](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/user-congregations). Instead, ensure that all BMT users have the appropriate global filter permissions.

Related concepts  

-   [Export a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/export-a-batch)

Related tasks  

-   [Send a Test File](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/send-a-test-file)
