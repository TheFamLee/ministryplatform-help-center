---
title: "Donations & Pledges Import Tool"
description: "Learn more about the Donations and Pledges Import tool, including instructions to import pledges and donations, file fields and their definitions, and how to download import errors from the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/donations--pledges-import-tool"
section: "help-topics"
slug: "help-topics/tools/donations--pledges-import-tool"
topic_type: "topicref"
topic_id: "concept-3554"
uuid: "de01675e-fb17-4de3-aa4b-a4d2ecdc7205"
last_modified: "2026-03-03T22:42:08.551Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Donations & Pledges Import Tool"
keywords:
  - "tool"
  - "tools"
  - "donations and pledges import"
  - "import"
  - "donation"
  - "pledge"
  - "import file"
  - "import error"
  - "file error"
  - "contribution"
  - "video"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Donations & Pledges Import Tool

> Learn more about the Donations and Pledges Import tool, including instructions to import pledges and donations, file fields and their definitions, and how to download import errors from the tool.

Note: This tool does not create donor records, campaigns, or programs.

Note: This tool is not available on mobile.

If you use a third-party service, you may receive a CSV file of your donations or pledges. Now you can import those items to track them in MinistryPlatform to save you time and improve accuracy.

Use the Donations and Pledges Import tool to import a CSV file of pledges or donations into MinistryPlatform, map those file fields to existing records in the Platform, and save and reuse that mapping as a template for future imports.

With the Donations and Pledges Import tool, you can:

-   Specify whether you import pledges or donations.
-   Select the appropriate congregation or parish.
-   Create a new import template or use an existing one.
-   Create a new batch or select an existing batch.
-   Specify how to match programs and donor records.
-   Review what you import before you create any records.

