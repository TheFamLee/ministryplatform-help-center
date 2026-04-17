---
title: "Widgets Customization Walkthrough"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets/widgets-customization-walkthrough"
section: "help-topics"
slug: "help-topics/widgets/customizing-widgets/widgets-customization-walkthrough"
topic_type: "topicref"
topic_id: "task-123"
uuid: "26286fb0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:37.099Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Customizing Widgets"
  - "Widgets Customization Walkthrough"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Explore customizable, mobile-friendly widgets that enhance interaction on your church website."
  - "Customizing Widgets"
  - "Widgets Customization Walkthrough"
  - "webinar2"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Widgets Customization Walkthrough

In the following example, a church has decided to update the button color in My Subscriptions:

![Example of the My Subscriptions widget showing a bright blue button](../../../../assets/262f9ba0-c3e7-11ee-be8e-02421039f189.png)

They plan to recolor buttons from the default blue to their preferred green.

1.  Use the default style sheet to identify the class selector controlling button color. In this example class selector ".mppw-btn" and property "background" have been identified.
2.  Decide on a new color and use this new color's hex code.
3.  Launch the preferred application and compose a new CSS file with the following markup:
    
    ```
    .mppw-btn {
        background: #004c4c;
    }
    ```
    
4.  Save and host this file in a referable location.
5.  Edit the My Subscriptions Widget with the new attribute customcss. The attribute's value should be a fully qualified URL pointing to the hosted file location.
    
    ```
    <mpp-subscriptions customcss="https://examplechurch.com/files/sample.css"></mpp-subscriptions>
    ```
    
6.  My Subscriptions now sources its button color from the custom attribute. All other elements are still sourced from the default style sheet:
    
    ![Example of the My Subscriptions widget showing a dark teal button](../../../../assets/263e8fc0-c3e7-11ee-be8e-02421039f189.png)
    

If this church wanted to recolor buttons for their other Widgets, they could extend each Widget with the customcss attribute and point them to the same hosted CSS file.

Tip:

Need an easy button? Copy this [CSS file](https://1drv.ms/u/s!Am2njygNm8tViZ8AiYXY3ViDp5HSsg?e=5UXInt), already organized with all available elements, to quickly make your changes!

And check out the [Next Level Widgets webinar](https://academy.ministrysmart.com/learn/course/ministryplatform-widgets-02-next-level-widgets/ministryplatform/widgets-02-next-level-widgets) on the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform).

Related tasks  

-   [Customizing Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets)

Related reference  

-   [Widget Custom Configuration](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets/widget-custom-configuration)
