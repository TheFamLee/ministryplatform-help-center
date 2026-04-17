---
title: "Mobile Reports"
description: "A general overview on mobile reports, including information on requirements, what you need to create mobile reports, and special items to consider."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/mobile-reports"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/writing-custom-reports/mobile-reports"
topic_type: "topicref"
topic_id: "concept-2697"
uuid: "bfd84460-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:13.276Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Writing Custom Reports"
  - "Mobile Reports"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section has everything you need to know about custom reports in the Platform, including how to build a report, authoring, mobile reports, subscriptions, best practices, and deploying reports."
  - "A general overview on mobile reports, including information on requirements, what you need to create mobile reports, and special items to consider."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mobile Reports

> A general overview on mobile reports, including information on requirements, what you need to create mobile reports, and special items to consider.

Mobile reports are an exciting feature in SSRS 2016 supporting dashboard-style, interactive, responsive web-based reports. You can find these in the new SSRS Web Portal, through the Power BI app, or embedded in a webpage using an IFRAME.

![](../../../../../../assets/bfdead00-c3e6-11ee-be8e-02421039f189.png)

## Requirements

Mobile reports are new in SSRS 2016 Enterprise, and this version is required to use the new features in mobile reports. This version introduces the following items:

-   Mobile Report Publisher
-   Key Performance Indicators
-   Power BI Mobile app

## Creating Mobile Reports

Use Mobile Report Publisher to create and edit mobile reports. This new tool is specifically designed for this new type of report.

The following are new object types:

-   Mobile Reports (rsmobile)
-   Key Performance Indicators (kpi)

In addition to these new types, you can use the following existing type:

-   Shared Dataset (rsd)

## Special Considerations

Authoring mobile reports requires special considerations because they are a special class of reports. Mobile reports should have a User defined for the connection.

Unlike other mobile reports, KPIs (Key Performance Indicators) do not refresh the dataset even when you set the dataset to always use the most recent data. You must set up a cache refresh schedule for all datasets that source a KPI. See [this SQL tips article](https://www.mssqltips.com/sqlservertip/4461/refresh-the-data-for-a-kpi-in-sql-server-reporting-services-2016/) for more information.

Related concepts  

-   [Report Authoring - SSRS](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/report-authoring---ssrs)

Related tasks  

-   [Building Custom Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/building-custom-reports)
-   [Subscribe to a Report](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/subscribe-to-a-report)
-   [Deploy the Report Definition File (RDL)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/deploy-the-report-definition-file-rdl)
-   [Make Reports Available to MinistryPlatform](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/make-reports-available-to-ministryplatform)
