---
title: "Report Cards"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/report-cards"
section: "help-topics"
slug: "help-topics/support--services/customer-portal/report-cards"
topic_type: "topicref"
topic_id: "concept-8973"
uuid: "be1ab5e0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:48.275Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Support & Services"
  - "Customer Portal"
  - "Report Cards"
keywords:
  - "data health"
  - "data report card"
  - "data grade"
  - "customer grade"
  - "report card"
  - "Major Data Issues"
  - "Group Participants"
  - "Opportunity Responses"
  - "Event Participants"
  - "Form Responses"
  - "Default Pledges"
  - "Default Donor"
  - "Household Records"
  - "Duplicate Contacts"
  - "Active Contacts"
  - "Honor Roll"
  - "SPoC Views"
  - "Customer Portal"
  - "Data Quality"
  - "webinar2"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Report Cards

The [Report Cards page](https://customer.ministryplatform.com/reportcard) displays the details of your most recent data quality grade. Report cards are created on the 10th of the month and are immediately available on the Customer Portal. You'll see the most recent report card. Past report cards are available in the drop-down menu at the top right.

We assign and email an overall grade to your organization's data/user SPoCs monthly on the first Monday that follows the first Friday of the month. Any user from your organization can review the report card history and details through the Customer Portal.

Tip: For a deep dive on keeping your data clean, check out the [An A+ Report Card Starts with Great Data webinar](https://academy.ministrysmart.com/courses/ministryplatform-advanced-an-a-report-card-starts-with-great-data) in the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform)!

Your overall grade is calculated based on your grade in the individual categories detailed below. Your percent grade and percentile (across all MinistryPlatform churches) are also included. The honor roll is awarded to churches in the top percentile.

Note: It's possible to get an A on your report card and not be on the honor roll.

You can see a trend graph of the past five weeks for each category. Hover over trend graphs to see the date and count.

## Contact Activity

Note: In this article, "contacts" refers to contacts with an individual contact type. We do not include contacts with a company contact type when calculating report card grades.

The number of contacts with an active status should reflect the people who are actually active in your church.

-   How it's calculated: The ratio of active contacts compared to the number of contacts with activity log items in the last 365 days.
-   How to get an A: 85% or more of your contacts with an active contact status also have activity in the last year.
-   How to improve: Check out the Active Status vs. Activity view on the Contacts page. It's available for those in the SPoC views user group. It displays the most recent activity date for your active contact records. Use the [Inactivate Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool) as needed. Also, see the [Engagement Tracking Routine](https://help.acst.com/en/ministryplatform/help-topics/support--services/services/engagement-tracking).

## Duplicate Contacts

Keep duplicate contacts to a minimum. This grade is weighted more heavily than others and rewards improvement over time.

-   How it's calculated: The number of contacts marked with the Duplicate Of contact relationship compared to the number of contacts with activity log items in the last 365 days.
-   How to get an A: Less than 2% of your active contacts have a Duplicate Of contact relationship.
-   How to improve: To view all of your duplicate contacts, go to People Lists > Contact Relationships, and select the Duplicates view. Use the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool) to combine duplicates into one contact record. All duplicate contacts display in the drop-down list when you launch the tool without making a selection.
-   Best practices to prevent bad data:
    -   ALWAYS search more than one way before you add people to your system.
    -   Ensure your church has a practice for minimum data required. So before you add someone to the system, you must have at least their first name, last name, and two other pieces of information (birth date, email, phone, address, and so on).
    -   Try to gather birth dates, as that data does not change, whereas someone's phone number or address might.

## Contacts No Household

Contacts should have a household record.

-   How it's calculated: The number of contacts with a missing Household field compared to the number of contacts with activity log items in the last 365 days.
    
    Note: Deceased contacts are not included in this report card item.
    
-   How to get an A: Less than 2% of your contacts with a missing Household field also have activity in the last year.
-   How to improve: Create [views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search/create-a-new-personal-view) and [view notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records) to find and fix these contact records. You can then create the missing records using the [Transfer Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool).
-   Best practices to prevent bad data:
    -   Always use a tool to create new records and in cases of divorce or other family separations. You can create the contact and household records using any of the following: [Add/Edit Family tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool), [Add/Edit Company tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-company-tool), [Assign Participant tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool), [Assign Donor tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool), [Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt), [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite), or [Split Household tool](https://help.acst.com/en/ministryplatform/help-topics/tools/split-household-tool).
    -   When you remove a person from a household (for example, divorce), use the [Split Household tool](https://help.acst.com/en/ministryplatform/help-topics/tools/split-household-tool) to create a household for the person. You can do this even if you do not have a new address for the individual.

## Default Donor Donations

Assign donations to an actual donor.

-   How it's calculated: The number of donation records associated with default contact this month as compared to the number of donation records associated with default contact last month.
-   How to get an A: Less than 2% of your donations are associated with default contact compared to number of contacts with activity log items in the last year or none.
-   How to improve: Update donation records associated with the default contact to an actual contact. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). Use the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool) to fix donations, automatically create households, and create a participant for a donation assigned to default contact. See [Fix Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views) for more information.

## Default Pledges

Assign pledges to an actual donor.

-   How it's calculated: The number of pledge records associated with default contact this month as compared to the number of pledge records associated with default contact last month.
-   How to get an A: Less than 2% of your pledges are associated with default contact compared to number of contacts with activity log items in the last year or none.
-   How to improve: Assign pledges associated with the default contact to an actual donor. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). See [Fix Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views) for more information.

