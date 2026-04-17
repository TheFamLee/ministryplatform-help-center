---
title: "Global Filters"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/global-filters"
topic_type: "topicref"
topic_id: "concept-1054"
uuid: "ba2c1690-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:00.383Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Global Filters"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Global Filters"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Global Filters

The global filter restricts the information you see in MinistryPlatform to one [congregation or parish](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/congregations-or-parishes) at a time.

You can [grant users access](#task-3539) to a single congregation/parish or multiple ones. If there are no global filters configured for a particular user, they will be able to access information for all congregations/parishes.

Global filters only apply to the [pages](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/the-page-record) or the [sub-pages (tabs)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs) that you configure. Sub-pages do not inherit global filters from the parent page.

Users with access to multiple congregations/parishes can change the current filter at any time using the drop-down list at the top of the Platform.

![Example showing the global filter drop-down list at the top of the screen, with options for All Permitted Congregations, Not Assigned, North Campus, South Campus, and so on](../../../../../assets/ba325820-c3e6-11ee-be8e-02421039f189.png)

In the Batch Manager Tool, global filters only apply to the selection of congregations/parishes, programs, and events when you create and edit batches and donations. Global filters do not affect donors on a User record, although you can search for them.

## Enable and Disable Global Filters

To completely disable global filters, clear the Global Filter Page field on the [Domain](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts) record. To re-enable global filters, set this field back to Congregations. Use Refresh Cache in the About dialog box to make changes to take place immediately.

CAUTION: We do not recommend or support setting the Global Filter Page field to a value other than Congregations.

## Configure Global Filters

You can add a global filter to any page or sub-page, as long as you can track its records back to a congregation/parish using the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention). To configure global filters, enter information in the Global Filter ID Field on the Page or Sub Page record.

Note: You must use a fully qualified (table.column) name to set this value. [Advanced Search](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) can help you generate the correct expression.

Examples

-   [Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families) are closely related to Congregations, so you can express global filters as `Households.[Congregation_ID]`.
-   In contrast, [Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-record-fields) don't directly refer to congregations. However, using Table Lookup Convention, you can express the global filter as `Household_ID_Table.[Congregation_ID]`.

## How Global Filters Apply

To apply global filters to any page or sub-page, you must explicitly define the Global Filter ID Field. If you add an expression to one page, it does not affect another page. For example, if you filter the Pledge Campaigns page, it does not affect the Mission Trips page.

Global filters help with data organization. However, there are exceptions to keep navigation easy and consistent across the Platform. Global filters never affect the following:

-   Saved [selections](https://help.acst.com/en/ministryplatform/help-topics/get-started/selections), including selections transferred from other pages, sub-pages, or users. Global filters limit records available to be selected.
-   Searching inside tools.
-   Data grids inside sub-pages, unless explicitly defined.

Here are some examples to help you decide whether your sub-page should be filtered:

-   Filtered page and filtered sub-page – Donations are typically filtered based on batch congregation. If you have a sub-page of donations, you'll want to add the global filter ID.
-   Filtered page but unfiltered sub-page – A diocese may want to filter the All Sacraments page so that parish staff only see sacraments for their parish. But when they look at the Sacraments tab on a Participant record, the diocese may want all sacraments to show, no matter which parish the sacrament was performed at.
-   Unfiltered page but filtered sub-page – A church may want the Activity Log to show entries for all campuses. But, for certain sub-pages, they may want to filter by campus so that campus staff only see activity that occurred related to their campus.

## Use Cases

Global filters can greatly benefit churches with multiple locations. They allow staff members to focus on only their relevant congregation(s)/parish(es), rather than all of them. The limited results in the data grid help staff to focus on caring for their members.

Alternately, a staff member can access all congregations/parishes, but switch their current filter throughout the day to accomplish different tasks. For example, Susan may apply one global filter to email all small group participants from the South Campus, then switch filters to quickly email all donors from the Downtown Campus.

## Troubleshooting

If an "ambiguous column" error appears after you apply a global filter, the field name was not fully qualified. Specify `table.column` in all cases.

## Assign Global Filters to Users

Tip:

-   To grant a user permission to all congregations/parishes, don't apply filters.
-   If you grant access to the \*Not Assigned congregation/parish, the user can see records with an empty Congregation field. This is applicable only when Congregation is not a required field (for example, in Households).
-   All congregations/parishes show in the drop-down list, regardless of their end date.

1.  In the navigation menu, click Administration > Users.
2.  Open the record of the user you want to add a global filter for.
3.  On the Global Filters tab, click New User Global Filter.
4.  Select the Congregation or Parish from the drop-down list.
5.  Click Save.
6.  To add multiple congregations/parishes for this user, repeat these steps.
