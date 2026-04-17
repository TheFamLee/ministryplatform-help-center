---
title: "Widget Custom Configuration"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets/widget-custom-configuration"
section: "help-topics"
slug: "help-topics/widgets/customizing-widgets/widget-custom-configuration"
topic_type: "topicref"
topic_id: "concept-9959"
uuid: "26220710-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:37.063Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Customizing Widgets"
  - "Widget Custom Configuration"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Explore customizable, mobile-friendly widgets that enhance interaction on your church website."
  - "Customizing Widgets"
  - "Widget Custom Configuration"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Widget Custom Configuration

Every Widget accepts the Custom CSS attribute. As with all attributes, it must be included before the opening Widget tag is closed.

-   Attribute: customcss
-   Accepted Value: fully qualified URL
-   Example: customcss="https://my.churchname.net/files/sample.css"

In the following example, custom CSS has been applied to the My Subscriptions Widget:

```
<mpp-subscriptions customcss="https://my.churchname.net/files/sample.css"></mpp-subscriptions>
```

Once you've updated a Widget with your custom style sheet, you can continue to edit the style sheet. If you make a change, refresh the page the Widget is on to see how changes have taken effect.

Related tasks  

-   [Customizing Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets)

Related reference  

-   [Widgets Customization Walkthrough](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets/widgets-customization-walkthrough)
