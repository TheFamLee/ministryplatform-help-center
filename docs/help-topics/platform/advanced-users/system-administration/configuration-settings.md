---
title: "Configuration Settings"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/configuration-settings"
topic_type: "topicref"
topic_id: "concept-4306"
uuid: "ca410fe0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.425Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Configuration Settings"
keywords:
  - "configuration setting"
  - "config"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuration Settings

Each application associated with MinistryPlatform depends on several configuration settings. These settings tell the application several things. For example:

-   An error message text when someone tries to create a new account via a widget.
-   The Household Source to use when a user creates a new donor from the Batch Manager Tool.
-   The number of minutes Check-In should wait before it reverts to the search screen.

See the [Common Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings) for various Platform configurations.

## Application Specific Settings

-   [Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings)
-   [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings)
-   [Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/configuring-classroom-manager)
-   [Reports](https://help.acst.com/en/ministryplatform/help-topics/reports/reports-configuration-settings)
-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-configuration-settings)
-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/get-started-with-volunteer-connect#reference-7042)

## Editing

-   Most configuration settings are under Administration > Configuration Settings.
-   SPoCs can edit configuration settings, *but you should exercise caution*. If you improperly edit configuration settings, you may have application errors. These errors may not reveal themselves until the next time you reset the application and load new configuration settings. Contact [Support](https://account.acst.com) for help editing configuration settings.
-   When you edit a configuration setting, *you should only change the Value field*. Do not edit the Application Code or Key Name. Never delete configuration settings. Only add new configuration settings in rare cases as part of additional development extending the Platform.
-   After updating a configuration setting, you should reload the application related to the setting you changed.

## Warning

-   Never delete a configuration setting unless Support instructs you to do so.
-   Changing a configuration setting value may require research. The new value may need to be a specific type of data or may need to fall within a certain range. For example, you may not change a 1 to a 1.5.
-   Some configuration settings need to be valid primary keys in a specific table in MinistryPlatform. You should only change these to other valid primary key values.
-   Some configuration settings are in Web.Config files associated with a specific application. We can change these upon request at no charge to customers with a current support agreement.

Note: Most applications reset and reload new settings after 24 hours, so don't be surprised if your configuration setting changes don't take effect immediately.

## Pages in this section

- [Find your Cloud URL for Cloud Tools & Batch Manager](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/find-your-cloud-url-for-cloud-tools--batch-manager)
- [Find Your Cloud URL for Connect Suite & Template Editor](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/find-your-cloud-url-for-connect-suite--template-editor)
- [Local Tools](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/local-tools)
- [Google Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key)
- [Topical Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/topical-settings)
- [Common Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/common-settings)
