---
title: "Standard Statement Generator"
description: "Information on generating standard statements as PDFs, including setting the Statement Generator webhook and how to manually trigger it."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-generator"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-generator"
topic_type: "topicref"
topic_id: "concept-4289"
uuid: "efdd5ba0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:39.869Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Statements"
  - "Standard Statements"
  - "Standard Statement Generator"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "This section explores donor statements in MinistryPlatform. Learn more about donor statements, qualifying donations, statement type, method, and frequency, and more."
  - "A brief overview of standard statements, including terminology you need to know."
  - "Information on generating standard statements as PDFs, including setting the Statement Generator webhook and how to manually trigger it."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Standard Statement Generator

> Information on generating standard statements as PDFs, including setting the Statement Generator webhook and how to manually trigger it.

When a donor accesses the [My Contribution Statements Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/my-contribution-statements/configuring-my-contribution-statements), they can save a PDF of their statement. Where do those statements come from? Standard statements are generated as PDFs and attached to the Statement record automatically through a [webhook](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/call-a-webhook)! The webhook looks to see if a PDF file is attached, and if it's not, the webhook adds one. The webhook will add PDFs going back four years.

![Screenshot showing a Statement record with the contribution statement PDF attached under Files](../../../../../../../assets/917b8b78-5f09-47ef-a265-61f9c160af92.png)

For all of this to work, the Statement Generator webhook must be set to Active. Your coach will take care of that when setting you up for standard statements!

Some other things to keep in mind:

-   The webhook is available in your system at deployment.
-   The nightly [Statement Maintenance Routine](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes) creates webhook invocations when someone changes a statement or an associated Statement record (for example, a new donation).
-   Don't want to sleep on it? Update the Last Change by Routine field on a Statement record to manually trigger the webhook. When triggered, webhooks do not require submission.
-   All of the configuration for donor standard statement applies. It's the same report, just saved and attached as a PDF.

Important: Do you need all of your statements regenerated? Reach out to [Support](https://account.acst.com) for help.

Related concepts  

-   [Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)
-   [Statements Page](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statements-page)
-   [Standard Statement Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-reports)
-   [Standard Statement Routines & Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes)
-   [Statement Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statement-donors)

Related tasks  

-   [Configure Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/configure-standard-statements)
-   [Archiving Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements)
-   [Correcting Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/correcting-statements)

Related reference  

-   [Accounting Company Standard Statement Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/accounting-company-standard-statement-settings)
-   [Standard Statement Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-troubleshooting)
