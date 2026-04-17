---
title: "Congregations or Parishes"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/congregations-or-parishes"
section: "help-topics"
slug: "help-topics/platform/church-structure/congregations-or-parishes"
topic_type: "topichead"
topic_id: "concept-3790"
uuid: "c11223f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:00.419Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Church Structure"
  - "Congregations or Parishes"
keywords:
  - "congregation"
  - "campus"
  - "parish"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Congregations or Parishes

Note: If you have a Catholic instance of MinistryPlatform, you'll see the term Parish. Otherwise, you'll see Congregation.

These are made up of Households or Families that worship together in the same place, at the same time, under the same pastor.

-   For a multi-site church, the Congregation may be the same as the physical location (campus or site).
-   For a multi-venue church, the Congregation may be more closely associated with the style of worship or even age demographic.
-   For a multi-ethnic church, the Congregation may be more closely associated with language groups.
-   For a traditional church, you may temporarily need a separate Congregation to manage the Households that are part of a new church plant sponsored by the church.

From the standpoint of the database, the Congregation/Parish is a parent entity for the following:

-   [Households/Families](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families): The primary Congregation where the Household/Family worships.
-   [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups): Depending on the type of Group, the Group may serve that Congregation, consist primarily of people from that Congregation, or be in the same location as that Congregation. For example, Main Campus 10 AM Hospitality Team.
-   [Programs](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/programs-ministry-efforts): The ongoing ministry efforts overseen by the Ministry Departments that engage this Congregation. For example, Main Campus Worship Service.
-   [Events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management): The calendared activities of this Congregation. For example, 10 AM Worship Service Main Campus on June 3rd.

Related concepts  

-   [Accounting Companies](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/accounting-companies)
-   [Ministries (Departments)](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/ministries-departments)
-   [Programs (Ministry Efforts)](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/programs-ministry-efforts)
-   [Plan Your Visit](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/plan-your-visit)

## Congregation or Parish Fields

Congregation records can be found under Church Structure > Congregations or Parishes.

Congregation/Parish Name

A short and friendly name for the congregation or parish.

Description

An optional text description for this congregation or parish.

Start Date

The approximate date when this congregation or parish was formed.

End Date

The date this congregation or parish stopped meeting.

Accounting Company

The legal entity that controls the bank accounts and other accounting-related information pertinent to the money this congregation or parish receives.

Available Online

Set to Yes to display this congregation/parish as a filter in online applications, like the [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder) widget, the [Campus/Parish Selector](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/campusparish-selector) in PocketPlatform, and more.

Location

The physical campus and address where the majority of this congregation/parish's activities take place.

Time Zone

Indicates the time zone which corresponds to this congregation/parish's physical location.

Note: This is the time zone set for events happening at this physical location. If you have congregations/parishes in different time zones, be sure to set them correctly.

Contact

The person who would answer questions about this congregation/parish and possibly receive tasks from the MinistryPlatform [workflow system](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes).

Pastor

The person responsible for this congregation or parish.

Online Sort Order

An optional field to control the sort order of the Campus drop-down lists online.

Front Desk SMS Phone

Used by [Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager) so you can communicate with the front desk of your specific campus.

Plan a Visit Template

The congregation/parish-specific email template the recipient receives once they plan their visit at this location.

Plan a Visit User

The staff person notified at this location when someone plans their visit.

Organization Code

A unique code used to identify this record in your organization, if needed.

Sacrament Place

The name of the location where sacraments are performed for this congregation/parish.

Site Number

The site number assigned to your [Accounting integration](https://help.acst.com/en/ministryplatform/help-topics/integrations/accounting) for this congregation/parish, if different from the site number of your Domain account.

## Congregation Best Practices

When working with congregations, keep in mind:

-   When you name congregations, avoid using abbreviations or initials.
-   Attempt to make congregation names as short as possible.
-   Most organizations benefit from at least one "Friends of ..." congregation. You can assign this to companies, missionaries, and others who may not attend your congregations/parishes. You would rarely, if ever, use this congregation for things like events, opportunities, groups, and so on.
-   Multi-site churches benefit from a "Church-wide Activities" congregation. You can use this for groups and programs that serve all or several congregations. And you can configure widgets so that you can see giving opportunities and events assigned to this congregation under all congregations. Use the COMMON, GlobalCongregationID configuration setting to set the church-wide congregation.
-   When a multi-site church launches a new campus, you can copy the basic group and program structure of an existing congregation. To do this, go to the Congregations page and open that Congregation record. From the Actions menu, select Copy. We recommend you modify the names of the copied groups and programs so you can clearly tell they belong to the new campus.
-   You can set a default congregation for when you (or the system via a tool or widget) create a new Household record, assuming the entry point does not specify or require the congregation. To do so, go to Administration > Configuration Settings, locate the COMMON, defaultCongregationID, and enter the Congregation ID number in the Value field. Remember, the [Congregation/Parish of a Household](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/congregations-or-parishes) does not limit which groups or events a member might participate in.
-   When you [configure events for check-in](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-events), you can dictate whether they display with the congregation filter applied. On each Event record, just select the Congregation or Parish.

If you need to rename a congregation:

Be aware that when you rename a congregation, you must update any custom views that you created that filter using the congregation name.

If a congregation needs to be deleted:

You must first disassociate all programs from the congregation. To delete a congregation in this situation, first perform a quick search on the Programs page (make sure the All Records View is active) to see which programs are associated with the congregation. Reassign any associated programs to another appropriate congregation. If you accidentally create a duplicate congregation, we recommend you first change the name of the duplicate Congregation record that you need to delete, then perform the search.

## Congregation Reporting

There are several reports on the Church Structure > Congregations or Parishes page. For more information on all reports available in MinistryPlatform, see the [Alphabetical List of Reports](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports).

### Congregation Summary

A summary of the number of households, groups, and programs by congregation/parish.

### Donations by Congregation

This report provides a giving analysis by congregation/parish (as set on the Batch record) for a range of dates grouped by date, week, month, or year. Also available on the Contributions > Donations page and the Church Structure > Programs page.

### 3D Ministry Grid

This report summarizes ministry involvement by the type or roles participants are engaged in and their status regarding that role (past, current, future). Also available on the Church Structure > Ministries page.
