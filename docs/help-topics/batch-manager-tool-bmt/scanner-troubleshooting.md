---
title: "Scanner Troubleshooting"
description: "Troubleshoot scanning-related issues, including issues with hardware, software, scanner configuration, and more."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/scanner-troubleshooting"
topic_type: "topicref"
topic_id: "concept-9753"
uuid: "210017e0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:14.308Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Scanner Troubleshooting"
keywords:
  - "Scanner"
  - " Scanner Troubleshooting Scanner Hardware"
  - "Scanner Software"
  - "Scanner Configuration"
  - "Batch Manager Tool"
  - "Supported Scanners"
  - "Scanner Driver"
  - "Windows Services"
  - "Scanning Service"
  - "Troubleshooting Equipment"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Scanner Troubleshooting

> Troubleshoot scanning-related issues, including issues with hardware, software, scanner configuration, and more.

## Hardware

-   Make sure the scanner is one that you can use with the Batch Manager Tool (see [supported scanners](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner#reference-5373)).
-   Confirm your scanner is on and connected to the computer.

## Software

-   Confirm that your scanner driver version is the most updated version available. Visit the manufacturer's website for details and the most recent driver downloads. See [supported scanners](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner#reference-5373).
-   Use the sample scanning software that comes with the driver (for example, Digital Check scanners come with a utility called ScanLite). Test and confirm that you installed the scanner driver properly and the scanner can scan and read a check *without* the BMT.
-   You are on a Windows machine (with Windows 11 or higher) with Microsoft .NET 4.5 installed (later versions of 4.x may be used, such as [NET Framework 4.8](https://dotnet.microsoft.com/en-us/download/dotnet-framework/thank-you/net48-web-installer)).
-   A local administrator installed the scanning service.
    
    Important: To install the Batch Manager Scanning Service, you must be logged in to your workstation as a local administrator. You do not have to be a local administrator to use the scanning service to scan checks from the Batch Manager Tool.
    
-   The Batch Manager Scanning Service is in your Windows Services list.
    
    ![Image displaying the Windows Services list. The Batch Manager Scanning Service is highlighted in blue.](../../../assets/2059ecd0-c3e7-11ee-be8e-02421039f189.png)
    

## Configuration

-   You went to (or bookmarked) https://<churchname>.ministryplatform.cloud/batchmanager (the URL then auto-updates to the latest version) to ensure you always go to the most updated version of the BMT. *The saved URL should not have a version number in it*.
-   Click Try Again in the Scanner Not Ready dialog.
-   Confirm your scanning service is updated.
    -   Go to the scanning service directly using a web browser [https://127.0.0.1:1906/ScannerManagement/ping](https://127.0.0.1:1906/ScannerManagement/ping).
        -   You should see the current version returned in your web browser.
        -   If you get any warnings, add this URL as an exception in your anti-virus software or web browser.
    -   From the BMT, open a batch:
        -   Click Scan then Scanner Settings to see the installed version.
        -   Confirm that the installed version matches the current version.
            
            ![Image displaying the scanner settings dialog box with digital check selected from the scanning device drop-down list.](../../../assets/d23b09a7-e775-44b2-9ca3-fd21a5360be2.png)
            

## Other Considerations

-   Make sure no other application is attempting to use or talk to the scanner.
-   You might need to reboot for everything to reset.
-   If you used the scanner with other scanners in the past, you might need to remove driver(s) from previous scanners.
-   If used the scanner for scanning in the past, you might need to re-image the machine.

Related tasks  

-   [Install Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service)
-   [Configure the Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/configure-the-scanning-service)
-   [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks)

Related reference  

-   [Scanning Errors](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/scanning-errors)
-   [Canon Scanner Tips & Tricks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/canon-scanner-tips--tricks)

## Pages in this section

- [Scanning Errors](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/scanning-errors) — A list of common scanning errors and what they mean so your SPoC can submit the error to Support.
- [Canon Scanner Tips & Tricks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/canon-scanner-tips--tricks)
