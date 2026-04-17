---
title: "Group Service Notification"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-service-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/group-service-notification"
topic_type: "topicref"
topic_id: "reference-3729"
uuid: "d0f38a20-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:50.510Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Group Service Notification"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A general overview on automated emails, or notifications, in MinistryPlatform."
  - "Group Service Notification"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Service Notification

-   Frequency: Weekly on Wednesdays.
-   Recipients: Group servants and leaders in Groups scheduled to serve in the next week and registered for the Event. Send Service Notification must be set to Yes for the Group. See [Services & Service Types](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/services--service-types) to learn more about Event Services.
-   Contents: A list of events for which people can serve. Each event has a link where Users can post attendance.
-   How to Stop: Set Send Service Notification to No. Set the SERVICES, ServiceNotificationTemplateID configuration setting to 0 (zero). If a single servant or leader doesn't want reminders, set the Bulk Email Opt Out option to Yes on their Contact record.
-   Method for Sending:MinistryPlatform.
-   Logging in Messages: None.
-   Configuration Settings: The SERVICES, ServiceNotificationTemplateID configuration setting specifies the Template to use for notifications.
-   Merge Fields Supported: [Nickname], [Upcoming_Service_Listing].
-   Initial Configuration: Set Groups to Send Service Notification. Be sure to relate groups to future events.
-   Optional Configuration: Modify the message as appropriate.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)
