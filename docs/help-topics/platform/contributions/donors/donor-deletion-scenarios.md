---
title: "Donor Deletion Scenarios"
description: "Some examples of when it might be appropriate to actually delete a Donor record."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-deletion-scenarios"
section: "help-topics"
slug: "help-topics/platform/contributions/donors/donor-deletion-scenarios"
topic_type: "topicref"
topic_id: "concept-1406"
uuid: "d143cd00-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:40.313Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donors"
  - "Donor Deletion Scenarios"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section covers donors in MinistryPlatform, including tracking donors, donor records, donor statements, and more."
  - "Some examples of when it might be appropriate to actually delete a Donor record."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Donor Deletion Scenarios

> Some examples of when it might be appropriate to actually delete a Donor record.

We do not recommend using the delete option on the Donors page to delete Donor records. By default, this function is not shown through any security role. The topics below cover situations where you may need to safely eliminate a Donor record without any potential loss of historical donation data.

Scenario 1: A donor has died and you need to transfer donations to the surviving spouse.

1.  Open the Contact record of the deceased person.
2.  From the Tools menu, select Deceased Person Tool, and [run the tool](https://help.acst.com/en/ministryplatform/help-topics/tools/deceased-person-tool).

Scenario 2: A Donor record was manually edited and assigned to a Contact record, resulting in multiple Donor records pointing to one contact.

This scenario may result when a new person does not understand the correct way to combine duplicate contacts or to re-assign (transfer) donations.

1.  Review the audit log of the affected Donor record(s).
2.  Identify a record that was incorrectly edited in this manner.
3.  Click Edit.
4.  Change the Contact record back to what it was.
5.  Click Save.

Scenario 3: A user clicked Copy on a Donor record, and you need to remove the duplicate.

There is a nightly data quality routine that looks for this scenario. When it finds this type of record, the Contact record will be duplicated, the additional Donor record associated with new record will be created, and a "Duplicate of" relationship will be added to tie the records together. After this routine runs, you can use the Combine Contacts Tool to remove the duplicate.

1.  Wait for the nightly data quality routine to run.
2.  From the Contacts page, open the Contact record in question.
3.  From the Tools menu, select Combine Contacts.
4.  The contact displays in two columns. You should see the differences in the donor information.
5.  Decide which column to keep.
6.  Click Merge.
7.  If the person chose to copy the donations when they copied the Donor record, find the empty donations on the Donations page using the Empty Donations view, then use the delete tool to carefully remove ONLY those empty donations.

Scenario 4: Someone or something created a duplicate Donor record.

On occasion, an application or a person may create a new Donor record and assign it to a contact that already has a Donor record. This results in one contact having two Donor records. While this situation has no urgent consequences, you should resolve it. Perform enough research to ensure this is in fact what has happened. Then, handle this situation in the same manner as removing a copied duplicate.

Related concepts  

-   [Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors)
-   [Donor Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-tracking)
-   [Giving Unit Summary](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/giving-unit-summary)
-   [Default Donor Records](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/default-donor-records)
-   [Donor Statements](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-statements)
-   [Envelope Files](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/envelope-files)
-   [Donor Accounts](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-accounts)

Related tasks  

-   [Reassign Donations of the Wrong Donor](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/reassign-donations-of-the-wrong-donor)
-   [Reporting on Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/reporting-on-donors)
