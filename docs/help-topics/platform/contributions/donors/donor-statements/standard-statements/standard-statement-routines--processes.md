---
title: "Standard Statement Routines & Processes"
description: "An overview of the Statement Maintenance routine and Statement Maintenance process that impact standard statements."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes"
topic_type: "topicref"
topic_id: "concept-1655"
uuid: "ef46e800-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:30.450Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Statements"
  - "Standard Statements"
  - "Standard Statement Routines & Processes"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "This section explores donor statements in MinistryPlatform. Learn more about donor statements, qualifying donations, statement type, method, and frequency, and more."
  - "A brief overview of standard statements, including terminology you need to know."
  - "An overview of the Statement Maintenance routine and Statement Maintenance process that impact standard statements."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Standard Statement Routines & Processes

> An overview of the Statement Maintenance routine and Statement Maintenance process that impact standard statements.

It's important for statements to be correct when you generate them — be that quarterly, annually, or randomly. A nightly routine and an on-the-fly process ensure your donor statements are accurate no matter when you generate them.

## Routine

Current, unarchived statements are managed nightly by the Statement Maintenance routine manages statements on a nigh. This nightly routine does the following:

-   It associates donations with the correct statement once batched. The Statement field on the Donations page makes this possible.
-   It populates the statement description on donation distributions based on the program, event, or pledge:
    -   The Statement Description cannot be blank and defaults to the program.
    -   If the Target Event field is populated, then that value is used instead of the Program.
    -   If the [Pledge Campaign]: Donor field is populated and the pledge donor is different from the donation donor, then that value is used instead of the program or target event.
    -   If the donation's Payment Type ID is set to 6 or Omit Amount On Statement is set to 1, then the Notes field is used on the donation distribution, and the routine adds one of the following:
        -   The Pledge Campaign Nickname (if there is one)
        -   The Event Title (if there is one)
        -   The Program Statement Title (if there is one)
-   It associates donors with the correct statement.
-   It updates the salutation as needed. For example, if there is a new head of household, if a head of household is removed, if there are name changes to heads of household, or if there are changes to the accounting company's Formal Salutation field.
-   It indicates the date and time the statement changed.
-   It updates the statement file on the record.
-   It creates a household, if the donating contact is not already in one.

The Statement Maintenance routine scrutinizes anything connected to an unarchived statement in case something in the database changed and made an item no longer relevant to that statement. For example, if someone is removed from a household, they will no longer be listed on the unarchived statement. There's a very long list of things that can impact whether and how items display on a statement:

1.  Archive appropriate statements.
2.  Remove donors who are no longer associated with the statement.
3.  Remove donations that are no longer associated with the statement, batch, current year, and so on.
4.  Remove mail contact, spouse contact, and mail name when appropriate.
5.  Update salutation.
6.  Remove the donation distributions statement description if changes have happened to the statement since the last review.
7.  Address multiple statements where neither is archived by deleting the second one.
8.  Delete multiple instances of a donor on one statement.
9.  Delete completely orphan statements, if the parameter is set to Yes.
10.  Clean-up.

## Process

The Statement Maintenance routine runs nightly. But you can accomplish the same thing at any time by updating any (or all!) of these fields on the Accounting Company record:

-   Statement Cutoff Date
-   Formal Salutation
-   Standard Statement

So when should you execute the process instead of waiting for the nightly routine? While you probably won't use the process often, you should it when:

-   The statement cutoff date is changed to an earlier date. In this case, all donations before that date are disassociated with the statement.
-   The statement cutoff date is changed to a later date. New donations might be associated with the statement.
-   The formal salutation is changed. The salutation on each statement would need to be refreshed to reflect this decision.

This default Statement Maintenance Required process is installed at deployment.

Note: If there are multiple statements and neither is archived, the second statement will be deleted. The statement assignment routine will then assign these donations to the correct statement.

Related concepts  

-   [Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)
-   [Statements Page](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statements-page)
-   [Standard Statement Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-reports)
-   [Statement Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statement-donors)
-   [Standard Statement Generator](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-generator)

Related tasks  

-   [Configure Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/configure-standard-statements)
-   [Archiving Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements)
-   [Correcting Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/correcting-statements)

Related reference  

-   [Accounting Company Standard Statement Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/accounting-company-standard-statement-settings)
-   [Standard Statement Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-troubleshooting)
