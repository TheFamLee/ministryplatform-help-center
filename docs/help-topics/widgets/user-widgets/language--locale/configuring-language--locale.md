---
title: "Configuring Language & Locale"
description: "Set up the Language & Locale widget."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/language--locale/configuring-language--locale"
section: "help-topics"
slug: "help-topics/widgets/user-widgets/language--locale/configuring-language--locale"
topic_type: "topicref"
topic_id: "concept-827"
uuid: "d2929420-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:50.261Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "User Widgets"
  - "Language & Locale"
  - "Configuring Language & Locale"
keywords:
  - "Widget Setup"
  - "Locale Selector"
  - "Webpage Integration"
  - "Quick Start Guide"
  - "Multi-lingual Support"
  - "Widget Configuration"
  - "Language&Locale"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring Language & Locale

> Set up the Language & Locale widget.

Get the Language & Locale widget up and running so people can use widgets in their preferred language. See the [Quick Start Guide](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get started.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page. We recommend adding multi-lingual support through this widget. As a best practice, add this widget to each webpage that contains another widget.

```
<mpp-locale-selector></mpp-locale-selector>
```

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

This widget does not require any attributes. It's ready to go!

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

Related concepts  

-   [Language & Locale](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/language--locale)
