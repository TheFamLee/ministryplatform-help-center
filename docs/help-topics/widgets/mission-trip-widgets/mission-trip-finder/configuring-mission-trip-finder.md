---
title: "Configuring Mission Trip Finder"
description: "Set up the Mission Trip Finder widget so people can find trips more easily."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/mission-trip-finder/configuring-mission-trip-finder"
section: "help-topics"
slug: "help-topics/widgets/mission-trip-widgets/mission-trip-finder/configuring-mission-trip-finder"
topic_type: "topicref"
topic_id: "concept-0rd34r3z"
uuid: "226d6754-fac8-4f2f-a743-4d186daef1b0"
last_modified: "2026-03-04T00:17:11.434Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Mission Trip Widgets"
  - "Mission Trip Finder"
  - "Configuring Mission Trip Finder"
keywords:
  - "widget configuration"
  - "configure widget"
  - "find mission trips"
  - "finder"
  - "online mission trips"
  - "mission trip finder"
  - "widget"
  - "mission trip finder widget"
  - "mission trip Setup"
  - "mission trip Details"
  - "mission trip Configuration"
  - "mission trip Filtering"
  - "Online mission trip Display"
  - "Online mission trips"
  - "mission trips Configuration"
  - "mission trips Filtering"
  - "Online mission trips Display"
  - "CSS"
  - "CSS customization"
  - "portal"
  - "Widgets MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring Mission Trip Finder

> Set up the Mission Trip Finder widget so people can find trips more easily.

The Mission Trip Finder widget works with the [Mission Trip Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/mission-trip-details) and [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment) widgets for a great experience from start to finish. See [Finder Widgets + Details Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/finder-widgets--details-widgets) to learn more about how they interact. And see [Quick Start](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get started.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

### Required Attributes

Mission Trip Campaign Type

This determines which pledge campaigns display in the widget.

-   Attribute: missiontripcampaigntypeid
-   Valid Value: Campaign Type ID
-   Example:
    
    ```
    missiontripcampaigntypeid="7"
    ```
    

Target URL

This is the URL of the webpage that has your Mission Trip Details widget. This is required for your widget to work correctly. When you select a specific mission trip, the ID is added to this URL.

-   Attribute: target or targeturl
-   Valid Value: relative or fully qualified URL
-   Examples:
    
    ```
    targeturl="https://example-church.com/trip-details"
    ```
    
    ```
    targeturl="/trip-details"
    ```
    

Important: You can place the Mission Trip Finder widget on a church website, and when someone clicks See Details, they can be directed to the [Mission Trip Details widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/mission-trip-details). While custom pages may seem successful when you use other URLs, we can't guarantee this success. The only supported target value is the Mission Trip Details widget.

### Optional Attributes

Show Full Trips

This allows mission trips that are full to display. The default is true.

-   Attribute: showfulltrips
-   Valid Value: true or false (or empty)
-   Example:
    
    ```
    showfulltrips="true"
    ```
    

Attributes must be included before the opening widget tag is closed. Attributes may be listed in any order and should be separated by a space or other whitespace. An attribute's value should be wrapped in quotation marks.

```
<mpp-mission-trip-finder
     targeturl="/trip-details"
     showfulltrips="true">
</mpp-mission-trip-finder>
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

### Mission Trip Criteria

For trips to display in the Mission Trip Finder widget, the following criteria must be met:

-   The Pledge Campaign associated with the trip must have a Campaign Type set to the type specified for the Mission Trip Campaign Type option in the widget configuration.
-   The Pledge Campaign record has Allow Online Pledge set to Yes.
-   The Pledge Campaign record has Event set to the mission trip.
-   The mission trip's Event record has an End Date in the future.
-   The mission trip's Event record has been approved, meaning both Approved and Web Approved are set to Yes on the event record.
-   To display the appropriate ministries in the Ministries drop-down list to filter trips, set Available Online to Yes in the Ministry record.

### Other Considerations

-   Want to share mission trips between campuses or parishes? You can set the COMMON, GlobalCongregationID [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings), and the Mission Trip Finder sees it as a church-wide congregation.
-   If more than 100 trips are eligible to display, only the first 100 will display, along with a prompt to use search filters to narrow the results.
-   Attach a compelling image to the Pledge Campaign record, which displays in the widget. If there is no image, a stock image will display. File formats supported by both browsers and MinistryPlatform are: .bmp, .gif, .jpg., and .png. The widget software will crop and focus on the center of the image according to an ideal ratio of 59:32. The finder images are 800 x 433 intrinsically but resized to fit at 295 x 160.

## Customization

CSS: Every widget accepts the [Custom CSS](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets) attribute. Include it before the closing of the opening widget tag to customize backgrounds, button colors, and more!

Application Labels: Want to customize the Mission Trip Finder widget? Maybe change the "Campus" label to a "Congregation" label? To make changes, go to System Setup > Application Labels and update the appropriate label(s). Note that you are responsible for all translations if the default is not used.

-   mpp-mission-trip-finder.congregationLabel: The label for the Congregation drop-down filter. The default is "Campus".
