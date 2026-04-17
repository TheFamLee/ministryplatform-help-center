---
title: "Charts"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts"
section: "help-topics"
slug: "help-topics/platform/customizations/charts"
topic_type: "topichead"
topic_id: "concept-605"
uuid: "d7203290-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:35.953Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Charts"
keywords:
  - "charts"
  - " dashboard"
  - " user charts"
  - " page charts"
  - " dashboard charts"
  - "webinar2"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Charts

Charts offer a way to visually represent the data that exists on each Platform page. There are a few default charts available, and a SPoC can create additional [charts for any page](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/page-charts). There is no limit to how many charts you can have. Once created, anyone can add charts to their [personal dashboards](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/dashboard-charts) if they have access to the page where the chart exists. If needed, a SPoC can [assign a chart to a user](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/assign-a-user-chart) using the Users tab on a Chart record.

Charts work with [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views) to create meaningful statistics. It's good to use a layered approach when you create charts. For example, you can't specify a date range on the chart itself, but you can layer the chart with a View to achieve the desired result.

Note: The Dashboard tab on the Home page only displays if you added at least one chart.

## Default Charts

Several charts come with your MinistryPlatform instance and display on certain pages. Any user with permission to those pages can add the default chart to their dashboard as well. SPoCs can delete any unwanted charts under System Setup > Charts.

## Watch & Learn

Want to see how to build charts to create the dashboard of your dreams? Check out our [Chart Building webinar](https://academy.ministrysmart.com/learn/course/ministryplatform-chart-building/ministryplatform/chart-building) in the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform)!

## Technical Considerations

-   To view a chart on their dashboard, a User must have at least [View permission](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/user-permissions) for the page that houses the chart.
-   When the Label Field or Data Field is native to the specified page, it does not need to be fully qualified (Table.Column).
-   Charts support but doesn't require brackets.
-   Charts supports the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention).
-   Charts support some [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions), such as CONVERT and CAST. For example, most queries can help convert to your time zone. Charts don't support subqueries, such as EXISTS, NOT EXISTS, and SELECT.
-   You can't use an alias (Table.Column AS [Something Else]). The Label Field displays as is.
-   Charts don't include blank label records unless you explicitly add them. Consider using ISNULL or ELSE when you create your chart.
-   The data field doesn't explicity exclude a specific data type, but logical limitations apply. For example, if the data field is a date, then charts with aggregation types like SUM and AVG would not work.
-   Chart labels format with VB and sort by characters. Learn more about date and time format options in [this Microsoft article](https://learn.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings). Keep this in mind when labels include dates. To sort by a date, use a format that includes a leading zero for the dates to sort correctly. For example:
    -   d-ddd will result in: 10-Fri, 11- Sat, 7-Tues 8-Wed, 9- Thurs.
    -   dd-ddd will result in: 07-Tues 08-Wed, 09- Thurs, 10-Fri, 11- Sat.

Related concepts  

-   [Page Charts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/page-charts)
-   [Dashboard Charts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/dashboard-charts)
-   [Charts Drill-down](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/charts-drill-down)
-   [Multi-Series & Trend Lines](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/multi-series--trend-lines)

Related tasks  

-   [Create a Chart](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/create-a-chart)
-   [Assign a User Chart](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/assign-a-user-chart)
-   [Change Chart Colors](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/change-chart-colors)
-   [Working With KPIs](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/working-with-kpis)

## Pages in this section

- [Create a Chart](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/create-a-chart)
- [Assign a User Chart](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/assign-a-user-chart)
- [Change Chart Colors](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/change-chart-colors) — If you have the appropriate permission, you can change the colors used on charts.
- [Page Charts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/page-charts)
- [Dashboard Charts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/dashboard-charts)
- [Charts Drill-down](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/charts-drill-down)
- [Working With KPIs](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/working-with-kpis)
- [Multi-Series & Trend Lines](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts/multi-series--trend-lines)
