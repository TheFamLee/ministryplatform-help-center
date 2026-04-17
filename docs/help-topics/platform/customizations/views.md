---
title: "Views"
description: "A general overview of views in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views"
section: "help-topics"
slug: "help-topics/platform/customizations/views"
topic_type: "topichead"
topic_id: "concept-8563"
uuid: "ba369de0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:13.620Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Views"
keywords:
  - "page view"
  - "system view"
  - "in view"
  - "not in view"
  - "personal view"
  - "shared view"
  - " view permission"
  - " sub-page view"
  - " subpage view"
  - " advanced view"
  - "webinar2"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Views

> A general overview of views in MinistryPlatform.

A page view is a filtered list of records on a page. For example, this view on the Groups page displays all current small groups.

![Groups page showing the Current Small Groups view selected above the grid](../../../../assets/ba3e6610-c3e6-11ee-be8e-02421039f189.png)

Page views are a saved query that runs against all records when you select it from the view list or use the Refresh button. This means views are dynamic, as opposed to selections, which are a static list of records.

Page views help you search, sort, and select the records you need. You can even export page views. Additional features include:

-   You can define what columns (fields) to include in a page view, as well as the order of those columns.
-   Page views can display a field (column) from a directly, or indirectly, related record up to six tables removed. For example, you can add the postal code of a donor from a page view on the Donation Distributions page.
-   Page views can contain summary values. For example, the total of all donations this year can be viewed on the Donors page. While this is not the primary purpose of page views, it is an option.
-   You can write complex criteria with SQL and add it through the Setup Layout tab or in System Setup > Page Views.

## Uses

You can use page views to do any of the following:

-   Hide records that are not relevant to the task at hand. For example, a view that displays all active widows and their assigned deacon would be useful to a deacon's ministry.
-   Display records that need immediate action. For example, display all widows added to our system this month who haven't been followed-up with by our widow's ministry.
-   Provide columns you need to search. For example, how many active widows do we have over 59 years of age? If you list the age column, you can search for that criteria within that view.
-   Provide a quick count of records that meet a specific set of criteria. For example, how many active widows do we have in our church?
-   Find data that you need to fix or update. For example, how many active widows do we have without a deacon assigned?

## Limitations

There are some things you can't do with page views, including:

-   It is possible to create a view that takes too long to load. In these cases, use a [report](https://help.acst.com/en/ministryplatform/help-topics/reports) instead.
-   Page views can't list child record data. You can only have one row per record in a page view, so you can't list information for a child record because each record can have more than one child record. If you need to do this, create your page view on the child record's page. For example, if you want a view to display everyone who checked in last Sunday, make that view on the Event Participants page, not on the Events page:

## In/Not In View

Before the views drop-down list, you'll see an In/Not In drop-down button. Toggle this setting to reverse the result set. When reversed, each filter clause is reversed to create the Not In view. For example, if a view displays everyone with an email address who is over 18, the reverse will show everyone who does not have an email address and is under 18.

## Personal Views

A personal view has a user specified. The user can see it and share it with a user group.

You can create [personal views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) using the [Advanced Search Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search), or a SPoC can go to System Setup > Page Views. The person who owns the view is listed in the User field on the Page View record.

## Shared Views

User Groups

A shared view has a user group specified. Everyone in the user group can see them, as can a user if it's also a personal view. You can only assign user groups to page views, not sub-page views.

Direct Links to Views

The easiest way to get a link to the view is to select the view you want to share and copy its URL. Paste that URL into an email or message and share away! To access the view, you must be part of its user group or the view must be a system view.

System Views

A [system view](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/system-views) does not have user or user group specified - everyone can see them. SPoCs can manage all views under System Setup > Page Views.

## Watch & Learn

-   [Views 01: Set It and Forget It](https://academy.ministrysmart.com/learn/course/ministryplatform-views-01-set-it-and-forget-it/ministryplatform/views-01-set-it-and-forget-it) (conference recording)
-   [Views 02: Under the Hood](https://academy.ministrysmart.com/learn/course/ministryplatform-views-02-under-the-hood/ministryplatform/views-02-under-the-hood) (conference recording)
-   [Views, Charts, Dashboards, and Notifications](https://academy.ministrysmart.com/learn/course/082224-ministryplatform-webinar-views-charts-dashboards-and-notifications/ministryplatform-webinar/views-charts-dashboards-and-notifications) (webinar)
-   [Creating Views](https://academy.ministrysmart.com/learn/course/ministry-platform-user-training-creating-views/creating-views/creating-views) (training course)
-   [Creating Views 2 - The SQL](https://academy.ministrysmart.com/learn/course/ministryplatform-user-training-creating-views-2-the-sql/creating-views-2-the-sql/introduction) (training course)

Related concepts  

-   [Personal Views (Advanced Search)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search)
-   [System Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/system-views)
-   [Page View Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/create-a-page-view#reference-8321)
-   [View Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-filters)
-   [View Permissions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-permissions)
-   [View Examples](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples)
-   [Advanced Techniques for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/advanced-techniques-for-views)
-   [Best Practices for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/best-practices-for-views)
-   [Sub-Page Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/sub-page-views)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)

Related reference  

-   [Views FAQ](r_mp_views_faq.dita)

## Pages in this section

- [Create a Page View](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/create-a-page-view) — Instructions to add a page view to your MinistryPlatform instance, including page view fields you'll encounter and what they mean.
- [Personal Views (Advanced Search)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search)
- [System Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/system-views) — This section provides a brief overview on system views, including page views and sub page views.
- [Share a View](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/share-a-view) — Instructions to share a view to a specific user group or make it a system view for all of your users.
- [View Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-filters) — A series of links to help you filter your views with SQL.
- [View Permissions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-permissions) — A brief overview of the permissions you need to see and use different types of views in MinistryPlatform.
- [Sub-Page Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/sub-page-views) — Learn more about sub-page (tab) views, including how to create a sub-page view and sub-page view fields you'll encounter and what they mean.
- [Create a View for Default Contact Records](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/create-a-view-for-default-contact-records) — Instructions to create a view to help you find records assigned to the default contact record.
- [View Examples](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples) — Don't see the view you need in MinistryPlatform? Check here for examples to use or get you started building your own!
- [Advanced Techniques for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/advanced-techniques-for-views) — Explore advanced techniques for managing and customizing views in MinistryPlatform, including the use of custom SQL, tokens, and specific SQL functionalities to enhance user interaction and data handling.
- [Best Practices for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/best-practices-for-views) — Helpful tips to manage your views in MinistryPlatform.
