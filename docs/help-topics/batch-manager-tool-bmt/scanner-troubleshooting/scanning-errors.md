---
title: "Scanning Errors"
description: "A list of common scanning errors and what they mean so your SPoC can submit the error to Support."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/scanning-errors"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/scanner-troubleshooting/scanning-errors"
topic_type: "topicref"
topic_id: "concept-9566"
uuid: "21207120-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:14.344Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Scanner Troubleshooting"
  - "Scanning Errors"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Troubleshoot scanning-related issues, including issues with hardware, software, scanner configuration, and more."
  - "A list of common scanning errors and what they mean so your SPoC can submit the error to Support."
  - "Equipment"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Scanning Errors

> A list of common scanning errors and what they mean so your SPoC can submit the error to Support.

Important: To install the Batch Manager Scanning Service, you must be logged in to your workstation as a local administrator. You do not have to be a local administrator to use the scanning service to scan checks from the Batch Manager Tool.

If you get an error during scanning, click Show Details on the error message and take a screenshot or copy the error details. Then, ask a SPoC to submit a support case with the error details.

The following are common errors with simple solutions.

## Scanner Not Connected

This error means that you installed the scanning service but you haven't connected the device to your machine.

## Wrong Device Selected

This error means that you installed the scanning service but the device selected in the Scan Settings doesn't match the connected device. For example, you selected "Canon", but you use "Digital Check".

## Unable to Load DDL

If you have a Canon CR25 or CR55 and receive a DDL missing file error, please also install the CR80 driver. This provides the missing file and resolves the error. Canon updated their API to require this file, but they did not update lower model drivers to include it.

## SCNMICRFunction

If you have an Epson scanner and receive this error, uninstall any Epson drivers previously installed and install the latest applicable Epson driver. This error indicates the use of a beta version driver.

## Blank Area Above Check Image

If scanned images start scanning at a different size with blank space above the check, your second scanner is picking something up at the top and grabbing a larger image than the check or envelope. Most likely, something got on the top roller and/or on the camera lens and the scanner thinks something is there that is not. Try cleaning the scanner (taking it apart, wiping down rollers, spraying with canned air, and so on) and that should resolve it.

Related tasks  

-   [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks)

Related reference  

-   [Scanner Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting)
