---
title: "Contact Status Management"
description: "Review requirements, initial setup, and details for the CloudService Contact Status Management feature."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/cloudservices/contact-status-management"
section: "help-topics"
slug: "help-topics/cloudservices/contact-status-management"
topic_type: "topicref"
topic_id: "concept-4546"
uuid: "c6090b80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:57.424Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "CloudServices"
  - "Contact Status Management"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "CloudServices"
  - "Review requirements, initial setup, and details for the CloudService Contact Status Management feature."
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contact Status Management

> Review requirements, initial setup, and details for the CloudService Contact Status Management feature.

Note: [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices) is required to leverage this functionality. Contact [Support](https://account.acst.com) to get started.

Contact Status Management is a feature of our CloudServices application. If it's installed and enabled on your system, a routine runs each evening and applies your church's rules to automatically inactivate or reactivate [Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts) in your database.

## Requirements

Once you've completed these requirements, contact [Support](https://account.acst.com) to get the ball rolling!

-   You must have a standalone instance of MinistryPlatform. (This feature is not available for multi-parish/diocesan installs.)
-   Simplify your list of [Participant Types](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members).
-   Ensure all Participants have the correct Participant Type.
-   End-date unused [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups) and update Group Participants.
-   Ensure you capture enough attendance, giving, and other data on a regular basis so that active Contacts display as active in your database.
-   Ensure you understand the [Participant Engagement Routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/participant-engagement-routine) and how the [Activity Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/activity-log) works.
-   Edit the following fields on the [Group Type](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/initial-setup-for-groups) record:
    -   Activity Log Start Date: The date a person was added in to the Group. If the Group doesn't take attendance, set this to No so the person doesn't display as inactive in the Group.
    -   Omit from Engagement Group Life: If set to Yes, the [Participant Engagement routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/participant-engagement-routine) doesn't consider this Group Type.

## Initial Setup

Contact Status Management is extremely flexible to help you do church your way. Each Participant Type in your database can have unique rules for whether and how this routine evaluates Participants. For example, you may want members treated differently than non-members.

Set Contact Status rules to inactivate or reactivate Contacts based on Participant Types, located under Lookup Values > Participant Types or Member Types. Review and update these appropriately.

Auto Inactivate

If subscribed to CloudServices and set to Yes, inactivate Participants with this type once there hasn't been any household activity in the number of days defined. If any household members have a different Participant Type that allows for more days, none of the Participants in that household will be inactivated.

Days Without Activity

The number of days without any household activity after which a Participant with this Participant Type is inactivated, provided that all household members were ready for inactivation.

Set Inactivated To

The Participant Type that you want to assign to people with this Participant Type upon inactivation.

Publication Unsubscribe

When set to Yes, CloudServices unsubscribes the person from publications at the time they become inactive.

Auto Reactivate

If subscribed to CloudServices and set to Yes, this automatically changes the contact status to active for inactive Participants with this Participant Type if the activity meets the reactivation rules. Other household members also reactivate unless their Participant Type Reactivate with Family is set to No.

Days Before Reactivating

The number of days after the Participant End Date when a record with you can automatically reactivate this Participant Type.

Active Days Passed 30 Days

The number of active days required to consider reactivating an individual per the activity log.

Set Reactivated To

The Participant Type that you want to assign to people with this Participant Type upon reactivation.

Reactivate with Family

If set to Yes and if one member of the family qualifies for reactivation, all family members reactivate. If set to No, individuals won't reactivate if they have this type and their family members qualify for reactivation. This is set to Yes by default.

Reivew and update this routine's Configuration Settings appropriately.

CLOUDSERVICES,ContactStatusMgmtEnabled

Configures the Contact Status Management System. Set to Yes to evaluate contact statuses every night.

CLOUDSERVICES,ContactStatusMgmtReportEmail

Email Address to deliver reports about contact movement. Leave blank to disable the report email.

CLOUDSERVICES,ContactStatusMgmtTemplateID

Message ID used to send Contact Status Reports.

Note: If you do not see the fields on the Participant Record or the Configuration Settings, have a SPoC contact [Support](https://account.acst.com) to request to add this functionality to your system.

## Details

If enabled, a routine runs each evening and applies your church's rules to automatically inactivate or reactivate Contacts in your database. The routine updates up to 200 records per night. A system that contains hundreds of qualifying records may take several days to fully update.

-   Check the [Review Last Activity Date view](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/activity-log) on the Participants page, where you can determine the date of last activity for each Participant and their Household. Use this view to determine records that you can inactivate. See Inactivate Tool. We recommend you clean up old records before you enable this routine.
-   To update, the following must be true:
    -   The Contact must be in a Household as the Routine looks at the Household's Last Activity Date.
    -   The Contact must have a Participant record as the routine looks at the Participant type to run.
    -   The Contact must have a Participant end-date for the routine to reactivate the Contact.
-   The Audit Log records all changes.
-   The Participant record updates.
-   A note adds or appends on the Participant record of each impacted Contact.
    -   Re-activated note: Reactivated By CloudServices on [DATE].
    -   Inactivated note: Inactivated By CloudServices on [DATE].
-   A daily report emails to a designated email address.

Related concepts  

-   [Contact Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-tracking)
-   [Contact Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-relationships)
-   [Contact Attributes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes)
-   [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices)
-   [Activity Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/activity-log)
