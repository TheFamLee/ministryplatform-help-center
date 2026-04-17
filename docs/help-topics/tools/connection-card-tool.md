---
title: "Connection Card Tool"
description: "Learn more about the Connection Card tool, including configuration settings, storage, and instructions to add information."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/connection-card-tool"
section: "help-topics"
slug: "help-topics/tools/connection-card-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_connection_card"
uuid: "e3a5eaa0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:47.202Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Connection Card Tool"
keywords:
  - "tool"
  - "tools"
  - "connection card"
  - "milestone"
  - "opportunity"
  - "event registration"
  - "feedback"
  - "publication"
  - "contact"
  - "follow up"
  - "follow-up"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Connection Card Tool

> Learn more about the Connection Card tool, including configuration settings, storage, and instructions to add information.

With the Connection Card tool, you can log multiple contact points for one person at the same time. It's most commonly used to log information that visitors or other attendees provide through connection cards at the back of your pews, seats, worship folders, or bulletins.

-   Through the Connection Card tool, you log the following records for one person simultaneously:
    -   Up to eight [milestone](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/journeys--milestones) records (faith commitment, baptism, and so on).
    -   Up to eight [opportunity](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities) records for active opportunities (visitor, first impressions, service opportunities, and so on).
    -   Up to eight [event registrations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants) for an event ending between the past 30 days and the next 60 days.
    -   Up to eight [feedback](https://help.acst.com/en/ministryplatform/help-topics/platform/care/prayer--feedback) records with a note of up to 2,000 characters.
    -   Up to eight [publication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) subscriptions.
-   You can use information with [processes](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) to automatically contact the person or cue a staff person or volunteer to follow up.
-   You can launch the tool from multiple pages with or without a selection, or from an open record.
-   If launched from a selection or open record, the tool defaults to updating those records. To search for another individual to update, check the search option.
-   If launched without a selection, you can search for the person to update. Just begin typing the last name and predictive text will take it from there!
-   To add information, click the + and record name. The relevant fields open above the record name. Click the title again to add additional information in the same category. Clicked too soon? Click the X on the right side of the fields to close the option.
-   After saving, the form reloads, saving all selections except the name. This way, you can add the same information for another person.
-   To clear the form and start from scratch, click Reset Form.

![Connection Card tool example showing a search for a person and the information you can add](../../../assets/e3ad1690-c3e6-11ee-be8e-02421039f189.png)

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

Related reference  

-   [Connect Card](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/connections/connect-card)

## Connection Card Tool Configuration Settings

This tool relies on several configuration settings:

[Milestone](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/journeys--milestones) Records

Set the On Connection Card field to Yes.

[Opportunity](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities) Records

Set the On Connection Card field to Yes. The opportunity must also be current (either no date specified or future date in the Opportunity Date field).

[Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event) Records

Set the On Connection Card field to Yes. The event must have ended in the past 30 days or end in the next 60 days.

Feedback Types

Create or updated in System Lookups > Feedback Types. For example, comment or prayer request.

Publications

Set the On Connection Card field to Yes.

Programs

Milestones and feedback (such as "[Site] Worship Service") and set the On Connection Card field to Yes.

## Add Connection Card Information

1.  Go to an open record or relevant page.
2.  Click Tools, then click Connection Card.
3.  In the Congregation drop-down list, select a congregation.
4.  In the Effective Date field, enter the date you want to reflect on the records. The current date is filled in automatically.
5.  Add the relevant record information.
    
    -   Click Add Milestone to add the appropriate milestone, program, and any notes.
    -   Click Add Opportunities to add the opportunity name and any notes.
    -   Click Add Events to add the event name, participant status, and any notes.
    -   Click Add Feedback to add the feedback type and visibility level. Optionally, add a program and any notes.
    -   Click Add Publication Subscription to add a publication.
    
6.  Click Save.
    
    The form reloads, saving all selections except the name so you can add the same information for another person.
    
7.  To clear the form and start from scratch, click Reset Form.

## Connection Card Information Storage

In MinistryPlatform, information logged through the Connection Card tool is stored in the following locations:

Milestone

-   The Milestones tab on the participant record
-   People Lists > Milestones Assigned
-   The Participants tab of the milestone record

Opportunity

-   The Participants tab of the opportunity record
-   People Lists > Responses
-   The Responses tab of the participant record

Event Registration

-   The Events tab of the participant record
-   People Lists > Event Participants
-   The Participants tab of the event record

Feedback

-   Care Cases > Prayer & Feedback
-   The Prayer & Feedback tab of the Contact record

Note: The Feedback Entry Title field includes the contact name.

Publications

-   Communications > All Subscriptions
-   The Subscribers tab of the publication record
-   The Subscriptions tab of the contact record

Related concepts  

-   [Journeys & Milestones](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/journeys--milestones)
-   [Opportunities](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities)
-   [Event Series & Registration](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-series#concept-9396)
-   [Prayer & Feedback](https://help.acst.com/en/ministryplatform/help-topics/platform/care/prayer--feedback)
-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
