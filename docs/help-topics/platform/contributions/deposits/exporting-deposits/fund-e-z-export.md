---
title: "Fund E-Z Export"
description: "This section examines how to export deposits through Fund E-Z."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits/fund-e-z-export"
section: "help-topics"
slug: "help-topics/platform/contributions/deposits/exporting-deposits/fund-e-z-export"
topic_type: "topicref"
topic_id: "concept-7510"
uuid: "d6b33ff0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:42.001Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Deposits"
  - "Exporting Deposits"
  - "Fund E-Z Export"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses deposits in the Platform, including instructions to create, export, unprocess, and more."
  - "This section covers how to export deposits from MinistryPlatform to several different accounting systems, including ShelbyNext, Shelby v5, Intacct, Financial Edge, ACS, and more."
  - "This section examines how to export deposits through Fund E-Z."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Fund E-Z Export

> This section examines how to export deposits through Fund E-Z.

You can add a report and custom fields to your MinistryPlatform system so you can create a file that creates debits and credits for Fund E-Z journal entries.

If you want this functionality added to your system, a SPoC can contact [Support](https://account.acst.com) and request this as a Professional Services project.

## Initial Setup

-   A SPoC must complete some initial setup for this.

If a new Program or Bank is added in the future, this process must be repeated for the new additions.

1.  In the navigation menu, click Lookup Values > Banks.
2.  Add the account number field.
3.  In the navigation menu, click Church Structure > Programs.
4.  Add the FundEZ Fund, FundEZ Dept, and FundEZ Subaccount fields.
5.  In the navigation menu, click Events.
6.  Add the project code field on any necessary events.

Once you enter information into these fields, you can test your setup as follows:

-   MinistryPlatform creates a CSV file that you can use as many times as necessary to load in Fund E-Z if it doesn't work the first time. If you are familiar with Fund E-Z and what information the file needs, you can view the file to verify it before importing to Fund E-Z.
-   We do not recommend testing with a deposit that's already been exported and used in your legacy or current financial system.

## Export Deposits to Fund E-Z

1.  In the navigation menu, click Contributions > Deposits.
2.  Make sure you have no records selected on the Deposits page.
3.  Change your view to Ready to Export.
4.  Select all the deposits in the view, and change your selection drop-down to Current/Unsaved Selection to confirm your selection.
5.  Optional: Run any preliminary reports for this selection of deposits.
6.  From the Reports menu, select Selected Deposit Fund E-Z Export.
    1.  Select the bank account.
    2.  Click View Report.
    3.  Review the report.
    4.  If the report is correct, click the Prepare Export link in the report.
    5.  Export the results to a CSV.
7.  Import into Fund E-Z.
