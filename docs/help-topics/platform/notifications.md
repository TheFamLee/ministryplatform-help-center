---
title: "Notifications"
description: "A general overview on automated emails, or notifications, in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications"
section: "help-topics"
slug: "help-topics/platform/notifications"
topic_type: "topicref"
topic_id: "concept-3691"
uuid: "d743e730-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:03.525Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
keywords:
  - "notification"
  - "automated email"
  - "automation"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Notifications

> A general overview on automated emails, or notifications, in MinistryPlatform.

MinistryPlatform sends automated emails each day, called notifications. The following information is true of all notifications in this category:

-   These are run through scheduled jobs in the database.
-   You can't see or edit the jobs in MinistryPlatform.
-   You can see messages sent by these notifications in MinistryPlatform. Each time a notification sends a message, it creates a new message record (and recipient record). Recipient records do not display in the message selected for the notification.
-   Notifications are configured using configuration settings.
-   Support for tokens (merge fields) is limited to those specified for each notification.
-   Unless otherwise noted, notification emails come from your DBMail account email. To change the email address associated with your DBMail account, contact [Support](https://account.acst.com).
-   Anyone with access and permissions to your database server can check for errors in SSMS under SQL Server Agent. Simply view the history of the MP Daily or MP Quarter Hour jobs.
-   Professional Services follows particular conventions when configuring these jobs. Only Professional Services or approved technicians should edit these.
-   You can opt to send the notification to the heads of household. If you do, the notification sends to the two heads of household if they have a different email address than the registrant.
    
    Note: The messages automatically adjust to say "Parent of".
    

Check out the related topics for available notifications and instructions to configure each one!

Related concepts  

-   [Reports](https://help.acst.com/en/ministryplatform/help-topics/reports)
-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines)

Related tasks  

-   [Form Response Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/form-response-notification)
-   [Background Check Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/background-check-notifications)
-   [Birthdays Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/birthdays-notification)
-   [Care Case Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/care-case-notification)
-   [Event Registrant Message Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-registrant-message-notification)
-   [Event Reminder Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-reminder-notification)
-   [Event Attendee Message Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-attendee-message-notification)
-   [Group Attendance Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-attendance-notification)
-   [Group Service Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-service-notification)
-   [Message Recap Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/message-recap-notification)
-   [Opportunity Reminder Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/opportunity-reminder-notification)
-   [Opportunity Response Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/opportunity-response-notification)
-   [User Task Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/user-task-notification)

Related reference  

-   [Database Triggers](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/database-triggers)

## Pages in this section

- [Background Check Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/background-check-notifications) — Configure and manage Background Check notifications, detailing notification types, frequency, recipients, and configuration settings.
- [Birthdays Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/birthdays-notification) — Configure and manage birthday notifications, detailing configuration settings, merge fields, and more.
- [Care Case Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/care-case-notification) — Configure and manage Care Case notifications, detailing configuration settings, merge fields, and more.
- [Event Attendee Message Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-attendee-message-notification) — Configure and manage Event Attendee Message notifications, including configuration settings, merge fields, additional notes, and more.
- [Event Registrant Message Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-registrant-message-notification) — The Registrant Message Notification sends to participants registered for an event.
- [Event Reminder Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-reminder-notification) — Registered participants (or their heads of household) receive event reminders before an event.
- [Form Response Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/form-response-notification) — Configure and troubleshoot Form Response notifications sent to contacts who respond to custom forms.
- [Group Attendance Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-attendance-notification)
- [Group Service Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-service-notification)
- [Message Recap Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/message-recap-notification)
- [Opportunity Reminder Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/opportunity-reminder-notification) — Send Opportunity Reminders prior to an Opportunity to Participants with a Response or Heads of Household.
- [Opportunity Response Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/opportunity-response-notification) — The Opportunity Response Notification sends to Participants that responded to an Opportunity.
- [User Task Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/user-task-notification)
