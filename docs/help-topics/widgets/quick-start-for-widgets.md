---
title: "Quick Start for Widgets"
description: "What you need to know to set up widgets, including steps to set up shared configuration."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets"
section: "help-topics"
slug: "help-topics/widgets/quick-start-for-widgets"
topic_type: "topicref"
topic_id: "concept-6262"
uuid: "b9bdc460-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:01.321Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Quick Start for Widgets"
keywords:
  - "Webinar"
  - "Adding Widgets"
  - "Attributes"
  - "Code Snippet"
  - "Web Staff Collaboration"
  - "Coding Knowledge"
  - "Content Management System"
  - "Shared Configuration"
  - "Configuration"
  - "Website Integration"
  - "Widgets"
  - "Getting_Started"
  - "webinar2"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Quick Start for Widgets

> What you need to know to set up widgets, including steps to set up shared configuration.

You can add widgets to a website with very little coding knowledge, but widgets do live on websites! You must work with your web staff or vendor to successfully integrate widgets into your existing website. See [Specific CMS Tips](https://help.acst.com/en/ministryplatform/help-topics/widgets/specific-cms-tips) for your Content Management System.

To configure widgets on your website, complete the steps for [shared configuration](#task-9131) (script and permitted URLs), and then check out the steps tp configure each specific widget (code snippet and attributes).

Tip: Want to walk through the initial setup and see how to add a widget? Check out the [Adding Widgets webinar](https://academy.ministrysmart.com/learn/course/ministryplatform-widgets-01-adding-widgets/ministryplatform/widgets-01-adding-widgets) in the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform)!

## Set Up Shared Configuration

The five-step process to set up shared widget configuration.

All widgets are powered by a shared script that you must add to any page where you want to use a widget. While some widgets can have additional optional elements like filtering by attributes or URL, you can generally configure a widget with the same basic steps. When in doubt, use the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator)!

Tip: Add the shared script to your website header to make widgets available on all pages of your website!

Important: The information displayed in your widgets comes directly from MinistryPlatform. Make sure the relevant MinistryPlatform records are correct and up to date with names, titles, dates, descriptions, and so on.

1\. Set Permitted URLs

1.  In your permitted URLs list, add any website where you place a widget. Contact [Support](https://account.acst.com) to add, change, or remove permitted URLs.
    
    Important: Permitted URLs are case-sensitive, so make sure you add both uncapitalized and capitalized versions of your URLs to your permitted URL list. For example, both www.ministryplatform.com and www.MinistryPlatform.com are both permitted URLs.
    
    Looking for more details? See [Enabling Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) for an in-depth description.
    

2\. Enable Widgets on Your Website

2.  Find your church's base MinistryPlatform URL.
    
    If your MinistryPlatform URL is https://example-church.ministryplatform.net/mp, your base URL would be https://example-church.ministryplatform.net.
    
3.  In in the following code box, replace "YOUR-BASE-MP-URL" with your actual base MinistryPlatform URL.
    
    ```
    <script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
    ```
    
4.  Copy the code.
5.  Add your shared script to the website header using your church's website management software (CMS). If you can't do this in your CMS, add the script to any page that will have widgets.

3\. Identify or Create Your Webpage

6.  Identify where on your website you want widgets to display.
    
    Some widgets are foundational, like the [Login](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login) and [Language & Locale](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/language--locale) widgets, and you may want to display them on every page. Other widgets may live on specific pages, like the [Event Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder) widget on an events page.
    

4\. Configure Your Widget

7.  Add a widget to the page.
8.  Configure the widget with the target URL.
9.  Review and configure any additional options for the widget.

5\. Configure Your MinistryPlatform Records

10.  Ensure your widgets are all accurate. Each widget needs its own MinistryPlatform configuration.
     
     Tip: Want users to filter by campus? Make sure your congregations have the Available Online field set to Yes. Want to filter by ministry? Make sure the appropriate ministries have the Available Online field set to Yes.
     

Want to know more about customizing your widget? See the configuration page under [each widget's help topic](https://help.acst.com/en/ministryplatform/help-topics/widgets) for more information about filtering widgets by attributes and URLs.
