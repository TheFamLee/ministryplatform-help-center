---
title: "Care Case Notification"
description: "Configure and manage Care Case notifications, detailing configuration settings, merge fields, and more."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/care-case-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/care-case-notification"
topic_type: "topicref"
topic_id: "reference-3998"
uuid: "c7ea2790-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.691Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Care Case Notification"
keywords:
  - "Notification Template"
  - "Merge Fields"
  - "Configuration Settings"
  - "Hospital Care Case"
  - "Care Cases"
  - "Message Template"
  - "Security Roles"
  - "Recipients"
  - "Frequency"
  - "Care Case Notification"
  - "notification"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Care Case Notification

> Configure and manage Care Case notifications, detailing configuration settings, merge fields, and more.

-   Frequency: Daily, if there are Care Cases to include in the content (see below) and there are people with Care Case security roles.
-   Recipients: Contacts of users with Care Connect Case Administrator or Care Connect Case Manager security roles.
-   From/Reply To: Based on information in the message template's From and Reply To fields. If the template is blank, it comes from [Support](https://account.acst.com).
-   Contents:
    -   New (created)
    -   Updated (the Description field only)
    -   Closed (end dated)
    -   Care Cases that occurred in the last 24 hours
    -   Any hospital Care Case type that is currently open or was created, had the description updated, or was end-dated in the last 24 hours.
-   How to Stop: Set the SERVICES, CareCaseNotificationTemplateID configuration setting to 0 (zero) to turn off Care Case notifications.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: None.
-   Configuration Settings: The SERVICES, CareCaseNotificationTemplateID configuration setting specifies which template to use for notifications.
-   Merge Fields Supported:
    -   Subject: [Current_Date].
    -   Body: [New_List], [Updated_List], [Closed_List], [Hospital_List].
-   Initial Configuration: None.
-   Optional Configuration: Modify the message as needed.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)
