---
title: "Birthdays Notification"
description: "Configure and manage birthday notifications, detailing configuration settings, merge fields, and more."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/birthdays-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/birthdays-notification"
topic_type: "topicref"
topic_id: "reference-480"
uuid: "d75c0310-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:36.322Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Birthdays Notification"
keywords:
  - "Personalization"
  - "Logging Recipients"
  - "Daily Frequency"
  - "Notification Template"
  - "Merge Fields"
  - "Configuration Settings"
  - "Send Birthday Email"
  - "Participant Type"
  - "Email Notifications"
  - "Birthday Notifications"
  - "notification"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Birthdays Notification

> Configure and manage birthday notifications, detailing configuration settings, merge fields, and more.

-   Frequency: Daily.
-   Recipients: Any active participant with an email and a participant type that has the Send Birthday Email field set to Yes.
-   Contents: An email wishing the recipient a happy birthday.
-   How to Stop: On the participant type record, set the Send Birthday Email field to No, or set the SERVICES, BirthdayNotificationTemplateID configuration setting to 0 (zero) to turn off birthday notifications.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: Daily, the template message is copied. Recipients are logged.
-   Configuration Settings: SERVICES, BirthdayNotificationTemplateID specifies which message template to use for notifications.
-   Merge Fields Supported:
    -   Subject: [Nickname].
    -   Body: [Nickname].
-   Initial Configuration: Edit each participant type so that the Send Birthday Email field is set to Yes.
-   Optional Configuration: Edit the message as needed. Change the From contact to an appropriate record.

Tip: Want to get more personal? Create a view on the Group Participants page that displays a person's name, home address, birthday, and their group and role. Set up a notification for the ministry leader and let them send a handwritten note!

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)
