---
title: "Records Assigned to the Default Contact"
description: "Everything you need to know about how Default Contacts affect the quality of your data in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact"
section: "help-topics"
slug: "help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact"
topic_type: "topichead"
topic_id: "concept-6314"
uuid: "be118e20-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:53.276Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Fix Data Quality Issues"
  - "Records Assigned to the Default Contact"
keywords:
  - "default contact"
  - "data quality"
  - "clean data"
  - "webinar2"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Records Assigned to the Default Contact

> Everything you need to know about how Default Contacts affect the quality of your data in MinistryPlatform.

We recommend you keep the number of records using Default Contacts to a minimum. Where do Default Contacts come from? Essentially, when someone anonymously submits information that the system can't match to an existing Contact record, MinistryPlatform assigns that information to the Default Contact. This can include donation information, registration information, form responses, and more.

-   Individuals can submit data anonymously through a widget on your website.
    -   The system does not assign individuals who log in to submit their information to the Default Contact.
    -   Individuals who don't log in to submit their information are anonymous.
-   Anonymous individuals match to an existing Contact record if the system can match the details they submitted to that Contact record.
-   Anonymous individuals match to the Default Contact record if the system can't match the details they submitted to a Contact record.
-   To match a contact, the following must be true:
    -   The First Name or Nickname must match.
    -   The Last Name must match.
    -   The Email or Phone must match - only one is required to match.
        
        Note: Only one, either the Email or the Phone number, must match. When considering a Phone match, the system analyzes all of the Contact's phone numbers, including Mobile, Company, and Home Phone.
        

Use this table to determine which record an anonymous individual's data assigns to based on which information matches or mismatches.

|  | Name Mismatch | Name Mismatch | Email Mismatch | Phone Mismatch | Email/Phone Mismatch |
| --- | --- | --- | --- | --- | --- |
| First Name | Mismatch | Match | Match | Match | Match |
| Last Name | Match | Mismatch | Match | Match | Match |
| Email | Match | Match | Mismatch | Match | Mismatch |
| Phone | Match | Match | Match | Mismatch | Mismatch |
| Assigned To: | Default Contact | Default Contact | Matched Contact | Matched Contact | Default Contact |

Note: Matching criteria differs when a MinistryPlatform event has Minor Registration set to Yes. In this case, records match based on the Date of Birth that the parent must enter during registration. The matching criteria for minor registrations is as follows:

-   The First Name and Last Name must match.
-   The Email and Phone Number don't have to match because this information likely isn't on the child's Contact record.
-   If the Date of Birth matches, the information assigns to the matching contact.
-   If the Date of Birth is a mismatch, the information assigns to the Default Contact.

Tip: Want to learn how to keep your data clean when it comes to the default contact? Check out the [Defeating the Default Contact webinar](https://academy.ministrysmart.com/learn/course/ministryplatform-webinar-data-cleanup-102-defeating-the-default-contact/ministryplatform-webinar/data-cleanup-102-defeating-the-default-contact?page=1) in the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform)!

Related concepts  

-   [Data Health Report Card](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-health-report-card)
-   [Data Quality Best Practices](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-best-practices)
-   [Data Quality Reports](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-reports)
-   [Data Quality Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views)

Related tasks  

-   [Search for Incorrectly Updated Records](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/search-for-incorrectly-updated-records)
-   [Mass Update City Names](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/mass-update-city-names)
-   [Fix Mismatched People Records](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/fix-mismatched-people-records)
-   [Correct Dontations](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-dontations)
-   [Correct Event Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-event-participants)
-   [Correct Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-form-responses)
-   [Correct Group Inquiries](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-inquiries)
-   [Correct Group Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-participants)
-   [Correct Opportunity Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-opportunity-responses)
-   [Correct Pledges](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-pledges)
-   [Correct Prayer & Feedback Requests](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-prayer--feedback-requests)

Related reference  

-   [Data Quality Videos](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-videos)

## Pages in this section

- [Correct Dontations](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-dontations) — Clean your data by updating donation records from the default contact record to an actual contact.
- [Correct Event Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-event-participants) — Clean your data by updating event participant records assigned to the default contact record to an actual participant.
- [Correct Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-form-responses) — Clean your data by updating form response records from the default contact record to an actual contact.
- [Correct Group Inquiries](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-inquiries) — Clean your data by updating group inquiry records from the default contact record to an actual contact.
- [Correct Group Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-group-participants) — Clean your data by updating group participant records from the default contact record to an actual contact record.
- [Correct Opportunity Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-opportunity-responses) — Clean your data by updating opportunity response records from the default contact record to an actual contact.
- [Correct Pledges](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-pledges) — Clean your data by updating pledge records from the default contact record to an actual contact.
- [Correct Prayer & Feedback Requests](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact/correct-prayer--feedback-requests) — Clean your data by updating prayer and feedback request records from the default contact record to an actual contact record.
