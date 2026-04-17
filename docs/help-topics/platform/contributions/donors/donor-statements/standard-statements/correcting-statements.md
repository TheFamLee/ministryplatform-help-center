---
title: "Correcting Statements"
description: "This section examines correcting statements in the Platform, including scenarios that require you to unarchive a statement, and instructions to make those corrections."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/correcting-statements"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-statements/standard-statements/correcting-statements"
topic_type: "topicref"
topic_id: "concept-7438"
uuid: "dda1a6c2-1b2d-4794-be05-b5549799f154"
last_modified: "2026-03-03T22:41:39.486Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Statements"
  - "Standard Statements"
  - "Correcting Statements"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "This section explores donor statements in MinistryPlatform. Learn more about donor statements, qualifying donations, statement type, method, and frequency, and more."
  - "A brief overview of standard statements, including terminology you need to know."
  - "This section examines correcting statements in the Platform, including scenarios that require you to unarchive a statement, and instructions to make those corrections."
  - "PDF_printable"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Correcting Statements

> This section examines correcting statements in the Platform, including scenarios that require you to unarchive a statement, and instructions to make those corrections.

Sometimes you might need to correct a statement. This may require [unarchiving the statement](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements#task-4481), but this isn't required for all corrections. Only unarchive statements when absolutely necessary.

Related concepts  

-   [Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements)
-   [Statements Page](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statements-page)
-   [Standard Statement Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-reports)
-   [Standard Statement Routines & Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-routines--processes)
-   [Statement Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/statement-donors)
-   [Standard Statement Generator](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-generator)

Related tasks  

-   [Configure Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/configure-standard-statements)
-   [Archiving Standard Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/archiving-standard-statements)

Related reference  

-   [Accounting Company Standard Statement Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/accounting-company-standard-statement-settings)
-   [Standard Statement Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements/standard-statements/standard-statement-troubleshooting)

## Correct Donations Attributed to the Wrong Fund

This statement correction does not require you to unarchive the statement. For this example, Susan notices a donation was attributed to the general fund when she intended it to go towards the missions fund. She wants you to correct her statement.

1.  In the navigation menu, click Contributions > Donation Distributions.
2.  Select the donation distribution(s), and select the Current/Unsaved Selection view.
3.  From the Actions menu, select Assign.
4.  Select the Program checkbox, and select the appropriate program from the drop-down list.
    
    Select the missions program.
    
5.  Click Assign.
6.  Click OK.

The donation distribution's statement description will update to display the missions fund on the next nightly maintenance run.

## Create Separate Statements as of a Specific Date

This statement does not require to unarchive the statement. In this example, George and Martha got divorced after making donations as a couple. They have also made post-divorce donations. They requested separate statements as of a specific date.

1.  Place each donor in their own household. See the [Split Household Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/split-household-tool) to do this.
2.  Make sure the spouse(s) still attending your church as a Donor record. [Create one](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors), if needed.
3.  Update each donor statement type to Individual.
4.  Manually unassign donations that should not be on the shared statement. If there are only a few, you can unassign them on the [Donation record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations) itself or using the mass assign feature for a selection of donations.

Post-divorce donations will be unassigned with the next maintenance run. The shared statement will be preserved and new statements will be generated for each donor which contain donations made after the specified date.

## Correct Donations Attributed to Wrong Donors

You must unarchive the statement(s) to make this correction. For this example, Jack Jr. regularly donates to your church, but his donations were assigned to this dad, Jack Sr.

1.  Assign donations to the correct donor
    1.  In the navigation menu, click Contributions > Donations.
    2.  Select the checkbox next to the donation(s).
    3.  From the Actions menu, select Assign.
    4.  Select the Donor checkbox, and select the appropriate donor.
    5.  Select the Statement checkbox, and click ![a circle with an x in the middle](../../../../../../../assets/e12f4550-c3e6-11ee-be8e-02421039f189.png) to clear the field.
    6.  Click Assign.
    7.  Click OK.
2.  Unarchive both donor statements.
    1.  In the navigation menu, click Contributions > Statements.
    2.  Select the checkbox next to the appropriate statements.
    3.  From the Actions menu, select Assign.
    4.  In the Archival Information section, select the Archived checkbox.
    5.  Set Archived to No.
    6.  Click Assign
    7.  Click OK.

The next maintenance run will assign the appropriate donations to the appropriate statements and re-archive the statements.

## Correct Missing Donations

You must unarchive the statement(s) to make this correction. For this example, Lee made several donations during the year. When he checks his statement,he notices that some are missing. He wants you to update his statement to include the missing donations.

1.  In the navigation menu, click Contributions > Statements.
2.  Open the statement.
3.  On the General tab, click Edit Record.
4.  In the Archival Information section, set Archived to No.
5.  Click Save.

The next maintenance run will add eligible, corrected, and added donations and re-archive the statement.

## Remove a Duplicate Statement

You must unarchive the statement(s) to make this correction. In this example, Cara received two identical statements, but you don't want to delete the duplicate... just in case.

1.  Merge the duplicate contacts.
    1.  In the navigation menu, click Contacts.
    2.  Open the Contact record.
    3.  From the Tools menu, select Combine Contacts.
    4.  Review the records you want to combine.
    5.  Click Merge.
        
        This updates the Contact record field on the statements.
        
2.  Unarchive the statements.
    1.  In the navigation menu, click Contributions > Statements.
    2.  In the view drop-down list, select the Archived view.
    3.  Select the checkbox next to each of the identical statements.
    4.  From the Actions menu, select Assign.
    5.  In the Archival Information section, select the checkbox next to Archived.
    6.  Set Archived to No.
    7.  Click Assign.
    8.  Click OK.

The next maintenance run will distribute all donations to the remaining statement, remove the duplicate statement, and re-archive the remaining statement.

## Delete a Duplicate Statement

You must unarchive the statement(s) to make this correction. In this example, Cara received two identical statements, and you want to delete the duplicate statement.

1.  Merge duplicate contacts.
    1.  In the navigation menu, click Contacts.
    2.  Open the Contact record.
    3.  From the Tools menu, select Combine Contacts.
    4.  Review the records you want to combine.
    5.  Click Merge.
        
        This updates the Contact Record field on the statements.
        
2.  Delete the duplicate statement.
    1.  In the navigation menu, click Contributions > Statements.
    2.  Select the checkbox next to the duplicate statement.
    3.  From the Actions menu, select Delete.
    4.  Select the Delete All button(s) for any dependent records.
        
        Remember: You'll need to go to the dependent records' page to delete the information there. In this example, you'd go to the Donations page, select the donations from the duplicate record, and delete those donations.
        
    5.  Click Delete.
    6.  Click OK.
3.  Unarchive the remaining statement.
    1.  In the navigation menu, click Contributions > Statements.
    2.  In the view drop-down list, select the Archived view.
    3.  Click to open the statement.
    4.  In the General tab, click Edit Record.
    5.  Under the Archival Information section, set Archived to No.
    6.  Click Save.

The next maintenance run will correctly allocate the donations and re-archive the statement.

Note: If the statement type varies between the donor and the remaining statement, MinistryPlatform creates a new unarchived statement rather than merging donations into the existing statement.

## Create Separate Statements for the Same Household

You must unarchive the statement(s) to make this correction. You might perform this action when a child or spouse requests a separate statement. For example, Connor is 19 and a minor child in his household. He donated to your church's building fund and would like his own statement for his tax records.

1.  Update the statement type.
    1.  In the navigation menu, click Contributions > Donors.
    2.  Open the Donor record.
    3.  In the General tab, click Edit Record.
    4.  Set Stmt Type to Individual.
    5.  Click Save.
2.  Unarchive the joint statement.
    1.  In the navigation menu, click Contributions > Statements.
    2.  Open the joint statement.
    3.  In the General tab, click Edit Record.
    4.  In the Archival Information section, set Archived to No.
    5.  Click Save.

The next maintenance run will create new, separate statements and re-archive the statement.

## Create Shared Statements

You must unarchive the statement(s) to make this correction. You might perform this action when a spouse or donor requests a shared statement. In this example, Phil and Carol are married. They each receive their own statements, but they would prefer a joint statement that reflects their household contributions.

1.  Confirm that each donor is in the same household.
2.  Update the donor statement types.
    1.  In the navigation menu, click Contributions > Donors.
    2.  Open the Donor record.
    3.  In the General tab, click Edit Record.
    4.  Set Stmt Type to Family.
    5.  Click Save.
    6.  Repeat this process for the other family member(s).
3.  Unarchive the statement.
    1.  In the navigation menu, click Contributions > Statements.
    2.  Select the checkbox next to the appropriate statements.
    3.  From the Actions menu, select Assign.
    4.  In the Archival Information section, select the Archived checkbox.
    5.  Set Archived to No.
    6.  Click Assign.
    7.  Click OK.

The next maintenance run will create a new, combined statement, remove the empty statement, and re-archive the statement.

Note: If you only updated one donor's statement type to Family, donors will be merged into the existing family statement when you unarchive the statement.
