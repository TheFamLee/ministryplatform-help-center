---
title: "Managing Donors Accounts"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-accounts/managing-donors-accounts"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-accounts/managing-donors-accounts"
topic_type: "topicref"
topic_id: "concept-2177"
uuid: "f04fcc80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:40.494Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Accounts"
  - "Managing Donors Accounts"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "Learn more about donor accounts, including tips to manage donor accounts, and the fields you'll encounter and what they mean."
  - "Managing Donors Accounts"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Managing Donors Accounts

Note: The following content does not explain how to combine duplicate donors. Rather, it deals wth the rare situation when the same checking or routing number is listed in your system twice under the same Donor record. To combine duplicate donors, use [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool).

There are two ways that duplicate donor accounts come into existence. First, you may have combined duplicate Donor records where each had the donor account once. Second, you may have had multiple batches in the Batch Manager Tool where the donor account was present and unassigned. Both of these situations are rare.

If you have two identical Donor Account records (identical donor, account number, and routing number) and would like to combine them, you have two options.

1.  Eliminate the donor account after updating all donations to point to the surviving donor account.
2.  Eliminate the donor account without updating donations.

## Eliminate the Donor Account

1.  You may want to temporarily rename one of the donor account records to something obvious so you can identify it from a pick list.
2.  If there are any donations assigned to the donor account you want to delete or combine:
    1.  In the navigation menu, click Contributions > Donor Accounts.
    2.  Open the Donor Account record.
    3.  Click the Donations tab.
    4.  Select all donations.
    5.  Click the ![two stacked arrows, the top arrow pointing right, the bottom arrow pointing left](../../../../../../assets/ba2056c0-c3e6-11ee-be8e-02421039f189.png) to transfer the donations.
    6.  Select to the Donations page, and click Transfer.
    7.  Back on the Donor Account record: From the Actions menu, select Assign.
    8.  Reassign the Donor Account record to the one you want to keep, and click Assign.
3.  Once you reassign any donations to the donor account you want to keep, you can safely delete the record.
    1.  In the navigation menu, click Contributions > Donor Accounts.
    2.  Select the donor account you want to delete.
    3.  From the Actions menu, select Delete.
    4.  Click Delete.

## Eliminate the Donor Account without Updating Donations

There is no significant advantage to knowing historically which donor account sourced a donation.

Note: There are situations, such as bank (bill pay) checks are issued. These donor accounts show multiple donors. These accounts are expected and you do not need to update them.

1.  In the navigation menu, click Contributions > Donor Accounts.
2.  Select the donor account you want to eliminate.
3.  From the Actions menu, select Delete.
4.  When prompted about donations connected to the account, select the Unassign option.
    
    These donations are left in MinistryPlatform.
    
5.  Click Delete.
6.  Click OK to confirm deletion of the donor account.
