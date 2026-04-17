---
title: "Copy/Reverse Donation Tool"
description: "Learn more about the Copy/Reverse Donation tool, including instructions to copy or reverse a donation using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/copyreverse-donation-tool"
section: "help-topics"
slug: "help-topics/tools/copyreverse-donation-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_copy-reverse_donation"
uuid: "0d8adc90-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:38.381Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Copy/Reverse Donation Tool"
keywords:
  - "tool"
  - "tools"
  - "copy/reverse donation"
  - "copy donation"
  - "reverse donation"
  - "donation"
  - "contribution"
  - "payment"
  - "batch"
  - "deposit"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Copy/Reverse Donation Tool

> Learn more about the Copy/Reverse Donation tool, including instructions to copy or reverse a donation using the tool.

With the Copy/Reverse Donation tool, you can copy donations to a new batch, which you can then finalize and deposit, or reverse donations due to non-sufficient funds or a correction.

-   The tool is available on the Donations page and you can launch it from a selection of records or an open record.
-   The tool displays the total number of donations, the total amount of the donations, and the subtotals associated with each program.
-   Using the Copy/Reverse Donation tool, you can:
    -   Set the donation date. (It defaults to the current date.)
    -   Select whether to reverse the donations.
    -   Set the batch name. (It defaults to "[Date] Reversal".)
    -   Select whether to create a batch.
    -   Select whether to finalize and deposit the batch.
-   If you select Create Batch, all the reversed donations go into that batch with the following properties:
    -   The batch type set to Corrections/NSF.
    -   The batch total equal to the total amount of the selected donations (this may be negative).
    -   The finalized date not set.
-   If you select Finalize And Deposit, the following will occur:
    -   The tool sets the batch's finalized date.
    -   The deposit name sets to the same as the batch, the account number sets to zero, and the Exported field sets to No.
    -   The deposit contains all the batches in the selection.

![Screenshot of the Copy/Reverse Donation tool with three donations selected and the donation information displayed](../../../assets/0d90f710-c3e7-11ee-be8e-02421039f189.png)

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

Related tasks  

-   [Reassign Donations of the Wrong Donor](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/reassign-donations-of-the-wrong-donor)

## Copy and/or Reverse a Donation

1.  In the navigation menu, click Contributions > Donations.
2.  Open the donation, or select donations.
3.  Click Tools, then click Copy/Reverse Donation.
4.  Review the summary information to be sure you selected the correct donations.
5.  In the Donation Date field, set the date. It defaults to the current date, but you can click the calendar icon or enter the date to change it.
6.  In the Reverse Amounts field, select whether to reverse the donation amounts.
7.  In the Batch Name field, enter a name for the batch. It defaults to "[Date] Reversal", but you can change it.
8.  Use the Create Batch toggle to select whether to create a batch for the reversed donations.
9.  Use the Finalize And Deposit toggle to select whether to finalize and deposit the batch.
10.  Click Copy Donations.
11.  Close the tool.

The donation(s) are copied and, if selected, reversed. If you created a new batch, the reversed donations are put into a batch. If you finalized and deposited the batch, it's marked with a finalized date, a deposit is created, and all batches are in that deposit.

Related concepts  

-   [Donations](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations)

Related tasks  

-   [Copy/Reverse Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/copyreverse-payment-tool)
