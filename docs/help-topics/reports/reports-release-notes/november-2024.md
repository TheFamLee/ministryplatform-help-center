---
title: "November 2024"
description: "We have a few big enhancements in this release, including QCDs on statements, a new Selected Campaign Fulfillment report, some new report parameters, and removing global filters for our Catholic instances, as well as several improvements."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/reports/reports-release-notes/november-2024"
section: "help-topics"
slug: "help-topics/reports/reports-release-notes/november-2024"
topic_type: "topichead"
topic_id: "concept-956"
uuid: "df1eda53-1e9c-46f3-8559-0e2d6a206041"
last_modified: "2026-03-03T22:42:21.788Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Reports"
  - "Reports Release Notes"
  - "November 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "A brief overview of reports in MinistryPlatform."
  - "Reports Release Notes"
  - "We have a few big enhancements in this release, including QCDs on statements, a new Selected Campaign Fulfillment report, some new report parameters, and removing global filters for our Catholic instances, as well as several improvements."
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform Reports Routines Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# November 2024

> We have a few big enhancements in this release, including QCDs on statements, a new Selected Campaign Fulfillment report, some new report parameters, and removing global filters for our Catholic instances, as well as several improvements.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Qualified Charitable Distribution (QCDs)

-   You can now display [QCDs](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/managing-donations/qualified-charitable-distributions) as nondeductible gifts on statements like the [Donor Standard Statement](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)!
-   A qualified charitable distribution (QCD) is a distribution made from an individual retirement arrangement (IRA) to the church. To qualify, the donor must:
    -   Be at least 70½ years of age.
    -   Have the same type of acknowledgment of their contribution that they need to claim a deduction for a charitable contribution.
-   If you meet all the requirements, a QCD is nontaxable and you can't claim a charitable contribution deduction for a QCD.
-   Like any other donation, QCDs can have distributions, reduce pledges, be included in batches, and more.
-   This will help donors attest that they gave QCDs from their IRA and ensure they are not taxed on the IRA distributions. Help your members help you!

## Reports

-   \*NEW\* Introducing the [Selected Campaign Fulfillment Report](https://help.acst.com/en/ministryplatform/help-topics/reports/contributions-reports)! This report provides you a more complete picture of the amounts you can expect to receive in total over the life of a pledge campaign and compare those amounts to amounts you've received to date. Now you can better understand your projected income from a recurring gift and report on that alongside projected income from your pledges so you can see where churches stand with their campaign goals.
-   \*ENHANCEMENT\* We added a new report parameter for write offs to several reports! Now you can include write offs within your report totals. Need to adjust the amount someone owes for a pledge and see the adjusted amounts in your reports? Use the new write offs parameter so you can see the new amount someone owes for their pledge *and* what happened to the original amount. We've added the write offs parameter to the following reports:
    -   [Campaign Pledge Dashboard](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports)
    -   [Campaign Pledge List](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports)
    -   [Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)
    -   [Selected Campaign Donor Summary](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-reporting)
    -   [Selected Campaign Donor Summary Export](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-reporting)
    -   [Selected Campaign Comparison](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-reporting)
    -   [Selected Contact Pledges](https://help.acst.com/en/ministryplatform/help-topics/reports/contact-reports)
    -   Selected Goal Status Summary
-   \*ENHANCEMENT\* Our Catholic customers will see a new Parish Credited filter for the [Campaign Pledge List Report](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports). When you select the appropriate parish from the Parish Credited filter, you can see a list of pledges for the parish the pledge and donation are credited to. And don't worry, you can also see pledges without a credited parish - just select the Parish Credited Unknown option. Need to see both? Simply select Include All from the drop-down list.
-   \*ENHANCEMENT\* In Catholic instances, we added a way to create a report that displays the details of who pledged to a campaign for a specific parish using the [Campaign Pledge List Report](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports)! Under the report name, simply add the name of the parish associated with the program(s) for the pledge campaign. You can run the report for more than one parish at a time. This will help you understand which campaigns your members are donating to - and which campaigns they feel strongly about!
-   Fixed an issue where [Donor Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements) included donations that hadn't been batched or finalized. Now MinistryPlatform will remove the Statement ID from any donations currently assigned to an unarchived statement, if they've been added to a batch that hasn't been finalized. But don't worry - the donation will be reassigned to a statement through the stored procedure once you finalize the batch it's in.
-   Fixed an issue where the [SMS Usage Report](https://help.acst.com/en/ministryplatform/help-topics/reports/communication-reports/run-the-sms-usage-report) allowed for more than a two-digit decimal for the money datatype. It wouldn't really make sense to charge someone for .006 cents per message, right?
-   Fixed an issue where the [Selected Donation Letter](https://help.acst.com/en/ministryplatform/help-topics/reports-routines-and-notifications/reports/alphabetical-list-of-reports#s-0) Soft Credit Report returned blank pages when you selected Soft Credit Donor from the Group by parameter.
-   Fixed an issue where the [Selected Labels - 1 per Family Report](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports) labels weren't aligned properly when you would export to Microsoft Word. No more wasted labels!
-   Fixed an issue where the [Selected Campaign Donor Summary Export Report](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-reporting) the Address Line 2 field didn't include any data. Now the data should display when you run this report, which is helpful for things like mail merges.
-   Fixed an issue where the [Campaign Dashboard Report](https://help.acst.com/en/ministryplatform/help-topics/reports/contributions-reports) took a long time to load or timed out when you selected all or many campaigns for the report.

## Notifications

-   Fixed an issue where the [Event Registrant Message Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-registrant-message-notification) wouldn't send to the listed contact email if there were field names in the notes field.
-   Fixed an issue where the [Selected Sacrament Notification](https://help.acst.com/en/ministryplatform/help-topics/reports/sacramental-reports/selected-sacrament-notification-letter) displayed the date a person received a sacrament in YYYY/MM/DD format. It will now display in the American standard MM/DD/YYYY format.
-   Fixed an issue where the [User Task Notification's](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/user-task-notification) Complete button didn't display properly on mobile devices.

## Catholic Sacrament Reports

Note: These enhancements are available in Catholic instances only. But, we know that other denominations track sacraments and may need exports and certificates. If that's you, please let us know how we can serve your needs by entering your feedback on the [Idea Board](https://customer.ministryplatform.com/idea).

-   \*ENHANCEMENT\* We're removing global filters from the [Selected Sacrament Certificate Report](https://help.acst.com/en/ministryplatform/help-topics/reports/sacramental-reports/selected-sacrament-certificates)! Now you can run the report for your parishioners, no matter where they complete their sacraments.
-   Fixed an issue where baptism, confirmation, and marriage reports for the [Selected Sacrament Export Report](https://help.acst.com/en/ministryplatform/help-topics/reports/sacramental-reports/selected-sacrament-export) didn't include household address fields on the report. Now you'll have all the information you need right where you need it!
-   Fixed an issue where the [Selected Sacrament Export Report](https://help.acst.com/en/ministryplatform/help-topics/reports/sacramental-reports/selected-sacrament-export) displayed the date a person received a sacrament in YYYY/MM/DD format. It will now display in the American standard MM/DD/YYYY format.
