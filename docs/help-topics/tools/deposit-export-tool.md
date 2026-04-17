---
title: "Deposit Export Tool"
description: "Learn more about the Deposit Export tool, including how to set up files for the GL and contributions, and instructions to export deposits."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/deposit-export-tool"
section: "help-topics"
slug: "help-topics/tools/deposit-export-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_deposit_export"
uuid: "e1b34260-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:19.725Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Deposit Export Tool"
keywords:
  - "tool"
  - "tools"
  - "deposit export"
  - "deposit"
  - "contribution"
  - "Shelby"
  - "general ledger"
  - "GL"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Deposit Export Tool

> Learn more about the Deposit Export tool, including how to set up files for the GL and contributions, and instructions to export deposits.

The Deposit Export tool creates a text file (.txt) of deposits that you can import into your Shelby accounting system.

-   If you use Shelby v5 General Ledger, the format is a GLTRN2000.txt file.
-   If you use Shelby Contributions, the format is a BankOne.txt file. Contributions are processed, managed, and reported on in MinistryPlatform, so you do not need to use the Shelby Contributions module after you go live with MinistryPlatform.
-   If you use ShelbyNext, a report and custom fields can be added to your MinistryPlatform system to produce an [export specific to ShelbyNext](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits/shelbynext-export). If you want to use the tool instead, make sure you do not include commas in batch names when you create a batch in MinistryPlatform or Batch Manager Tool.
-   This tool eliminates manual entry of deposits into Shelby v5 Financials.

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Set Up Files for Shelby General Ledger

To use the Deposit Export tool, a SPoC must complete a one-time initial setup.

1.  In the navigation menu, click Lookup Values > Banks.
2.  Open the appropriate bank record.
    1.  In the Accounting Company field (under Third-Party Accounting), indicate the full company number with preceding zeros. This is required for the bank to display in the Deposit Export tool.
        
        001
        
    2.  In the Account Number field, add the GL account number for the bank account. This should be an asset account, not the account number for that account at the bank.
        
        10100
        
        Note: In Shelby, this bank account must exist in every fund used by MinistryPlatform programs, and it must have the same account number in every fund (for example, 10100).
        
3.  In the navigation menu, click Church Structure > Programs.
4.  Open the appropriate program record.
    1.  Enter the appropriate values in the Shelby Account (this should be an income account, for example, 40100), Shelby Dept (for example, 070), and Shelby Fund (for example, 800) fields.
    2.  Repeat these steps for each program record.

## Set Up Files for Shelby Contributions

To use the Deposit Export tool, a SPoC must complete a one-time initial setup.

1.  In the navigation menu, click Church Structure > Programs.
2.  Open the appropriate program record.
3.  Ensure the account number values in each program match the purpose codes in Shelby v5 Contributions.
    
    Note: The values must not exceed four alpha-numeric characters.
    
4.  Repeat these steps for each program record.

## Export Deposits

Export the deposits in MinistryPlatform:

1.  In the navigation menu, click Contributions > Deposits.
2.  Change the view to Ready to Export, if it isn't already selected.
3.  Select all the deposits.
4.  Click Tools, then click Deposit Export.
5.  In the Output File Format, select your output file format.
    -   For Shelby General Ledger, select Shelby Journal (GLTRN2000).
    -   For Shelby Contributions, select Shelby (Bankone.txt).
6.  In the Bank field, select the bank.
7.  In the Accounting Period field, select the accounting period.
8.  Review the information. When you're ready, click OK to create the file.
9.  Click Download to name and save the file.
    -   For Shelby General Ledger, name the file GLTRN2000.txt and save it to SSV5.dat.
    -   For Shelby Contributions, name the file BankOne.txt and save it to SSV5.dat.
10.  Close the tool.
     
     -   The deposits are marked with the Exported field set to Yes.
     -   Your selection clears.
     

Import the selection into Shelby:

11.  For Shelby General Ledger, open the General Ledger module, click Journal Entries, and follow the prompts.
     
     Note: When you import the file:
     
     -   The file uses the deposit ID as the journal entry number.
     -   The file uses the deposit date on journal entry lines for both credits and debits.
     -   The file does not create credit lines if the batch is out of balance.
     
12.  For Shelby Contributions, open the Contributions module, click Process Contributions, and follow the prompts.

Related concepts  

-   [Deposits](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits)
-   [Exporting Deposits](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits)

Related tasks  

-   [Create Deposit Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/create-deposit-tool)
