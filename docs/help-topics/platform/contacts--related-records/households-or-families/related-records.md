---
title: "Related Records"
description: "An overview of the other records in MinistryPlatform that relate to the Household record."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/related-records"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/households-or-families/related-records"
topic_type: "topicref"
topic_id: "reference-8687"
uuid: "e33e2820-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:22.955Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Households or Families"
  - "Related Records"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "Everything you need to know about Households and Families in MinistryPlatform, including Related Records, Addresses, Congregations and Parishes, and more."
  - "An overview of the other records in MinistryPlatform that relate to the Household record."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Related Records

> An overview of the other records in MinistryPlatform that relate to the Household record.

There are several records related to the Household record. With the appropriate Security Roles, you can see these on the tabs in the Household record.

-   Contacts: To record a home phone, address, and primary Congregation, a Contact record must belong to a Household record. Some applications, like [Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite) and the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool), do not display Contacts unless they are associated with a Household record. You can view a collection of Contacts that belong to a Household in an open Contact record on the Primary Family tab and in an open Household record on the Household Members tab.
-   Addresses: A single [Address record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses) is attached to a Household record. You'll find all Address records in the Lookup Values folder. Generally, an address is associated with only one Household, but this is not a requirement. To see Households that use a specific address, go to Lookup Values > Addresses, open the Address record, and click the Households tab.
-   Household Care Log: When you enter a [Household Care Log entry](https://help.acst.com/en/ministryplatform/help-topics/platform/care/care-cases--household-care-log) for a family, the record displays in the Care Log tab of the Household. To view all Household Care Log entries, go to Care Cases > Household Care Log or Family Care Log.
-   Other Households: Occasionally, you need to relate a Contact to more than one Household. For example, you need to relate non-custodial parents in a different Household to the child's Household for [Check-In Kiosk search](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in), [Classroom Manager permitted guardians](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager/participant-details), and/or communication purposes. You can relate one Household to another on the Other Households tab of a Contact record. View Household Types under System Lookups > Household Types or Family Types.

## Associate a Contact with Other Households

Indicate a connection between a Contact and multiple Household records.

A contact must belong to one household (their "primary family"), but you may want to associate them with other households. For example, this helps accommodate check-in by separated parents or other family members like grandparents.

Note: To move family members to a separate household, use the [Split Household Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/split-household-tool).

1.  In the navigation menu, click Contacts.
2.  Open the Contact record you want to associate with multiple households.
    
    The child of divorced parents.
    
3.  From the Other Households tab, click New Other Household.
    
    Tip: You may have to click the ![three vertical dots](../../../../../assets/4e31c3e4-d391-48da-9685-4df32b374f2a.png)at the end of the list of tabs to find the Other Households tab.
    
4.  Enter the corresponding information. Required fields are marked with an asterisk (\*).
    
    Note: For the Household to display for this Contact in [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite), the Household Type must match the Household Type you have set for CIM, ShowsInCheckinHHTypeID. For more information on this setting, see [Check-In Suite Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings).
    
5.  Click Save.

## Mass Update Household Records

Update multiple Household records at once in MinistryPlatform.

-   You must have the appropriate Security Role to do this.

You might mass update Household records that have moved, leaving one congregation for another.

1.  In the navigation menu, click Households or Families.
2.  Select the households you want to update.
3.  From the Actions menu, select Assign.
4.  Select the check boxes for the fields you want to update and enter the appropriate information, such as the Congregation/Parish field.
5.  Click Assign.
    
    A confirmation dialog box displays all the information you're about to update.
    
6.  Click OK.

The selected Household records you selected are updated with the information you provided.

Related concepts  

-   [Households or Families](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families)
-   [Addresses](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses)
-   [Congregations or Parishes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/congregations-or-parishes)

Related tasks  

-   [Combine Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/combine-households)
-   [Split Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/split-households)

Related reference  

-   [Data Quality Views for Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/data-quality-views-for-households)
