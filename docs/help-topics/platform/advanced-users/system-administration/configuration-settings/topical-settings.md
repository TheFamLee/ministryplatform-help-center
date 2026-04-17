---
title: "Topical Settings"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/topical-settings"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/configuration-settings/topical-settings"
topic_type: "topicref"
topic_id: "reference-6351"
uuid: "0174d640-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:52.102Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Configuration Settings"
  - "Topical Settings"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Configuration Settings"
  - "Topical Settings"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Topical Settings

## Application Specific Settings

-   [Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings)
-   [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings)
-   [Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/configuring-classroom-manager)
-   [Reports](https://help.acst.com/en/ministryplatform/help-topics/reports/reports-configuration-settings)
-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-configuration-settings)
-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/get-started-with-volunteer-connect#reference-7042)

## Other Configuration Settings

-   [Common](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)

## Topically-Related Configuration Settings

These configuration settings are related by topic.

Call Numbers

Call numbers are used on printed nametags printed from the Check-in application. For more information, see [Label Design](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design).

-   CIM, CallNumberChar: The number of characters to include in the Check-In Call Number.
-   CIM, CallNumberType: 1- ContactID, 2- HouseholdID, 3- Family Call # (from Households table), 4- deprecated.
-   COMMON, CallNumberType: Method for generating Call Numbers. Used by Classroom Manager. 1- ContactID, 2- HouseholdID, 3- Family Call # (from Households table), 4- deprecated.

Household Care Notes

Household Care Notes created in Check-In depend on the following configuration settings.

-   CIM, FamilyNoteCareContact: (CHANGE! 2 = Default Contact) Contact ID that is assigned to all Household Care Log items created by Check-In.
-   CIM, FamilyNoteCareOutcomeID: (1 = Pending Assignment) The outcome type ID for the Household Care Log Entry (2 = Assigned, 3 = Closed-Success, 4 = Closed-Failed).
-   CIM, FamilyNoteCareTypeID: The Household Care Type ID to use for Check-In 2 when you create new Household Care records.
