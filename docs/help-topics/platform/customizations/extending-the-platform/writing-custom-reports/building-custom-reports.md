---
title: "Building Custom Reports"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/building-custom-reports"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/writing-custom-reports/building-custom-reports"
topic_type: "topicref"
topic_id: "concept-6729"
uuid: "bfb6b2a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:13.076Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Writing Custom Reports"
  - "Building Custom Reports"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section has everything you need to know about custom reports in the Platform, including how to build a report, authoring, mobile reports, subscriptions, best practices, and deploying reports."
  - "Building Custom Reports"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Building Custom Reports

There are two ways to build a custom report:

First, you can author your own report or commission Professional Services to create one. You can add a customized report to MinistryPlatform with the help of our [Professional Services](https://help.acst.com/en/ministryplatform/help-topics/support--services/services/report-work) team. To author your own reports, we recommended you have a basic understanding of the following:

-   T-SQL Programming
-   Creating Stored Procedures
-   Report design using the MS Visual Studio or MS Report Builder
-   SQL Server Reporting Services administration
-   MinistryPlatform administration

For more information on authoring your own reports, see [Report Authoring - SSRS](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/report-authoring---ssrs).

Second, use the [Views/Advanced Search](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) feature to define the columns and filter criteria for the records you want to see. This feature saves the criteria as a [page view](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views) that is available to you and (if needed) a user group. You can use it to sort, select, email, text, run reports, and so on. Often, building page views with the Advanced Search feature can meet your reporting needs, and you may not need customized reports. Here are tips to use the system well:

-   Data awareness is powerful, as it's important to know what page to start from when using Advanced Search in MinistryPlatform. For example, for the question "how many people got baptized last month?", you can build a page view in People Lists > Milestones Assigned because that page stores baptism information.
-   Learn tips and tricks from the Help Center, such as how to [create a view](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) and [examples of views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples#concept-5811).
-   Learn about other tools in the system, such as [Transfer Selection](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool) and [Trim Selection](https://help.acst.com/en/ministryplatform/help-topics/tools/trim-selection-tool), as these can help you polish, improve, and distribute your reporting results.

## Best Practice

We always recommend you create reports and work on development in a sandbox environment. Once you're ready to deploy your modifications, always make a back-up of the existing system before you deploy the new modifications.

Related concepts  

-   [Report Authoring - SSRS](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/report-authoring---ssrs)
-   [Mobile Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/mobile-reports)

Related tasks  

-   [Subscribe to a Report](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/subscribe-to-a-report)
-   [Deploy the Report Definition File (RDL)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/deploy-the-report-definition-file-rdl)
-   [Make Reports Available to MinistryPlatform](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/make-reports-available-to-ministryplatform)
