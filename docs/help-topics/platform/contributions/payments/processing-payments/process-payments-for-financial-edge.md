---
title: "Process Payments for Financial Edge"
description: "Learn more about processing payments for Financial Edge, including initial setup and processing payments greater than zero dollars."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/processing-payments/process-payments-for-financial-edge"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/processing-payments/process-payments-for-financial-edge"
topic_type: "topichead"
topic_id: "concept-6809"
uuid: "f2cfe7b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:43.310Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Processing Payments"
  - "Process Payments for Financial Edge"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses what you need to know about payments in the Platform, including initial setup, fields you'll encounter and what they mean, how to add, process, and reverse payments, and more."
  - "Processing Payments"
  - "Learn more about processing payments for Financial Edge, including initial setup and processing payments greater than zero dollars."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Process Payments for Financial Edge

> Learn more about processing payments for Financial Edge, including initial setup and processing payments greater than zero dollars.

Payments are processed directly on the Payments page. To create a file that contains debits and credits for journal entry import into Financial Edge, a report can be added to your system on the Payments page.

Note: You must have this report and a few custom fields installed. If you want this functionality added to your system, a SPoC can contact [Support](https://account.acst.com) and request this as a Professional Services project.

## Initial Setup

Complete the following one-time configuration for programs, bank accounts, or journal reference prefixes. Repeat if new values are created in the future:

-   Add banks to Lookup Values > Banks using general ledger account numbers.
-   Add journal ref prefixes to Lookup Values > Journal Ref Pre.
-   Enter the BB account number information on all Event records.
-   Enter the BB account information on all Program records. The following are new fields:
    -   BB Account Number Project ID
    -   BB Contra Income Account
    -   BB Liability Account
    -   BB Liability Account Project ID
-   Update the following configuration settings, if needed: ShelbyGlobafileID and SSRS, DefaultAccountingProject.
-   If you'd like to test your setup:
    -   MinistryPlatform creates a CSV file that you can use as many times as necessary to load in Financial Edge if it doesn't work the first time. If you are familiar with Financial Edge and what information the file needs, you can look at the file to verify it before importing to Financial Edge.
    -   We do not recommend testing with payments that have already been exported and used in your legacy or current financial system.

Related concepts  

-   [Financial Edge Export](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits/financial-edge-export)

## Process Payments Greater than Zero Dollars - Export to Shelby Report

Payments greater than zero dollars must reflect in your accounting system as deposits that match what displays on your bank statement at the end of the month. The following steps assume you are only processing payments that settled as a deposit together.

1.  Get the appropriate gateway report from your Authorize.net account reflecting the payments that settled in the deposit.
2.  In the navigation menu, click Products & Payments > Payments.
3.  Select one or more payments that are part of the same merchant batch.
4.  Change your selection to Current/Unsaved Selection.
5.  From the Reports menu, select Process Selected Payments to Financial Edge.
6.  Enter a value for merchant batch consistent with your gateway report.
7.  Select a bank account.
8.  Select the journal reference prefix.
9.  Click View Report.
10.  Confirm that the total of the selected payments matches what you expect from your gateway report.
11.  Click the Export link.
12.  Export the results to CSV.
13.  Import them into Financial Edge.
14.  From your selection, click Assign and mark all payments as processed so that these payments no longer display in the Not Processed view on the Payments page.
