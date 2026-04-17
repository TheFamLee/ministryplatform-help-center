---
title: "Fix Mismatched People Records"
description: "Information on records related to people within MinistryPlatform, including how they affect the quality of your data and how to fix any issues."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/fix-mismatched-people-records"
section: "help-topics"
slug: "help-topics/platform/data-quality/fix-data-quality-issues/fix-mismatched-people-records"
topic_type: "topichead"
topic_id: "task-4732"
uuid: "ff5d67f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:49.989Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Fix Data Quality Issues"
  - "Fix Mismatched People Records"
keywords:
  - "mismatch"
  - "mismatched contact"
  - "mismatched donor"
  - "mismatched participant"
  - "mismatched user"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Fix Mismatched People Records

> Information on records related to people within MinistryPlatform, including how they affect the quality of your data and how to fix any issues.

You must properly match records related to people. The four main people records are Contact, Participant, Donor, and User. The relationships between these four people records follows strict rules that you should always observe.

-   The Contact is the main record and may also point to a Participant, Donor, and User.
-   The Contact record has a one-to-one relationship with the Participant, Donor, and User records.
-   A Participant record should always point back to the Contact record.
-   A Donor record should always point back to the Contact record.
-   A User record should always point back to the Contact record.

If you follow these rules, there will never be more than one Participant, Donor, or User record pointing to a Contact record.

![](../../../../../assets/d1b09890-c3e6-11ee-be8e-02421039f189.png)

Tip: This is a complex process! If you need assistance, reach out to a coach to walk through your specific scenario and straighten things out.

In this example, we assume the mismatched record is the User record.

1.  Ensure you have views on both the Contacts and Users page that display the ID of the Contact or User.
    
    On the Contacts page, open the Fix: Mismatch People view (by default this is only granted to the Data Quality Team).
    
2.  Open one of the records. Use the jump link to the related mismatched record.
    
    If the mismatch is on the User record, right click the jump link to go to that User record.
    
3.  Open another tab and go to the User records. Use the ID provided in the view to find the mismatched User record.
4.  On that record, use the jump link to Contacts to see the associated Contact.
5.  At this point, you may need to decide which records actually go together. You may want to engage a coach to assist you in what to consider to make this decision.
6.  Edit the appropriate Contact and User records to edit the Contact and User fields to assign them to another record through the User and Contact ID.

Related concepts  

-   [Data Health Report Card](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-health-report-card)
-   [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact)
-   [Data Quality Best Practices](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-best-practices)
-   [Data Quality Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-reports)
-   [Data Quality Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views)

Related tasks  

-   [Search for Incorrectly Updated Records](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/search-for-incorrectly-updated-records)
-   [Mass Update City Names](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/mass-update-city-names)

Related reference  

-   [Data Quality Videos](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-videos)
