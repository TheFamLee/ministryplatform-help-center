---
title: "BMT Configuration"
description: "Learn more about security roles, global filters, and scanning service and how they impact the BMT."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/bmt-configuration"
topic_type: "topicref"
topic_id: "concept-4773"
uuid: "1ff4c260-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:41.554Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "BMT Configuration"
keywords:
  - "Batch Manager Tool"
  - "Security Roles"
  - "Global Filters"
  - "Batch Manager Administrators"
  - "Batch Manager Operators"
  - "Getting_Started"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# BMT Configuration

> Learn more about security roles, global filters, and scanning service and how they impact the BMT.

You can use the Batch Manager Tool from any machine with internet access. However, to use a scanner with the Batch Manager Tool, you must have a Windows 11 machine with Microsoft .NET 4.5.2 or newer installed to use the Batch Manager Scanning Service.

## Security Roles

Warning: Do not edit these security roles. Doing so could cause the Batch Manager Tool to not work properly.

To log in to Batch Manager Tool, you need one of the following [security roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/user-permissions) for your User account in MinistryPlatform:

-   Batch Manager Administrators: This role allows you to see, edit, and finalize all un-finalized donation batches.
-   Batch Manager Operators: This role allows you to only see, edit, and finalize un-finalized donation batches that they created or are assigned to.
-   Batch Manager Pledges: This is an add-on role that allows Batch Manager Administrators and Batch Manager Operators to use the Pledges & Donations tab.
    -   If you assign this role to a Batch Manager Administrator, it enables them to use the Pledges & Donations tab to see, edit, and finalize all un-finalized pledge batches.
    -   If you assign this role to a Batch Manager Operator, it enables them to use the Pledges & Donations tab to see, edit, and finalize un-finalized pledge batches that they created or are assigned to.
-   Batch Manager Diocese: This an add-on role that allows those assigned to it to search the BMT by donor code, rather than by envelope number.

## Global Filters

For users that only work with specific congregations, you can limit their access to these congregations through [global filters](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters). Any global filters applied affect both the Platform and the Batch Manager Tool. Global filter access is cumulative, meaning if you grant a user access to three congregations, they see data related to any and all of those congregations. Global filters impact the following areas in the Batch Manager Tool:

-   Congregations or programs are available when you [create](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch), [edit](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/edit-batch-properties), or [import](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches) a batch.
-   Batches are visible when you [open](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/open-an-existing-batch) a batch.
-   Programs or events are available when you [assign donation distributions](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/assigning-distributions).

## Scanning Service

The first time you log in to the Batch Manager Tool on a machine, you'll see the Scanner Not Ready dialog box.

![Image showing the Scanner Not Ready dialog box.](../../../assets/0815d201-ef4c-4cef-908b-00cabb8b6374.png)

If you plan to manually enter your donations, you don't need to install the scanner. Click No Scanner. And don't worry - if you don't set up the scan service right away, you can find this dialog box again when you open a batch and click the Scan button to scan checks. To use a check scanner to speed up processing and capture images, follow the instructions to do so.

Note: If you already installed the scanning service and receive the dialog box, the scanning service has been removed, disabled, or was not installed by a local admin. You'll need to walk through the initial configuration steps again.

Related concepts  

-   [Batch Manager Tool (BMT)](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt)

Related tasks  

-   [Install Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service)
-   [Configure the Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/configure-the-scanning-service)
-   [Install Your Check Scanner](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner)
-   [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks)
-   [Create a New Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch)
-   [Edit Batch Properties](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/edit-batch-properties)

Related reference  

-   [BMT Settings](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings)
-   [Values & Defaults](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults)
-   [BMT Tips & Tricks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-tips--tricks)

## Pages in this section

- [Install Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service) — Set up the Batch Manager Scanning Service to use the Batch Manager Tool.
- [Configure the Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/configure-the-scanning-service)
- [BMT Settings](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings) — Edit the following configuration settings in the Platform to control various aspects of Batch Manager Tool's behavior.
- [Values & Defaults](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults)
