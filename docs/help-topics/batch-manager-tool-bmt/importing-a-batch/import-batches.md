---
title: "Import Batches"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches"
topic_type: "topicref"
topic_id: "task-4032"
uuid: "1ffc3c70-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:41.590Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Importing a Batch"
  - "Import Batches"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Import files created from third-party products."
  - "Import Batches"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Import Batches

As long as you follow the proper file format, a single file can contain transaction details from multiple days. You don't need to create separate files for each transaction date. The final row in a file must contain a count of the records and a total of all the donations. Contact [Support](https://account.acst.com) if you need a sample of the file format.

Tip: We highly recommend you use the import function while on the same network as your web server. If you try to import a file from a remote location, you may encounter a long import process, depending on the size of your file. The average import time over a local network is roughly ten minutes for a 2,000 donation file with front and back check images.

1.  Follow the instructions from your third-party application to create the file to import.
2.  Save the file to a location on your computer where you can find and upload it later.
3.  Log in to the Batch Manager Tool.
4.  Click Import.
5.  Click to browse for a file or drag your file into the Import dialog box.
    
    Note: Clicking Close at this point cancels the import and deletes any records imported to that point.
    
6.  Update [batch properties](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch).
7.  Select the checkbox next to the batches you want to import.
8.  Click Import.
    
    All batches and donations are created in MinistryPlatform. The import function also attempts to match each donation to a donor record using the account number and routing number provided.
    
9.  Once your batches have finished importing, you can click a batch to open it.
10.  Click a line item in the batch to match or select your donor for the line item.
11.  Finish processing the batch as usual.
     
     CAUTION: Use caution when you edit a batch produced by a third-party application. Changes made in the Batch Manager Tool only impact data in MinistryPlatform. They don't change what you recorded, transacted, or reported in your external application.
     

Related concepts  

-   [Importing a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch)

## Pages in this section

- [Envelope Matching](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches/envelope-matching) — Information on envelope matching when importing information into the Batch Manager Tool.
