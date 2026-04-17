---
title: "Configure Settings for the Giving Unit Summary"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/giving-unit-summary/configure-settings-for-the-giving-unit-summary"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/giving-unit-summary/configure-settings-for-the-giving-unit-summary"
topic_type: "topicref"
topic_id: "task-2577"
uuid: "c6a52470-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:50.830Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Giving Unit Summary"
  - "Configure Settings for the Giving Unit Summary"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "Learn more about the Giving Unit Summary page, including goals, eligibility, soft credit donations, and more."
  - "Configure Settings for the Giving Unit Summary"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configure Settings for the Giving Unit Summary

Review and, if needed, adjust the date and months for comparison and the included statement headers.

1.  In the navigation menu, click Administration > Configuration Settings.
2.  Open the following configuration settings:
    1.  Open the SERVICES, GivingUnitSummaryComparisonDate configuration setting.
    2.  Click Edit Record.
    3.  Enter the date that the two comparison month ranges will compare against. By default, it is set to 03/1/2020. Ensure this is a date in valid date format (MM/DD/YYYY).
    4.  Click Save.
    5.  Open the SERVICES, GivingUnitSummaryComparisonMonths configuration setting.
    6.  Click Edit Record.
    7.  Enter how many months will be in scope for the period prior to and after the comparison date.
    8.  Click Save.
3.  In the navigation menu, click Administration > Configuration Lists.
4.  Open the SERVICES, GivingUnitSummaryStatementHeaderID configuration list.
5.  Click Edit Record.
    -   Set this value to the statement header ID (not the statement header sort number) of the statement header you want in scope.
    -   Set it to zero to include all.
    -   Copy the configuration value to include multiple statement headers.
6.  Click Save.
