---
title: "ACS Export"
description: "This section examines how to export deposits through ACS."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits/acs-export"
section: "help-topics"
slug: "help-topics/platform/contributions/deposits/exporting-deposits/acs-export"
topic_type: "topicref"
topic_id: "concept-5158"
uuid: "cb61c220-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:55.541Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Deposits"
  - "Exporting Deposits"
  - "ACS Export"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses deposits in the Platform, including instructions to create, export, unprocess, and more."
  - "This section covers how to export deposits from MinistryPlatform to several different accounting systems, including ShelbyNext, Shelby v5, Intacct, Financial Edge, ACS, and more."
  - "This section examines how to export deposits through ACS."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# ACS Export

> This section examines how to export deposits through ACS.

You can add a report and custom fields to your MinistryPlatform system so you can create a file that creates debits and credits for ACS journal entries.

If you want this functionality added to your system, a SPoC can contact [Support](https://account.acst.com) and request this as a Professional Services project.

## Initial Setup

After you add ACS to your system, a SPoC must complete some initial setup for it to work. If you add a new program, bank, or congregation in the future, you must repeat this process for new additions.

1.  In the navigation menu, click Lookup Values > Banks.
2.  Complete the account number field. You must have at least one bank set up. The account number must be formatted as 1=one (accounting company in ACS), a dash, and a five-digit account number (#-#####).
3.  Optional: Complete the ACS source field.
4.  In the navigation menu, click Church Structure > Programs.
5.  Complete the account number field for all programs. The account number must be formatted as 1=one (accounting company in ACS), a dash, and a five-digit account number (#-#####).

Once you complete these fields, you can test your setup as follows:

-   MinistryPlatform creates a CSV file that you can use as many times as you need to load in ACS if it doesn't work the first time. If you are familiar with ACS and what information the file needs, you can view the file to verify it before importing to ACS.
-   We do not recommend testing with a deposit that's already been exported and used in your legacy or current financial system.

## Export Deposits to ACS

1.  In the navigation menu, click Contributions > Deposits.
2.  Make sure you have no records selected on the Deposits page.
3.  Change your view to Ready to Export.
4.  Select all the deposits in the view, and change your selection drop-down to Current/Unsaved Selection to confirm your selection.
5.  Optional: Run any preliminary reports for this selection of deposits.
6.  From the Reports menu, select Selected Deposit - Export Preview ACS.
    1.  Select the bank account.
    2.  Click View Report.
    3.  Review the report.
    4.  If the report is correct, click the Prepare Export link in the report.
    5.  Export the results to a CSV.
7.  Import into ACS.
