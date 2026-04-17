---
title: "Archiving Standard Statements"
description: "Learn about archiving standard statements, including how to automatically archive statements, manually archive statements, and correcting statements."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements"
topic_type: "topicref"
topic_id: "concept-1025"
uuid: "ee76edd0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:38.252Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Statements"
  - "Standard Statements"
  - "Archiving Standard Statements"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "This section explores donor statements in MinistryPlatform. Learn more about donor statements, qualifying donations, statement type, method, and frequency, and more."
  - "A brief overview of standard statements, including terminology you need to know."
  - "Learn about archiving standard statements, including how to automatically archive statements, manually archive statements, and correcting statements."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Archiving Standard Statements

> Learn about archiving standard statements, including how to automatically archive statements, manually archive statements, and correcting statements.

It's essential to keep accurate historical donor statements to track your and your donor's records. But sometimes data changes affect a past statement. For example, if someone changes household (ages out, divorced, deceased), they would no longer display on the historical statements, even though they were part of the donor household at the time. Archiving statements addresses this and ensures statements are historically accurate.

Archiving locks in the statement's content and prevents it from being updated by the nightly routine and process. During archival, the statement's Pledge Campaign and Alternate Pledge campaign fields may be set:

-   If the statement is for current year, the fields will be set and override existing values.
-   If the statement is for the previous year, the fields will be set if empty. Existing values will not be overridden.
-   If the statement is for prior to the current or previous year, the fields will not set.

So just how do you make all this archiving happen?

Related concepts  

-   [Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)
-   [Statements Page](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statements-page)
-   [Standard Statement Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-reports)
-   [Standard Statement Routines & Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes)
-   [Statement Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statement-donors)
-   [Standard Statement Generator](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-generator)

Related tasks  

-   [Configure Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/configure-standard-statements)
-   [Correcting Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/correcting-statements)

Related reference  

-   [Accounting Company Standard Statement Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/accounting-company-standard-statement-settings)
-   [Standard Statement Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-troubleshooting)

## Automatically Archive a Statement

Statements archive automatically for the previous year on the date indicated in the accounting company's Archive Day of Year field. Just set it and forget it!

Note: You can't add donors and donations to a statement after it is archived. But you can correct an inaccurate statement.

1.  In the navigation menu, click Church Structure > Accounting Companies.
2.  Open the accounting company.
3.  Click Edit Record.
4.  Under the Standard Statement Settings section, enter the day of the year you want your statements to automatically archive in the Archive Day of Year field.
    
    Tip: The Archive Day of the Year is the day of the year when the previous year statements will be automatically archived. You'll need to select a number between 46 (February 15) and 121 (April 30 - except leap year!). The default is 46.
    
5.  Click Save.

## Manually Archive Statements

You can manually archive statements individually or using the mass assign feature.

Archive a Statement:

1.  In the navigation menu, click Contributions > Statements.
2.  In the view drop-down list, select Not Archived.
3.  Click to open the statement.
4.  In the General tab, click Edit Record.
5.  Under the Archival Information section, set Archived to Yes.
6.  Click Save.

Mass Archive Statements:

7.  In the navigation menu, click Contributions > Statements.
8.  In the view drop-down list, select Not Archived.
9.  Select the checkbox next to the statements you want to manually archive.
10.  From the Actions menu, select Assign.
11.  Under the Archival Information section, select the checkbox next to Archived and set Archived to Yes.
12.  Click Assign.
13.  Click OK.

## Unarchive a Statement

Sometimes you may need to unarchive a statement to make a correction.

CAUTION: Only unarchive statements when absolutely necessary.

1.  In the navigation menu, click Contributions > Statements.
2.  In the view drop-down list, select the Archived view.
3.  Open the statement.
4.  In the General tab, click Edit Record.
5.  Under the Archival Information section, set Archived to No.
6.  Click Save.

Once you make your corrections, don't forget to return to the statement and set Archived back to Yes.
