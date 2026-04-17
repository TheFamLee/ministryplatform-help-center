---
title: "Configuring RSS Feeds"
description: "Get the RSS Feed widget up and running to share important announcements with your church directly on your website."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/rss-feeds/configuring-rss-feeds"
section: "help-topics"
slug: "help-topics/widgets/communication-widgets/rss-feeds/configuring-rss-feeds"
topic_type: "topicref"
topic_id: "concept-5789"
uuid: "c6f5dc80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.157Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Communication Widgets"
  - "RSS Feeds"
  - "Configuring RSS Feeds"
keywords:
  - "rss feed"
  - "announcements"
  - "content stream"
  - "Message Sorting"
  - "Multiple Feeds"
  - "Content Organization"
  - "Expiration Date"
  - "Message Scheduling"
  - "Publication Messages"
  - "Daily Devotionals"
  - "Church Announcements"
  - "RSS Feed Widget"
  - "widget"
  - "widget configuration"
  - "configure widget"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring RSS Feeds

> Get the RSS Feed widget up and running to share important announcements with your church directly on your website.

The RSS Feed widget is a simple, high-impact addition to your church's website. See the [Quick Start Guide](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get it up and running in just a few steps.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

### Required Attributes

Publication Name

This specifies the [publication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) that will populate this feed.

-   Attribute: publicationname
-   Valid Value: Value from the Name field on the publication record (no spaces)
-   Example:
    
    ```
    publicationname="PrayerDevotion"
    ```
    

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

## Platform Configuration

Any publication can display as an RSS feed. You can find a list of all publications in one of two places:

-   Platform: In the navigation menu, click Communications > Publications.
-   [API](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages): Add the publications.svc endpoint to your church's (for example, `https://yourchurch.com/ministryplatformapi/publications.svc/`).

[Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages) will display in a configured RSS feed when they meet the following criteria:

-   The message is associated with the publication through the Communications > Publication Messages page.
-   The start date is today's date or later.
-   Today's date is before the expire date.

Review your publication and message to make sure it displays in the RSS Feed widget as expected.

-   Ensure each publication has the name you want to display. Do not include spaces in the publication name. The name is different than the title, and may display as the last field on the record.
-   Ensure you add a message to the publication on the Messages tab.
    
    Tip: Be sure the Template field is set to Yes.
    
-   Ensure that the message in the publication has a start date in the past and a status of Sent.
-   Ensure that the message has an end date in the future.

## Customization

Each RSS Feed widget displays the content stream for a single publication. Want to include more than one publication? Add more RSS Feed widgets to the page you want.

Related concepts  

-   [RSS Feeds](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/rss-feeds)
