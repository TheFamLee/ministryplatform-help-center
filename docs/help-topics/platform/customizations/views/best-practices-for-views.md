---
title: "Best Practices for Views"
description: "Helpful tips to manage your views in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/best-practices-for-views"
section: "help-topics"
slug: "help-topics/platform/customizations/views/best-practices-for-views"
topic_type: "topicref"
topic_id: "concept-614"
uuid: "ff042460-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:21.517Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Views"
  - "Best Practices for Views"
keywords:
  - "potentially malicious query"
  - "Best_Practice"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Best Practices for Views

> Helpful tips to manage your views in MinistryPlatform.

## Build Views for Longevity

As you build views, especially views on main pages that all of your users can see and use, keep in mind the following:

-   Your church terminology and staff will eventually change. It's helpful to use specific values in your views instead of text. For example, use the ministry ID instead of the ministry name.
-   Ensure you provide a good description of what the view does. This helps others understand who might use it and why. If applicable, include the name of a [procedure](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/procedures) that gives more information.
-   Create a procedure that includes the following:
    -   Who uses the view.
    -   Why they use the view.
    -   Other steps that need to happen as a result of what is in the view.
    -   A direct link to the view.

## Be Aware of Security around Queries

MinistryPlatform locks down certain commands to avoid potentially malicious intent in [Advanced Search](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search). This may affect where you can build your view. If you want to query the Audit Log or other dp tables, you must build your view under System Setup > Page Views instead of Advanced Search. This ensures the appropriate users have access to build advanced views.

Related concepts  

-   [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views)
-   [Advanced Techniques for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/advanced-techniques-for-views)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)

Related reference  

-   [Views FAQ](r_mp_views_faq.dita)
