---
title: "Sub Pages (Tabs)"
description: "This section covers everything you need to know about sub-pages (the tabs on records) in MinistryPlatform, including the available fields, filter keys, permissions, and many-to-many relationships."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sub-pages-tabs"
topic_type: "topicref"
topic_id: "concept-4450"
uuid: "bbc5f070-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:15.637Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Sub Pages (Tabs)"
keywords:
  - "tab"
  - "subpage"
  - "sub-page"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Sub Pages (Tabs)

> This section covers everything you need to know about sub-pages (the tabs on records) in MinistryPlatform, including the available fields, filter keys, permissions, and many-to-many relationships.

Pages can have tabs (sub-pages) that display at the top of an open record. These show related information that's tracked in other areas of the Platform but is also helpful to see whenever you open the record. There are many predefined tabs that come standard in your system, and you can also create your own!

Tabs honor their target page's filter, so they only show records that are within the filter criteria of the target page. If you don't want a tab to be filtered, just make sure it references an unfiltered target page.

If needed, you can filter the information that displays on tabs using Sub-Page Views.

![The New Moms Group page opened to the General tab. There is a red rectangle outlining the tabs at the top of the Group page.](../../../../../assets/d479030b-3701-4c22-8f7d-6eb5b8049a4c.png)

Related concepts  

-   [Pages](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages)

## Sub Page Fields

The following fields are available on Sub Page records under System Setup > Sub Pages.

Display Name

A label to identify the types of records accessible from this tab.

View Order

Tabs under the same page display left to right based on this order.

Parent Page

The page under which this tab displays.

Parent Filter Key

Together with the filter key, this field determines which column filters tab records. This value must be equal to the filter key.

Target Page

Identifies the page which stores the records you can see in this tab.

Target Filter Key

Together with the parent filter key, this field determines the column filters the tab records. This value must be equal to the parent filter key.

Select From Field Name

Populate this optional field to display an Add button on the tab so that people can add many records at one time. Use a fully qualified [Table_Name].[Field_Name] value where [Table_Name] is the target page table name. THe [Field_Name] must be a foreign key on the target page. [Field_Name] determines the page from which you select records.

Note: The Add button from this field only works within a [many-to-many relationship structure](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs#concept-4378).

Default Field List

Determines the columns that display in the All Records grid view for this tab and related pages.

Default View

A Sub-Page View record explicitly associated with this tab that displays instead of the All Records View when people use this tab.

Messaging Default

If set to Yes, this tab and its Default View pre-fill when you launch the [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool).

Display Copy

If set to Yes, the values in this tab are able to be copied when someone copies the parent record.

System Name

A field used internally by the Platform. Not for use by third parties.

Image Reference Field

Identifies another record using [table lookup convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention) to display a related default image. The value you enter here must end with a foreign key.

Facts View

The columns of the subpage view that you enter here will display as [record facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts) on this tab.

Global Filter ID Field

Sub-pages do not inherit the global filter of its parent page. If you want it to be filtered, you must add a Global Filter ID Field. Enter the fully qualified name of the field that the [global filter](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters) should assess. The format is `table.column`.

Here are some examples to help you decide whether your sub-page should be filtered:

-   Filtered page and filtered sub-page – Donations are typically filtered based on batch congregation. If you have a sub-page of donations, you'll want to add the global filter ID.
-   Filtered page but unfiltered sub-page – A diocese may want to filter the All Sacraments page so that parish staff only see sacraments for their parish. But when they look at the Sacraments tab on a Participant record, the diocese may want all sacraments to show, no matter which parish the sacrament was performed at.
-   Unfiltered page but filtered sub-page – A church may want the Activity Log to show entries for all campuses. But, for certain sub-pages, they may want to filter by campus so that campus staff only see activity that occurred related to their campus.

## Filter Keys

You can configure a page as a tab for any other page when the page and tab share a common field. This common field is identified by a pair of keys:

-   Target Filter Key: Sourced from target page.
-   Parent Filter Key: Sourced from parent page.

The two values must reference the same column in the same table. Express the values using the proper column name. When populated correctly, you can use the pair of keys to skip a level in the hierarchy. You can't use the Table Lookup Convention for the parent key or filter key fields.

### Example A

In this example, Group Participants (the target page) and Participants (the parent page) are directly related by Participant_ID.

![The Participants: Groups page. The parent page is Participants, the target page is Group Participants, and both the parent filter key and target filter key are Participant_ID](../../../../../assets/18acef7b-e812-49e3-8cd4-04bd4e3bb873.png)

### Example B

In this example, the target page Group Participants and the parent page Contacts are indirectly related through the Participant_ID. Both tables are directly related to Participants, making them indirectly related to each other.

Also, the foreign key to Participants on Contacts is the Participant_ID but displays as Participant_Record. You must always express filter Key values using the proper column name.

![The Contacts: Group Participants page. The parent page is Contacts, the parent filter key is Participant_Record, the target page is Group Participants, and the target filter key is Participant_ID](../../../../../assets/73275010-abd8-483d-a49c-b862d681b038.png)

## Tab Permissions

Once you create a tab, remember to grant users permission through a [security role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles). As a best practice, we recommend you always add new pages and tabs to the default Administrator Security Role first before you grant permission through additional security roles.

## Many-to-Many Relationships

In a many-to-many relationship, the page and tab relate through a common table with a foreign key that refers to both the page and tab tables.

### Example

Group Participants: Each Group may have many Participants, and Participants may be in many Groups.

![Group page showing the Participants tab](../../../../../assets/33647c28-d40e-4913-a385-579f8421eb66.png)

### Configuration

The target filter key is a foreign key on the primary table that stores cross-referenced records on the select from page.

![Tab for Group Roles: Participants showing the Target Filter Key as Group_Role_ID](../../../../../assets/944d7a34-2653-42ed-8931-2a930f1a5678.png)

### Actions & Permissions

You must grant at least Read permissions to the tab before anyone can see it.

To display the Add button for this relationship type, grant "full" permissions. For this to work, the foreign keys in the database must actually form a many-to-many relationship.