## Default Form Responses

Assign form responses to an actual contact.

-   How it's calculated: The number of form response records associated with default contact this month as compared to the number of form response records associated with default contact last month.
-   How to get an A: A decrease of at least 10% month over month, none, or the number of form response records associated with the default contact is less than 2% of total form responses in the last year.
-   How to improve: Update form response records associated with the default contact to an actual contact. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). Use the [Form Responses Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/form-responses-tool) to assign a contact with the form response associated with an event.
    
    You must edit the default form responses to the appropriate contact for the following types of forms. If needed, you can create a contact record with the Add/Edit Family tool.
    
    -   Standalone custom form
    -   Mission trip registration (you must also update the pledge record)
    -   Opportunity response (you must also update the opportunity response record)
    -   To keep the response anonymous, assign the default form responses to the unassigned contact.
    
    See [views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views) and [view notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records).
    

## Default Event Participants

Assign events to actual participants.

-   How it's calculated: The number of event participant records associated with default contact this month as compared to the number of event participant records associated with default contact last month.
-   How to get an A: A decrease of at least 10% month over month, none, or the number of event participant records associated with the default contact is less than 2% of total event participants in the last year.
-   How to improve: Assign event participant records associated with the default contact to an actual participant. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). Use the [Assign Participant tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool) to review registrations and assign a participant. See [views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views).

## Default Opportunity Responses

Assign responses to actual participants.

-   How it's calculated: The number of opportunity response records associated with default contact this month as compared to the number of response records associated with default contact last month.
-   How to get an A: A decrease of at least 10% month over month, none, or the number of opportunity response records associated with the default contact is less than 2% of total opportunity responses in the last year.
-   How to improve: Edit and update opportunity response records associated with the default contact to an actual contact. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact).
    
    You must assign default contact opportunity responses. We recommend:
    
    1.  Create a view on the responses page that displays all default contact responses. Include first name, last name, and phone columns from the response record fields.
    2.  Use the Add/Edit Family tool to create contact and participant records for people that aren't in the database. This is more efficient if you set up the view as mentioned above so you can reference the columns for the values you need in the tool.
    3.  Change the Participant field on the response record to the correct participant record.
    
    See [views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views) and [view notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records).
    

## Default Group Participants

Assign groups to actual participants.

-   How it's calculated: The number of group participant records associated with default contact this month as compared to the number of group participant records associated with default contact last month.
-   How to get an A: A decrease of at least 10% month over month, none, or the number of group participant records associated with the default contact is less than 2% of total group participants in the last year.
-   How to improve: Update group participant records associated with default contact to an actual contact. For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). Use the [Assign Participant Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool) to assign a contact with the group participant associated with an event. See [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views).

## Default Participant Group Inquiries

Assign inquiries to actual participants.

-   How it's calculated: The number of group inquiry records associated with default contact this month as compared to the number of group inquiry records associated with default contact last month.
-   How to get an A: A decrease of at least 10% month over month, none, or the number of group inquiry records associated with the default contact is less than 2% of total group inquiries in the last year.
-   How to improve: Update group inquiry records associated with the default contact to an actual contact.For more information about how these get created in your system, see [Records Assigned to the Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/records-assigned-to-the-default-contact). See [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/data-quality-views) and [View Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records).

## Major Data Issues

Relate contacts to their proper participants, donors, and users. Your report card shows mismatched donors, participants, and users as well as too many donors, participants, and users.

-   How it's calculated: The number of contact records with mismatches (that is, IDs do not match both ways). This includes mismatched participant, donor, user, and multiple participants, donors, or users pointed to the same contact.
-   How to get an A: have no contact records with a major data issue. That means:
    -   All donor records match to one single contact.
    -   All participant records match to one single contact.
    -   All user records match to one single contact.
-   How to improve: See [Fix Mismatched People Records](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/fix-data-quality-issues/fix-mismatched-people-records).

Significant issues cap your overall grade at a B or C based on severity. This grade is weighted more heavily than others.

Note: Concerned about your report card grades? Reach out to a coach to make a plan for getting on the data honor roll!

Related concepts  

-   [Your Customer Portal Profile](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/your-customer-portal-profile)
-   [Dashboard](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/dashboard)
-   [Idea Boards](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)
-   [Customer Details](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/customer-details)
-   [Customer Portal](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal)

Related tasks  

-   [Create a Customer Portal Account](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/create-a-customer-portal-account)
-   [Log In to the Customer Portal](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/log-in-to-the-customer-portal)
-   [Reset Your Customer Portal Password](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/log-in-to-the-customer-portal#task-9465)
