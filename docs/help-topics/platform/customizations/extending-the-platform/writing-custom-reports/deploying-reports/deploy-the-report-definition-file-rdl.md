---
title: "Deploy the Report Definition File (RDL)"
description: "The first step to deploy reports in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/deploy-the-report-definition-file-rdl"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/deploy-the-report-definition-file-rdl"
topic_type: "topichead"
topic_id: "task-5275"
uuid: "bff80160-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:13.491Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Writing Custom Reports"
  - "Deploying Reports"
  - "Deploy the Report Definition File (RDL)"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section has everything you need to know about custom reports in the Platform, including how to build a report, authoring, mobile reports, subscriptions, best practices, and deploying reports."
  - "Deploying Reports"
  - "The first step to deploy reports in MinistryPlatform."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Deploy the Report Definition File (RDL)

> The first step to deploy reports in MinistryPlatform.

Report Definition Language (RDL) is an XML representation of a SQL Server Reporting Services report definition. A report definition contains data retrieval and layout information for a report.

As far as deploying the RDL file, that is all done through the SQL Server Reporting Services (SSRS) web interface.

1.  Go to the SSRS web interface, either by going to the network or on the server itself.
    
    Tip: It's usually https://Reports.
    
    The [report authoring tools](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/report-authoring---ssrs) create the RDL file.
    
2.  You can update the RDL to any directory inside the web interface.
    
    Tip: It's best to create your own directory apart from the standard MinistryPlatform folder since we deploy often through the year. If your reports are in their own folder, it's easier to see and stay away from.
    
3.  Feel free to use our data source (MPReportsDS). But if you have specific requirements, it is probably best to have your own:
    
    -   If you select the MPReportsDS data source, the source type is OLE DB. You may find using the SQL Server type as a data source exposes more features to the report authoring tool.
    

Related concepts  

-   [Report Authoring - SSRS](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/report-authoring---ssrs)
-   [Mobile Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/mobile-reports)

Related tasks  

-   [Building Custom Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/building-custom-reports)
-   [Subscribe to a Report](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/subscribe-to-a-report)
-   [Make Reports Available to MinistryPlatform](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/writing-custom-reports/deploying-reports/make-reports-available-to-ministryplatform)
