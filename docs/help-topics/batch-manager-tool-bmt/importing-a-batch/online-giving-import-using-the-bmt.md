---
title: "Online Giving Import using the BMT"
description: "The Online Giving import supports the \"ConnectNow\" CSV file format provided by Online Giving and other third parties like Vanco."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/online-giving-import-using-the-bmt"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/importing-a-batch/online-giving-import-using-the-bmt"
topic_type: "topicref"
topic_id: "concept-4890"
uuid: "21c849e0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:18.346Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Importing a Batch"
  - "Online Giving Import using the BMT"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Import files created from third-party products."
  - "The Online Giving import supports the \"ConnectNow\" CSV file format provided by Online Giving and other third parties like Vanco."
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Online Giving Import using the BMT

> The Online Giving import supports the "ConnectNow" CSV file format provided by Online Giving and other third parties like Vanco.

## Configuration

-   You can match customer IDs to the Envelope No (number) field of a MinistryPlatform donor. Any donor you want to match must have an envelope number prior to import. When there is a match during import, the donation is assigned to the donor with that envelope number.
    
    Tip: If the BMT doesn't assign the donor to the correct envelope number, confirm the envelope number matches the customer ID in the file.
    
-   You can match fund IDs to the Account Number field of a MinistryPlatform program. This value should be no more than five alphanumeric characters. Programs should correspond to fund IDs prior to import. When there is a match during import, the donation distribution will have the specified program.

Related concepts  

-   [Importing a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch)

## Import a Online Giving Batch

Important: With the Batch Manager Tool, you can import more than 1,000 records at a time, but the tool only shows you 1,000 records at a time. Because the balance calculates based on the displayed records, not imported records, your calculations will be incorrect. Be sure to limit your imports to 1,000 records or fewer.

1.  Click Import.
2.  In the import dialog, click to browse and locate the Online Giving CSV file.
3.  Create a batch name. The default is "imported". The number of items (donations) in the batch automatically calculate during import.
4.  Associate this batch with the appropriate congregation or parish.
5.  Select a default program.
    
    -   Any donation with a fund ID that matches a program's account number automatically matches.
    -   Any donation missing a fund ID or with a fund ID which doesn't match a program is assigned this default program.
    -   Any additional donations added to the batch after import are also assigned this default program.
    
6.  Select the appropriate payment type.
7.  The currently authenticated user autofills as the batch operator. If another user will be responsible for this batch after import, assigned them the batch.
8.  Select Batch then Save Selected Batches.
9.  Open the batch and process as usual.
    
    Note: Any changes made after import only impact data in MinistryPlatform. They do not change what you recorded, transacted, or reported in your external application.
    

## Imported Batch Troubleshooting

Q1: Why were some donations matched to a default contact?

Any donations not matched to a donor during import are assigned to donor ID #1 "Default Contact" since you must associate every donation with a donor. You can reassign these donations to the proper donor. Next, assign the affected donors an envelope number to ensure they match in future imports.

Q2: Why do all donations show the same date?

During import, each donation has the batch's setup date which reflects the date of the first donation in the import file.

Note: We are unfamiliar and unable to support third-party systems that can generate ConnectNow files. Depending on the nature of your support request, you may be redirected to the third-party system's support for further assistance.
