---
title: "Configuring My Groups"
description: "Set up the My Groups widget"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups/configuring-my-groups"
section: "help-topics"
slug: "help-topics/widgets/group-widgets/my-groups/configuring-my-groups"
topic_type: "topicref"
topic_id: "concept-6451"
uuid: "cfadeac0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:34.828Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Group Widgets"
  - "My Groups"
  - "Configuring My Groups"
keywords:
  - "my groups"
  - "Group configuration"
  - "widget"
  - "configure widget"
  - "widget configuration"
  - "My Groups widget"
  - "CSS"
  - "CSS customization"
  - "customize widget"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring My Groups

> Set up the My Groups widget

Want to let people see their [groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups) on your website ASAP? See [Quick Start](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get the [My Groups](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups) widget up and running.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

### Optional Attributes

Hide Group Connect

When set to Yes, the My Groups widget does not display the Group Connect button or the Volunteer Connect button. When set to No, the My Groups widget displays the Group Connect button for group leaders and members who are logged in or the Volunteer Connect button for volunteer team leaders and volunteers who are logged in.

-   Attribute: hide grouplife
-   Valid Value: true or false (or empty)
-   Example:
    
    ```
    hidegrouplife="false"
    ```
    

Note: This widget is only available to users who have authenticated via the [Login Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login). New users have the opportunity to create an account through the Login flow. If needed, the page containing this widget could be added as a navigation item in the Login menu, making it available only after authentication. See [Login Configuration](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login/configuring-login) for information about extending the drop-down menu.

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

## Platform Configuration

The My Groups widget displays information from the group record. To display in the widget, groups must meet the following criteria:

-   The person logged in is currently part of the group.
-   The end date is in the future or left blank.
-   The Available Online field is set to Yes.

If Meets Online is set to Yes, a badge displays in the group's upper left-hand corner.

If an image is attached to the group record, it displays on the card, so add a picture of the group doing something fun together! If there is no image, a stock image will display. File formats supported by both browsers and MinistryPlatform are: .bmp, .gif, .jpg., and .png. The widget software will crop and focus on the center of the image according to an ideal ratio of 59:32.

If configured to display in the widget, the Group Connect button or the Volunteer Connect button displays at the bottom of each applicable card. The Volunteer Connect button displays for any groups that have a group type with the Volunteer Group field set to Yes. The Group Connect button displays for all other groups.

## Customization

Customize the My Groups widget to change button colors, update labels, and more to match your church brand.

CSS: Every widget accepts the [Custom CSS](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets) attribute. Include it before the closing of the opening widget tag to customize backgrounds, button colors, and more!

Application Labels: Want to get specific and identify groups as life groups, community groups, or small groups? To make changes, go to System Setup > Application Labels and update the appropriate label(s). Note that you are responsible for all translations if the default is not used.

-   mpp-my-groups.pageTitle: The label that displays on the top of the My Groups page. The default is "My Groups".

Related concepts  

-   [My Groups](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups)
