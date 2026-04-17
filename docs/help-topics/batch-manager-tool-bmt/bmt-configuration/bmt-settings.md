---
title: "BMT Settings"
description: "Edit the following configuration settings in the Platform to control various aspects of Batch Manager Tool's behavior."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings"
topic_type: "topicref"
topic_id: "reference-505"
uuid: "ca499b60-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.784Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "BMT Configuration"
  - "BMT Settings"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Learn more about security roles, global filters, and scanning service and how they impact the BMT."
  - "Edit the following configuration settings in the Platform to control various aspects of Batch Manager Tool's behavior."
  - "Getting_Started"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# BMT Settings

> Edit the following configuration settings in the Platform to control various aspects of Batch Manager Tool's behavior.

BMT, BatchEntryTypeID

The ID of the batch entry type used when creating new batches from the Batch Manager Tool. See: [Creating Batches](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch), [Batches](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch).

BMT, CompanyHouseholdPositionID

The ID of the household position used when creating a new donor that is a company.

BMT, DefaultPaymentTypeID

The ID of the payment type used when [importing batches into the Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch).

BMT, DonorHistoryVisibility

Zero (0) means hide for all users, one (1) means show to admin users only, and two (2) means show to all users.

BMT, IncludeDeceasedDonors

Set to true to include donors with a contact status of deceased in donor search results.

BMT, PhoneValidationMask

You can change the phone validation mask format. There's a separate setting for the common phone mask: COMMON, PhoneMask. You can have one phone mask or no mask.

BMT, HideBankAndBranch

Set to false if the church or organization needs to assign the bank name to donations.

BMT, HouseholdSourceID

Use this if a new household is created through the application that uses this value. Seventeen (17) means this is the Donation Processing Tool.

BMT, PrependAccountNumber

Set to true to include the account number before the program in the Programs drop-down list. Set to false to omit the account number.

BMT, RemitPlusDecryptionIV

This value should only be edited by ACST staff when installing and configuring RemitPlus.

BMT, RemitPlusDecryptionKey

This value should only be edited by a ACST staff when installing and configuring RemitPlus.

## Also Used By Batch Manager

-   [COMMON, DefaultStatementMethod](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)
-   [COMMON, DefaultStatementType](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)
-   [COMMON, DefaultStatementFrequency](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)
-   [COMMON, defaultParticipantType](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)
-   [COMMON, GlobalCongregationID](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)

Related concepts  

-   [BMT Configuration](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration)
-   [Batch Manager Tool (BMT)](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt)

Related reference  

-   [Values & Defaults](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults)
