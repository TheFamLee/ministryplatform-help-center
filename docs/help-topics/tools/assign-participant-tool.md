---
title: "Assign Participant Tool"
description: "Learn more about the Assign Participant tool in MinistryPlatform, including instructions to assign participants."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool"
section: "help-topics"
slug: "help-topics/tools/assign-participant-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_assign_participant"
uuid: "d15ab060-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:39.251Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Assign Participant Tool"
keywords:
  - "tool"
  - "tools"
  - "assign participant tool"
  - "assign participant"
  - "registration"
  - "participant"
  - "participant management"
  - "manage participants"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Assign Participant Tool

> Learn more about the Assign Participant tool in MinistryPlatform, including instructions to assign participants.

Sometimes MinistryPlatform initially matches registrations by anonymous users to the default contact record rather than an actual participant. With the Assign Participant tool, you can review and assign these registrations to an appropriate participant record.

-   The Assign Participant tool is available on the Events and Event Participant pages.
-   You can launch the tool from an open record or from the grid layout with or without a selection of records.
-   When you assign the correct participant, the following records update if they are associated with the event:
    -   Invoices
    -   Invoice detail
    -   Payments
    -   Form responses
    -   Group participants
-   The Assign Participant tool suggests matches based on:
    -   First name or nickname
    -   Last name
    -   Mobile phone or email address
-   For events in a series, the tool only assigns the event participant record for the event the person is registered. The [Data Quality routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/data-quality-routine) then adds the participant to future events.
-   Users can assign the participant to one of the matches suggested by the tool or create a new participant record. If you create a new participant record, MinistryPlatform creates new contact, participant, and household records.
-   When you assign an event participant to a Participant record, if the notes on the Event Participant record exactly match the notes on the Invoice and Payment records, then the Invoice and Payment records update to link the participant to the appropriate contact. If the notes do not match, the system assumes the event participant and the payer are two different people, so the invoice and payment records do not update to associate to the contact.
    -   The only exception to this is minor registrations. Since the notes will never match for minor registrations, the Invoice and Payment records remain associated with the Default Contact, unless a new parent/payer is created (along with a new Participant record being created for the minor).
-   This tool also updates the product group participant if it is in use. Be sure to adjust or confirm any changes in data and use the [Add/Edit Family tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool) with the Assign Participant tool to update your data.
-   The audit log records all changes.
-   The Assign Participant tool works for any event, so hunt down past events and resolve those old default contacts.

![The Assign Participant tool showing the selected default contact along with notes about the record and possible matches](../../../assets/d1620360-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Assign Participants

Note: The Assign Participants tool also updates the product group participant if there is one. Adjust or confirm any data changes and use the [Add/Edit Family tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool) with this tool to update your data.

1.  Launch the tool from the Events page, an event record, or the event participants record.
2.  Click Tools, then click Assign Participant.
3.  If you didn't already select an event, search for it now.
4.  Select a default contact event participant from the drop-down menu.
5.  If a match exists:
    1.  Click Assign next to the correct participant.
6.  If a match does not exist:
    1.  Click Create New Participant.
    2.  Enter any additional information as appropriate. Most fields auto-fill from the Notes field.
    3.  Click Create Participant. The Congregation field auto-fills with the congregation of the event.
7.  Repeat these steps as needed.
8.  Close the tool.

You've assigned event registrations to the correct participant record.

Related concepts  

-   [Participants or Members](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members)

Related tasks  

-   [Add/Edit Event Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-event-tool)
