---
title: "Sub-Page Views"
description: "Learn more about sub-page (tab) views, including how to create a sub-page view and sub-page view fields you'll encounter and what they mean."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/sub-page-views"
section: "help-topics"
slug: "help-topics/platform/customizations/views/sub-page-views"
topic_type: "topicref"
topic_id: "concept-6382"
uuid: "a83062a0-b538-4e0a-a254-2a22e578894d"
last_modified: "2026-03-04T00:16:14.334Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Views"
  - "Sub-Page Views"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "A general overview of views in MinistryPlatform."
  - "Learn more about sub-page (tab) views, including how to create a sub-page view and sub-page view fields you'll encounter and what they mean."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Sub-Page Views

> Learn more about sub-page (tab) views, including how to create a sub-page view and sub-page view fields you'll encounter and what they mean.

Sub-page (tab) views display in sub-pages in the rows of tabs. Most information regarding page views is also true for sub-page views.

## Create a Sub-Page View

You can create personal views using the [Advanced Search](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) feature and manage all sub-page views in the System Setup page of MinistryPlatform.

1.  In the navigation menu, click System Setup > Sub Page Views.
2.  Click New Sub Page View.
3.  Complete the fields.
4.  Click Save.

## Sub-Page View Fields

The following fields are available in the Sub-Page Views page.

View Title

The title of the view, which displays in sub-page view drop-down list.

Sub Page

The sub-page this view is associated with.

Description

An optional description.

Field List

List of fields. Leave this blank to use the defaults for the [target page](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs).

View Clause

The SQL filter for the view. This is the WHERE clause without the "WHERE" keyword.

Order By

The SQL sort order. This is the ORDER BY clause without the "ORDER BY" keywords.

User

If a user is listed, this a personal view only available to the user.

Messaging View

If set to Yes, this view displays in the [recipients list](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients) of the New Message Tool.

## Set a Default Sub-Page View

Instructions to set a specific page view as the default page view for a specific sub-page in MinistryPlatform.

-   You must be an administrator or SPoC to do this.
-   The default view must be a [sub-page view](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/sub-page-views) selected in the [sub-page](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs).
-   The default view cannot be a shared view; it must be a [system-wide view](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-permissions).

Set a default page view for a specific sub-page (tab) so that when your users go to the sub-page, it is the the view the page opens to.

Note: This sets the default sub-page view for all users - you cannot have a different default sub-page view per user.

1.  In the navigation menu, click System Setup > Sub Pages.
2.  Click to open the sub-page you want to add the default sub-page view to.
3.  Click Edit Record.
4.  In the Filtering Options section, select the sub-page view from the Default View field.
5.  Click Save.

Now when anyone navigates to the sub-page you selected, the sub-page view you selected will display on that sub-page.
