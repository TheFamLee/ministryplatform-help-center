---
title: "Configuring About Me"
description: "Set up the About Me widget."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/about-me/configuring-about-me"
section: "help-topics"
slug: "help-topics/widgets/user-widgets/about-me/configuring-about-me"
topic_type: "topicref"
topic_id: "concept-erzc5ipy"
uuid: "d234e3c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:09.268Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "User Widgets"
  - "About Me"
  - "Configuring About Me"
keywords:
  - "configuration"
  - "setup"
  - "Quick Start Guide"
  - "attributes"
  - "congregants"
  - "About Me widget"
  - "configure widget"
  - "widget configuration"
  - "CSS"
  - "customize"
  - "custom widget"
  - "customization"
  - "css customization"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring About Me

> Set up the About Me widget.

Want to let congregants indicate which attributes describe them best? See the [Quick Start Guide](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get the About Me widget up and running.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

```
<mpp-about-me></mpp-about-me>
```

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

This widget does not require any attributes. It's ready to go!

Note: This widget is only available to users who have authenticated via the [Login Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login). New users have the opportunity to create an account through the Login flow. If needed, the page containing this widget could be added as a navigation item in the Login menu, making it available only after authentication. See [Login Configuration](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login/configuring-login) for information about extending the drop-down menu.

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

## Customization

Customize the About Me widget to change button colors, update labels, and more to match your church brand.

CSS: Every widget accepts the [Custom CSS](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets) attribute. Include it before the closing of the opening widget tag to customize backgrounds, button colors, and more!

Attribute Types: Want to control which attributes display in the widget? You can do that! Go to Lookup Values > Attribute Types, open the attribute type record you want to display, and set Available Online to Yes.

Attributes: All attributes associated with an attribute type (where Available Online is set to Yes) will display in the widget alphabetically under its attribute type heading.

Related concepts  

-   [About Me](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/about-me)
