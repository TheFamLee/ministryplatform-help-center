---
title: "Install Scanning Service"
description: "Set up the Batch Manager Scanning Service to use the Batch Manager Tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service"
topic_type: "topicref"
topic_id: "task-1865"
uuid: "2033ee40-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:12.883Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "BMT Configuration"
  - "Install Scanning Service"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Learn more about security roles, global filters, and scanning service and how they impact the BMT."
  - "Set up the Batch Manager Scanning Service to use the Batch Manager Tool."
  - "Equipment Getting_Started"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Install Scanning Service

> Set up the Batch Manager Scanning Service to use the Batch Manager Tool.

-   To use the scan service, you must have a Windows machine with Windows 11 and Microsoft .NET 4.5.2 installed. We do not recommend running this through virtual machine.

Important: To install the Batch Manager Scanning Service, you must be logged in to your workstation as a local administrator. You do not have to be a local administrator to use the scanning service to scan checks from the Batch Manager Tool.

1.  Log in to the machine as a local administrator.
2.  Log in to the Batch Manager Tool.
3.  From the Scanner Not Ready dialog box, click Download Scanning Service.
4.  Open the Setup Wizard. Depending on your browser and machine, you might need to also click Allow, Keep, or Run to launch it.
5.  Click Next.
6.  Review and accept the license agreement.
7.  Click Next.
8.  Review the destination folder and change, if needed.
9.  Click Next.
10.  Click Install.
11.  Click Finish.
12.  Open your preferred web browser.
13.  Go to [https://127.0.0.1:1906/ScannerManagement/ping](https://127.0.0.1:1906/ScannerManagement/ping).
     
     Important: You must be able to access this URL for the scan tool and BMT to communicate.
     

You should see the current version of the scan service returned in your web browser. The scan version should be the latest one listed in the release notes. Not all updates to the BMT upgrade the scan service version, so you may have to look through the most recent notes to find the latest documented version of the scan service. If you get any warnings, add this URL as an exception in your anti-virus software or web browser.

Related tasks  

-   [Configure the Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/configure-the-scanning-service)
-   [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks)

Related reference  

-   [Scanner Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting)
