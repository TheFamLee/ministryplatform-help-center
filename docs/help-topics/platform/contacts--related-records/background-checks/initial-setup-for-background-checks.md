---
title: "Initial Setup for Background Checks"
description: "A guide for SPoCs on what to set up to use Background Checks."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/initial-setup-for-background-checks"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/background-checks/initial-setup-for-background-checks"
topic_type: "topicref"
topic_id: "concept-1403"
uuid: "e411a4c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:23.868Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Background Checks"
  - "Initial Setup for Background Checks"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "A brief overview on Background Checks in MinistryPlatform."
  - "A guide for SPoCs on what to set up to use Background Checks."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Initial Setup for Background Checks

> A guide for SPoCs on what to set up to use Background Checks.

-   Add Users to the appropriate Security Roles. The following roles come with MinistryPlatform. You may want to copy and edit them as appropriate for your environment:
    
    -   Administrators: Full rights to Background Checks.
    -   Full Rights No Stewardship: Full rights to Background Checks.
    -   Background Checks Full Rights: Full rights to Background Checks.
    -   Background Checks Read Rights: Read-only rights to Background Checks.
    
    Note: To allow Users to use the [Background Check Request Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool), add the tool to the appropriate Security Role on the Tools tab.
    
-   Set your expiration time frame. This ensures your Views calculate properly.
-   Indicate which Group Roles require Background Checks. If you require Background Checks for certain Group Roles, Users added to those roles must submit a Background Check.
-   Optionally, set up a Background Check integration with [Active Screening Faith](https://help.acst.com/en/ministryplatform/help-topics/integrations/active-screening-faith), [Protect My Ministry](https://help.acst.com/en/ministryplatform/help-topics/integrations/protect-my-ministry), or [BIS](https://help.acst.com/en/ministryplatform/help-topics/integrations/bis).

## Add Users to Security Roles

Grant specific Users certain permissions using Security Roles.

-   You must be a SPoC to do this.

1.  In the navigation menu, click Administration > Security Roles.
2.  Click the Security Role you want to add users to.
3.  Click the Users tab.
4.  Click the Actions button and select Add Users.
5.  Select the user(s) you want to add to this Security Role.
6.  Click Add.

The user(s) you selected display on the Security Role's User tab. These users now have the permissions this Security Role grants.

## Set Background Check Expiration

Enter the number of months a Background Check is valid before you require individuals to submit a renewal or re-check.

-   You must be a SPoC to do this.

Make sure your users have updated background checks to protect your members, comply with reporting laws, mitigate liability risks, and ensure they have necessary qualifications to succeed in their roles.

1.  In the navigation menu, click Administration > Configuration Settings.
2.  Open the COMMON, MonthsTillBackgroundCheckExpires configuration setting.
3.  Click Edit Record.
4.  For Value, enter the number of months a background check is valid.
5.  Click Save.

When a background check exceeds the number of valid months, it will expire. Affected users must then renew or submit a new background check.

## Require Background Checks for Group Roles

Establish which group roles must pass background checks.

-   You must be a SPoC to do this.

You may require individuals with certain group roles to submit background checks, such as children's ministry teachers. Other roles may not need a background check, like class members. You can indicate this for each group role.

1.  In the navigation menu, click Church Structure > Group Roles.
2.  Open the Group Role.
3.  On the General tab, click Edit Record.
4.  For Background Check Required, indicate whether the group role requires a background check.
    -   To require a background check for this group role, select Yes.
    -   To not require a background check for this group role, select No.
5.  Click Save.

If you required a background check for a group role, then any users added to that group role must submit a background check.

Related concepts  

-   [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks)
-   [Background Check Renewals](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/background-check-renewals)

Related tasks  

-   [Add Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/add-background-checks)
-   [View Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/view-background-checks)
-   [Track Live Scan Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/track-live-scan-background-checks)

Related reference  

-   [Background Check Integrations](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/background-check-integrations)
-   [Important State-Specific Requirements](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/important-state-specific-requirements)
