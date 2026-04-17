---
title: "Notifications"
description: "MinistryPlatform Notifications are automated emails triggered by platform events — such as group meetings, event registrations, form submissions, and task assignments — and are configured through message templates, merge fields, and SERVICES configuration settings."
section: "help-topics"
path: "docs/help-topics/platform/notifications"
type: "section-index"
page_count: 13
source: MinistryPlatform Help Center (ACS Technologies)
---

# Notifications

MinistryPlatform Notifications are automated, system-driven emails sent to contacts, group leaders, staff, and volunteers in response to specific platform activity. Each notification has defined recipients, a configurable frequency, a message template with merge fields, and one or more SERVICES configuration settings that control whether and how it runs. Notifications are sent via MinistryPlatform's internal messaging engine (Platform) or DBMail, and most are logged to the Messages page for auditing. Turning a notification off is typically accomplished by setting its template ID configuration setting to 0.

## Key concepts

- **Message templates and merge fields** — Every notification references a message template stored in MinistryPlatform. Templates support merge fields (e.g., `[Nickname]`, `[Church_Name]`, `[Task List]`) that pull live data at send time. Subject and body fields may support different merge fields.
- **SERVICES configuration settings** — Each notification is governed by one or more `SERVICES` (or `CLOUDAPPS`) configuration settings that specify the template ID, frequency, weekday, or other behavior. Setting a template ID to `0` disables the notification.
- **Frequency and scheduling** — Notifications run on schedules ranging from every 15 minutes (Form Response) to daily (attendance reminders, task reminders, birthday emails) to weekly (background checks, service notifications). The server schedule for some notifications is set during implementation and can only be changed by contacting Support.
- **Recipients and eligibility** — Recipients are determined by platform records: group primary contacts, event participants, opportunity respondents, care case contacts, etc. Most notifications require the recipient to have a valid email address and at least one security role.
- **Logging** — Most notifications are logged to the Messages page with full recipient lists and are recorded in the audit log.

## Pages

### Events and registrations

- [Event Attendee Message Notification](event-attendee-message-notification.md) — Sends a message to attendees of recent events based on event primary contact configuration and message frequency settings.
- [Event Registrant Message Notification](event-registrant-message-notification.md) — Sends to participants registered for an event; distinct from the attendee message in scope and trigger.
- [Event Reminder Notification](event-reminder-notification.md) — Sends pre-event reminders to registered participants or their heads of household before the event occurs.

### Groups and serving

- [Group Attendance Notification](group-attendance-notification.md) — Daily notification to group primary contacts reminding them to post attendance for meetings in the past 24 hours; also drives the nightly routine that creates the group's next scheduled meeting.
- [Group Service Notification](group-service-notification.md) — Weekly (Wednesdays) email to group servants and leaders whose group is scheduled to serve in the coming week; requires Send Service Notification to be set to Yes on the Group record.
- [Opportunity Reminder Notification](opportunity-reminder-notification.md) — Sends pre-opportunity reminders to participants with a response or their heads of household before an opportunity occurs.
- [Opportunity Response Notification](opportunity-response-notification.md) — Sends a confirmation to participants after they respond to an opportunity.

### People and care

- [Birthdays Notification](birthdays-notification.md) — Daily email notifying designated recipients of upcoming contact birthdays; configurable by participant type, with support for personalization merge fields.
- [Care Case Notification](care-case-notification.md) — Notifies appropriate recipients (e.g., care team members) when a care case is created or updated; configurable by security role and frequency.
- [Background Check Notifications](background-check-notifications.md) — Two independent weekly notifications: one summarizing background check statuses for the person who submitted them, and one alerting ministry primary contacts of group participants whose background checks are expired or missing.

### Forms and tasks

- [Form Response Notification](form-response-notification.md) — Sends a confirmation email to contacts who submit a standalone custom form via the Custom Form widget; runs every 15 minutes and applies only to standalone forms (not event, pledge, or opportunity forms).
- [Message Recap Notification](message-recap-notification.md) — Sends two recap emails to message authors after they send a bulk email to more than the configured recipient threshold.
- [User Task Notification](user-task-notification.md) — Daily email listing all outstanding (dated, incomplete) tasks for any secured user with open tasks; strongly recommended to keep enabled as a core operational workflow tool.

## Typical workflows

- **Configuring a notification** — Identify the notification's SERVICES template ID setting, assign or create a message template, add the appropriate merge fields to the subject and body, then verify recipient eligibility requirements (valid email, security role, field flags such as Send Attendance Notification = Yes).
- **Disabling a notification** — Set the notification's SERVICES template ID configuration setting to `0` (zero). For group- or record-level control, use the toggle field on the individual record (e.g., Send Attendance Notification = No on the Group record).
- **Troubleshooting a missed notification** — Check that the recipient has a valid email and security role, confirm the controlling flag on the record is set correctly, verify DBMail is operational, and check the recipient's spam folder. For Form Response, confirm the Notification Sent field is No and the form is standalone.

## Related sections

- [Tasks](../tasks/README.md) — The User Task Notification depends on tasks assigned to secured users; see the Tasks section for creating and managing task records.
- [Events](../events/README.md) — Event-based notifications reference event participant records and event primary contacts configured in the Events section.
- [Groups](../groups/README.md) — Group Attendance and Group Service notifications are governed by settings on Group records covered in the Groups section.
- [Care Cases](../care/README.md) — Care Case Notification configuration relates to care case record management documented in the Care section.
