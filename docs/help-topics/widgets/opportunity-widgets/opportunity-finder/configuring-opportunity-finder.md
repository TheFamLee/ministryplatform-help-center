---
title: "Configuring Opportunity Finder"
description: "Set up the Opportunity Finder widget."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder/configuring-opportunity-finder"
section: "help-topics"
slug: "help-topics/widgets/opportunity-widgets/opportunity-finder/configuring-opportunity-finder"
topic_type: "topicref"
topic_id: "concept-6970"
uuid: "c32b6700-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.175Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Opportunity Widgets"
  - "Opportunity Finder"
  - "Configuring Opportunity Finder"
keywords:
  - "Details Widgets"
  - "Finder Widgets"
  - "Quick Start"
  - "widget setup"
  - "Opportunity Details"
  - "Opportunity Finder"
  - "Routing Options"
  - "CMS"
  - "Advanced Routing"
  - "Query String"
  - "Target URL"
  - "Widget Configuration"
  - "Widget Configurator"
  - "attributes"
  - "custom form"
  - "parish"
  - "congregation"
  - "filtering"
  - "placed responses"
  - "program record"
  - "ministry"
  - "visibility level"
  - "criteria"
  - "widget"
  - "See Details"
  - "Site"
  - "Campus"
  - "Application Labels"
  - "Church Brand"
  - "Labels"
  - "Button Colors"
  - "Widget"
  - "Customization"
  - "CSS"
  - "widget customization"
  - "customize widget"
  - "custom widget"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring Opportunity Finder

> Set up the Opportunity Finder widget.

The Opportunity Finder widget works with the [Opportunity Details widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details). See [Quick Start](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get them both up and running.

Note: Because the Opportunity Finder and Opportunity Details widgets work together, you must set them up at the same time. See [Finder Widgets + Details Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/finder-widgets--details-widgets) to learn more about how they interact.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

### Required Attributes

Target URL

This determines the navigation path to Opportunity Details and is required. When someone selects an opportunity, the ID is added to this path.

-   Attribute: target or targeturl
-   Valid Value: relative or fully qualified URL
-   Example:
    
    ```
    targeturl="https://example-church.com/opportunity-details"
    ```
    

### Recommended URLs

The easiest way to set up interaction between the Opportunity Finder and Opportunity Detail widgets is to use query string parameters to identify opportunities. To use this method, specify a target URL (with or without a trailing slash). The Opportunity Finder widget adds a query string and an opportunity ID to the target URL.

For example, for the target URL "/opportunity-details" the link to opportunity 25 would look like this:

`https://example-church.com/opportunity-details?id=25`

### Advanced Routing Options

To use more advanced routing, you can use different URLs. This is an option if the query string method does not work well with your CMS. In this case, you must:

-   Define a route in your website to support the ID.
-   Use a target URL with or without a trailing slash.

For example, the target URL "/opportunity-details/" the link to opportunity 25 would look like this:

`https://example-church.com/opportunity-details/25`

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

For more information about the filter parameters, see [Filtering Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder/filtering-opportunity-finder)

## Platform Configuration

To display in the Opportunity Finder widget, [opportunities](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities) must meet the following criteria:

-   Today's date is the publish date or later.
-   Today's date is before than the opportunity date (if defined).
-   The ministry associated with the opportunity must have Available Online set to Yes.
    
    Tip: To determine which ministry is associated with the opportunity:
    
    -   Find the program associated with the opportunity on the opportunity record.
    -   Click the jumplink next to the program name to go to the program record.
    -   Find the ministry name on the program record.
    
-   The visibility level is either:
    
    -   2- Staff Only: This is visible only for people logged in with at least one current group participant record where Employee Role is set to Yes (belonging to any group of any group type).
    -   4- Public: This is visible to anyone.
-   The total number of placed responses is less than the maximum needed. An opportunity is removed from the Opportunity Finder widget when the number of placed responses (that is, those with Response Result set to Placed) is equal to or greater than the maximum needed on the opportunity record.

Note: If you want to [filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder/filtering-opportunity-finder) your Opportunity Finder widget based on a congregation or parish, that congregation or parish must be available online. If it is not, all of your opportunities will display.

Review your eligible opportunities to ensure they display as expected.

Title

The name of the opportunity.

When

The opportunity date. If blank, this is replaced with "Ongoing".

Description

A brief description of the opportunity. You may include line breaks.

Location

The program's congregation autofills this field.

Contact Person

The person responsible for following up with people interested in the opportunity. If configured, they will be notified when there is an opportunity response.

Remaining Need

This displays the number of responses still needed. This is calculated as the maximum needed minus the total number of responses (where Response Result is Placed).

Response Message

An optional message that can you can send to the interested volunteer.

Custom Form

Add your custom form to collect additional information from the person responding to the opportunity, like t-shirt size, food allergies, or age group interest.

Attach a compelling image to the opportunity, which will display in the widget. If there is no image, a stock image will display. File formats supported by both browsers and MinistryPlatform are: .bmp, .gif, .jpg., and .png. The widget software will crop and focus on the center of the image according to an ideal ratio of 59:32. The finder images are 800x433 intrinsically but resized to fit at 295x160.

If you show the attribute filter (so people can [filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder/filtering-opportunity-finder) opportunities by attribute type), make sure you add the appropriate attributes on the Attributes tab of the opportunity record.

Note: To limit which attributes are available for selection (without affecting the opportunity record), enter the attribute IDs in the [Widget Configurator](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator).

## Customization

Customize the Opportunity Finder widget to change button colors, update labels, and more to match your church brand.

CSS: Every widget accepts the [Custom CSS](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets) attribute. Include it before the closing of the opening widget tag to customize backgrounds, button colors, and more!

Application Labels: Want to change "campus" to "site"? To make changes, go to System Setup > Application Labels and update the appropriate label(s). Note that you are responsible for all translations if the default is not used.

-   mpp-opportunity-finder.congregationLabel: The campus field label. The default is "Campus".
-   mpp-opportunity-finder.seeDetailsButtonText: The text on the See Details button. The default is "See Details".

Related concepts  

-   [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder)
