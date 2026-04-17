---
title: "Addresses"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/households-or-families/addresses"
topic_type: "topicref"
topic_id: "concept-6327"
uuid: "e349e7f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:22.992Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Households or Families"
  - "Addresses"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "Everything you need to know about Households and Families in MinistryPlatform, including Related Records, Addresses, Congregations and Parishes, and more."
  - "Addresses"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Addresses

-   You'll find every Address entered into the system in Lookup Values > Addresses.
-   You can connect Addresses to a Household, Location, or Group.
-   The best way to change an individual's or Family's Address is using the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool).

## Address Fields

Address Line 1

First line of the Address.

Address Line 2

If applicable, enter the P.O. Box, apartment number, suite number, or other necessary address information.

Country Code

The 2- or 3-letter code that represents the country. For example, "US" or "USA" for addresses in the United States.

Latitude and Longitude

The numeric values for the latitude and longitude of this address. Do not enter any other characters, like "N" or "S". You must enter information in these fields to display in the Map Record Insight, Widgets, and Care Connect.

Bar Code

The Intelligent Mail Barcode used on US mailings. You can use this with a scanner at check-in.

Area Code

The three-digit phone area code associated with this address. Third-praty applications may use this field to create labels.

Validated

Indicates whether this address has been validated. The [Melissa Data Address Validation integration](https://help.acst.com/en/ministryplatform/help-topics/integrations/melissa-data-smartmover-address-validation) updates this field.

Do Not Validate

If you don't want to validate this specific address using the [Melissa Data Address Validation integration](https://help.acst.com/en/ministryplatform/help-topics/integrations/melissa-data-smartmover-address-validation), select Yes. This is not common, but you may need to do this for certain addresses that are incorrectly marked invalid.

Related tasks  

-   [Get a Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key)

## View Address Changes

See any changes someone made to a Household's address in the Audit Log.

1.  In the navigation menu, click Households or Families.
2.  Open the Household record.
3.  Click the jump link ![](../../../../../assets/bc8aee20-c3e6-11ee-be8e-02421039f189.png) next to the Address field.
4.  Click Audit Log to expand the Audit Log and view all changes.

## Delete Addresses

Permanently remove addresses from your system.

Typically, you do not delete a household's address; you would use a tool to update it. If you receive notice that a person or company is no longer at an address (without a forwarding address provided), you can edit the Household record, clear the Address field, and click Save.

However, to clean up one or more unused Address records, you can delete them.

1.  In the navigation menu, click Lookup Values > Addresses.
2.  Clear any current/unsaved selection.
3.  In the View drop-down list, select Address Not In Use. (This view does not include addresses associated with sacraments or dioceses/associations.)
4.  Select the records you want to delete.
5.  In the selection drop-down list, select Current/Unsaved Selection to see only the records you want to delete.
6.  From the Actions menu, select Delete.
7.  Review any dependencies, and click Delete to confirm the deletion.

Related concepts  

-   [Households or Families](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families)
-   [Related Records](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/related-records)
-   [Congregations or Parishes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/congregations-or-parishes)

Related tasks  

-   [Combine Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/combine-households)
-   [Split Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/split-households)

Related reference  

-   [Data Quality Views for Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/data-quality-views-for-households)