[Watch on Vimeo](https://vimeo.com/949303548)

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Import Pledges and Donations

Import a file of pledges or donations into MinistryPlatform, map file fields to existing MinistryPlatform records, and save and reuse that mapping as a template for future imports.

-   The file you want to import must be a CSV file, and it must have column headers.

If you use a third-party service, you may receive a CSV file of your donations or pledges. Now you can import those items to track them in MinistryPlatform to save you time and accuracy.

1.  In the navigation menu, go to Contributions > Pledges or go to Contributions > Donations.
2.  Click Tools, then click Donations and Pledges Import.
3.  Make your selections. If you import donations:
    1.  For the Type field, select Donations.
    2.  For the Congregation/Parish field, select the congregation or parish you're importing the donations to.
    3.  For the Template field, either select the import template from the drop-down list, or create a new import template when you upload this import file.
    4.  For the Batch Type field, select the batch type. You can select a pre-existing batch from the Batches drop-down list.
    5.  For the Donation Date field, click the calendar icon to select the donation date.
    6.  In the File field, click Select File to choose the file you want to import. It must be a CSV file.
    7.  In the Match Programs To field, select the program for the donations from the program ID, program name, or account number.
    8.  In the Match Donor Record To field, use the drop-down list to select the field you want to match the donor record to.
4.  Make your selections. If you import pledges:
    1.  In the Type field, select Pledges.
    2.  In the Congregation/Parish field, select the congregation or parish you're importing the pledges to.
    3.  In the Template field, either select the import template from the drop-down list, or create a new import template when you upload this import file.
    4.  In the File field, click Select File to choose the file you want to import. It must be a CSV file.
    5.  In the Apply to Active Campaign field, select the active campaign you want to import these pledges to.
    6.  In the Match Donor Record To field, use the drop-down list to select the field you want to match the donor record to.
5.  Click Next.
6.  Map your import field fields to the field you want it to match in MinistryPlatform and set any default values, if applicable.
    
    -   If you selected an import template, the fields defined in that template display here for you to review. You can edit these mappings. Any changes you make here do NOT overwrite the existing fields in the import template.
    -   If you selected to create a new import template, you must map the import file columns to the fields you want them to match in MinistryPlatform.
    
7.  Click Next.
    
    The tool analyzes your data and attempts to match fields accordingly. If it can't match any records, an error message displays with the number of rows that it can't import.
    
8.  Review your results and click Finish.
    
    When all your fields match, a success message displays at the top of the tool that reads "All records were created successfully".
    
9.  Click Close to close the tool.

If you imported pledges, the tool creates a pledge record for each row in the import file. Your imported pledges display on the Pledges page.

If you imported donations, the tool creates a donation record for each row in the import file. It also creates and associates a donation distribution record for each donation. This includes the gift amount, the program it's associated with, and the donation source, if applicable. Your imported donations display in the Batches page, and you need to finalize that batch.

If you imported donations and selected to create a new batch record, the following occurs:

-   The batch automatically associates with the congregation or parish you selected.
-   The Setup Date field for this batch automatically sets to the donation date you selected.
-   The Batch Entry Type field for this batch automatically sets to Third-Party Import.
-   The tool automatically calculates the batch total and item count and displays them on the batch record based on the donation records you imported.

If you selected to create a new import template, this template automatically associates with the congregation or parish you selected.

## Import File Fields

A reference sheet of the selections you can make and what they mean when you use the Donations and Pledges Import tool.

Fields vary depending on the import type you select.

Import Type

This determines whether you're importing donations or pledges. This field defaults based on the page from which you launch the tool. For example, if you launch the tool from the Pledges page, the tool defaults this field to select Pledges.

Congregation/Parish

This drop-down list only displays active congregations or parishes, or those without an end date on a past date. Also, this field only displays congregations or parishes that the individual using the tool can access, based on their permissions granted in the global filter.

This field:

-   Filters the Import Templates, Batches, and Pledge Campaigns drop-down lists.
    -   These drop-down lists only display items associated with the congregation or parish you selected OR items that aren't associated with any specific congregation or parish.
-   Limits the donors and programs you can match in the import process.
    -   You can only match donors associated with contacts that are members of a household or family assigned to the congregation or parish you selected.
    -   You can only match programs assigned to the congregation or parish you selected or the "church-wide" congregation or parish, if there is one.

Template

Select an existing template from the drop-down list or create a new template. If you create a new template, you must use a unique name that you haven't already used for any previous import template associated with the congregation or parish you selected.

Import Templates

This drop-down list houses templates that you used during previous imports. You can select one of these templates for the file you're about to import.

This drop-down list only displays templates associated with the congregation or parish you selected OR templates that aren't associated with any specific congregation or parish.

Batch Type

Only used when you import donations. This is where the donations will display when you import them. Select an existing batch from the drop-down list or create a new batch. If you create a new batch, you must use a unique name for the batch that you haven't already used for an existing batch associated with the congregation or parish you selected. The batch Setup Date field must also match the date you select for the Donation Date field.

This drop-down list only displays batches associated with the congregation or parish you selected OR batches that aren't associated with any specific congregation or parish.

Donation Date

Only used when you import donations. You must assign a donation date to all new donation records you create during the import process. If you create a new batch, this date defines the Setup Date field for the new batch.

If you selected an existing batch, the donation date automatically matches the Setup Date field for that batch. You can still change the donation date, and this won't change the existing batch's setup date.

File

Click this field to launch your file explorer and select the file you want to import. The file must be a CSV file, each column must have a header even if you don't use those columns, and the file must have no more than 1,024 records.

Match Programs To

Use this field to decide whether you want to match programs to the program ID, program name, or account number. To successfully match this information, the data in the file must match the corresponding value for programs assigned to the congregation or parish you selected or the "church-wide" congregation or parish, if applicable.

Pledge Campaign

Only used when you import pledges. Use this field to assign a pledge campaign for all the new pledge records you create when you import these pledges. This drop-down list only displays active pledge campaigns, or those without an end date on a past date.

This drop-down list only displays pledge campaigns associated with the congregation or parish you selected OR pledge campaigns that aren't associated with any specific congregation or parish.

Match Donor Record To

Use this field to decide whether to match donor records to the first and last names, envelope number, donor ID, or donor code.

If you match the donor record to the first and last names, the tool compares two separate columns from the import file to the First Name/Nickname field AND the Last Name field, respectively.

Note: To successfully match data, the data in the file must exactly match the corresponding value for donors assigned to the congregation or parish you selected.

-   To match by first name and last name, there must be only one unique donor that matches the First Name/Nickname field AND the Last Name field.
-   If you match through envelope number or donor code and the tool finds multiple donors that match those fields, it assigns the new donation or pledge to the donor with the lowest donor ID.
-   The tool will only match donors that are a member of the household or family assigned to the congregation or parish you select when you use the tool. If the donor ID in the import file does not meet those requirements, the tool will note match that record to a donor.

### Donation Fields

Enter information into the following fields when you use the Donations and Pledges Import tool to import donations.

First Name Last Name, Envelope Number, Donor ID, or Donor Code

What you enter here is based off what you selected for the Match Donor Record To field on the Choose Import File screen.

Program ID, Program Name, or Account Number

What you enter here is based off what you selected for the Match Programs To field on the Choose Import File screen.

Donation Distribution Amount

The amount of the donation going toward a specific donation distribution. For example, a donor may donate $100 and want to put $50 towards the general fund and $50 towards the mission trip fund.

Payment Type

In addition to mapping a column from the import file to this field, you can select a default for this field. If you select a default, the tool automatically assigns this default value to any records in the import file where there isn't a payment type listed.

Item Number

If from the Batch Manager Tool, this is the check number read during scanning.

Source Code

This field corresponds to the Donation Source field. In addition to (or instead of) mapping a column from the import file to this field, you can select a default for this field. If you select a default, the tool automatically assigns this default value to any records in the import file where there isn't a source code listed OR to ALL records in the file, if you didn't map a column from the file to this field.

### Pledges Fields

Enter information into the following fields when you use the Donations and Pledges Import tool to import Pledges.

First Name Last Name, Envelope Number, Donor ID, or Donor Code

What you enter here is based off what you selected for Match Donor Record To field on the Choose Import File Screen.

Total Pledge Amount

The amount of money the donor pledges to donate.

First Installment Date

The date when the donor is most likely to make a first donation. Use discretion when the date is unknown.

Installments Planned

The number of donations the donor intends to make.

Installments Per Year

The number of donations to be made in a single calendar year for this pledge.

Parish Credited

This field only displays if the Pledge Campaign you selected on the Choose Import File screen has the Credit Parishes field set to Yes.

## Download Errors

What to do if you receive an error message stating that you can't import some files when you use the Donations and Pledges Import tool.

If the Donations and Pledges Import tool can't match or validate some records from the import file, you'll see an error message display at the top of the screen. This error message indicates the number of records that the tool couldn't import.

Note: You may not be able to resolve all errors this way. For example, if multiple donors match the first and last name on a particular row in the import file. For these errors, you must edit the original import file, remove the rows with errors, and restart the import process with the edited file.

1.  On the Start Import screen, click Download .csv of errors.
    
    A CSV file containing only the rows that contain errors from the original import file downloads to your computer.
    
2.  Open this download file and review why the tool couldn't import these rows.
3.  Edit the file accordingly to resolve the indicated issues.
4.  Save the file.
5.  Click \+ Import from .csv and select the file with your changes.
6.  Click Finish.

Both the original import file and the reimport file with corrected rows import into MinistryPlatform.

Related concepts  

-   [Donations](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations)
-   [Pledge Management](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-management)

Related tasks  

-   [Create Pledge Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/create-pledge-tool)
