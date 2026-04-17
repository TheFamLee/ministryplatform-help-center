---
title: "Participants or Members"
description: "An overview of the Participants or Members page in MinistryPlatform, including general information and record fields."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/participants-or-members"
topic_type: "topichead"
topic_id: "concept-6179"
uuid: "be3e6a80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:57.630Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Participants or Members"
keywords:
  - "record tabs"
  - " tracking"
  - "webinar2"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Participants or Members

> An overview of the Participants or Members page in MinistryPlatform, including general information and record fields.

Note: Your instance may use the term Member instead of Participant.

-   This page lists Participant or Member records, which hold information about how people participate in your church. Each person at your church should have one Participant or Member record.
-   This record is an extension of the Contact record. With it, you can emphasize church-specific involvement information and separately secure this information from generic contact data.
-   When you create a Participant record, you automatically add a reciprocal link to the corresponding Contact record. You can edit this information using the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool).
-   Various applications automatically create Participant records, including the Add/Edit Family Tool, Assign Participant Tool, Check-in, and Batch Manager Tool (if you opt to create one).
-   Many Users can work primarily from the Participant record.
-   Use the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool) to add a new Participant that isn't already in the system.
-   You rarely need to delete a Participant record. Instead, use the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool) to remove a Participant record.
-   For the Attendance fields on the Participant record, the routine looks at Event Participant records with a status of 03 Attended or 04 Confirmed and selects the first three records to enter into the Attendance fields. These records may or may not have the same date.

Tip: To walk through an exercise of readiness and considerations, check out the [Participants - Prepare webinar](https://academy.ministrysmart.com/learn/course/ministryplatform-webinar-prepare/ministryplatform-webinar/participants-prepare) in the [MinistrySmart Academy](https://academy.ministrysmart.com/pages/ministryplatform)!

## Record Fields

The Participant record is one of the most customized forms in MinistryPlatform. Churches often add fields to this form to assist with key processes like Guest Outreach & Follow-up and the Membership Process. To customize your Participant page, a SPoC can contact [Support](https://account.acst.com).

Note: The [Participant Engagement routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/participant-engagement-routine) uses some hidden fields on the Participants page, including In Group Life, Is Leading, Is Serving, and Recent Events.

Red Flag Notes

Any notes that your staff should be aware of regarding this Participant. For example, "Not cleared to volunteer with children". Also see [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts) to learn how to visualize data about a person.

Contact

The Contact record associated with this Participant.

Participant Type

This Participant's relationship to the church. For example, "Guest", "Attendee", "Member". SPoCs can customize this drop-down list under Lookup Values > Participant Types or Member Types. See [Participant Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-tracking) for details.

Member Status

A formal categorization for your church family. For example, "Member", "Registered", "Former Member", "Faithful Non-Member", and so on. Use a coach to ensure this list reflects the categories you need for your denomination or church polity without redundancy. See [Participant Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-tracking) for details.

Participant Engagement

How engaged someone is with your church. For example, "Fully Engaged", "Observing", "Lapsing", and so on. Set and updated automatically by a nightly routine. See [Participant Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-tracking) for details.

Warning: Do not edit this field.

Participant Start Date

The date this person started to participate at your church.

Notes

A generic text field where the church can explain changes in this individual's participation over time.

First Attendance, Second Attendance, Third Attendance, and Last Attendance

A read-only field that populates every evening by the [Household Updates Routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/household-updates-routine). You can use these fields to create views.

Background Check Type and Background Check Status

Read-only fields that update in real-time from the most recent [Background Check record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks) for the Participant. You can use this field to create views. Status values include:

-   Needed: The Background Check Status field on the Participant record is blank. This means there is no previous Background Check record for the Participant and the Participant currently serves in a role where they're required to have a Background Check (in a Group with a Group Role with Background Check Required set to Yes).
-   Still Needed: The Background Check Status field on the Participant record is expired. This means the Participant has a previous Background Check and the Participant currently serves in a role where they're required to have a Background Check (in a Group with a Group Role with Background Check Required set to Yes).
-   Clear: The latest Background Check record for the Participant has a status of All Clear set to Yes.
-   Not Clear: The latest Background Check record for the Participant has a status of All Clear set to No. To customize this value, use the COMMON, BackgroundCheckNotClearStatus Configuration Setting.
-   Expired: The Participant's latest Background Check record for has expired based on the date of the Background Check compared to the value set in the COMMON, MonthsTillBackgroundCheckExpires Configuration Setting.
    
    Note: A Not Clear status takes precedence over an Expired status. A Not Clear status will remain after the Not Clear Background Check expires.
    
-   Incomplete: The Participant started their latest Background Check record, but they haven't completed it. The All Clear flag is not set yet.

Background Check Date

A read-only field that updates in real-time from the most recently started [Background Check record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks) for the Participant. You can use this field to create views. If there is no date the last Background Check was returned, the system will use the date it was most recently started instead.

Related concepts  

-   [Participant Record Tabs](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-record-tabs)
-   [Participant Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-tracking)
-   [Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts)
-   [Households or Families](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families)
-   [People Records](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/people-records)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants)

Related tasks  

-   [Remove a Participant from a Contact Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/remove-a-participant-from-a-contact-record)
-   [Delete a Company's Participant Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/delete-a-companys-participant-record)
-   [Assign Participant Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool)
-   [Add/Edit Event Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-event-tool)
-   [Inactivate Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool)
-   [Deceased Person Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/deceased-person-tool)

## Pages in this section

- [Participant Record Tabs](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-record-tabs) — A list of tabs in MinistryPlatform related to the Participant record, including additional tabs you can add if needed.
- [Participant Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participant-tracking) — An overview on the data points you can use to track participants: participant type, member status, and participant engagement.
- [Remove a Participant from a Contact Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/remove-a-participant-from-a-contact-record)
- [Delete a Company's Participant Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/delete-a-companys-participant-record)
- [Participants FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members/participants-faq) — Common questions regarding Participants or Members in MinistryPlatform.
