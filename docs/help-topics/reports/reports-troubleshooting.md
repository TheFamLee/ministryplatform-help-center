---
title: "Reports Troubleshooting"
description: "Having some problems with reports? Here are a few things you can try."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/reports/reports-troubleshooting"
section: "help-topics"
slug: "help-topics/reports/reports-troubleshooting"
topic_type: "topicref"
topic_id: "concept-6160"
uuid: "1eb76060-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:21.689Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Reports"
  - "Reports Troubleshooting"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "A brief overview of reports in MinistryPlatform."
  - "Having some problems with reports? Here are a few things you can try."
  - "Troubleshooting"
  - "portal"
  - "MinistryPlatform Reports"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Reports Troubleshooting

> Having some problems with reports? Here are a few things you can try.

MinistryPlatform delivers reports through SQL Server Reporting Services (SSRS). Each report contains three things:

1.  The RDL file (the report) stored on the SSRS server.
2.  The metadata record in the Setup Area of MinistryPlatform. This indicates the RDL file name, location, and pages the report deploys to, as well as Security Roles authorized to run the report.
3.  One or more stored procedures in the MinistryPlatform database per data set needed in the report.

Getting a certificate error or "untrusted" message when launching reports? When you renewed your SSL Cert on the MinistryPlatform Web Server, you have to bind it to the SSRS using the SSRS Configuration Manager. Make sure, on the Web Service URL page, the SSL certificate in the Report Server Web Service Site Identification section is bound to the MinistryPlatform Web Server.

You may have issues running a report in a Chrome browser. Chrome doesn't handle some reports due to the need for .NET coding on the server and workstation. Try using the latest version of another browser to run those reports.

Report errors that occur in a single report can result from several things, including:

-   Setup and configuration issues.
-   Authentication issues.
-   Performance issues.
-   Stored procedure issues related to changes in underlying data objects.
-   HTML in a field that doesn't expect HTML.

If you're having trouble printing a label report from a PDF, try clearing the Fit to Page print option and select Actual Size instead.

If images are blurry in your report PDF, try saving the images as BMP files and reattaching them to the records. Generally, images are clearest when the image type is a BMP. Also, reports do not support TIFF images.

Here are a few things you can try if you're having trouble running a report:

1.  Clear your selections.
2.  Reboot your machine daily.
3.  Clear your cache before running any reports.

Note: Many reports require a date field. Ensure that the date and/or time is formatted appropriately and that the start date or time is before the end date or time.

Related concepts  

-   [Reports](https://help.acst.com/en/ministryplatform/help-topics/reports)

Related tasks  

-   [Subscribe to Reports](https://help.acst.com/en/ministryplatform/help-topics/reports/subscribe-to-reports)
-   [Deploy Reports to Pages](https://help.acst.com/en/ministryplatform/help-topics/reports/deploy-reports-to-pages)

Related reference  

-   [Reports Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/reports/reports-configuration-settings)
-   [Database Triggers](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/database-triggers)
