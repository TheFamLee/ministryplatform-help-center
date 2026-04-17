---
title: "User Task Notification"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/user-task-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/user-task-notification"
topic_type: "topicref"
topic_id: "reference-5428"
uuid: "ca185230-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:36.706Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "User Task Notification"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A general overview on automated emails, or notifications, in MinistryPlatform."
  - "User Task Notification"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# User Task Notification

CAUTION: We strongly discourage turning off this notification. The Task Notification email is an essential part of using MinistryPlatform. It is a critical step to ensure that tasks are seen, addressed, and completed in a timely manner to keep your ministry moving!

This notification sends emails to users with outstanding tasks.

-   Frequency: Daily.
-   Recipients: Any secured user with outstanding tasks.
-   From/Reply To: The From and Reply To contacts on the Template record.
-   Contents: A list of the user's open tasks (current and past) with a link to the task or record associated with the task.
    
    Note: Tasks without dates are not included, as they are not considered outstanding.
    
-   How to Stop: Set the SERVICES, TaskNotificationTemplateID configuration setting to 0 (zero) to turn off Task Notifications.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: MinistryPlatform logs messages using the Audit Log and All Recipients.
-   Configuration Settings: The SERVICES, TaskNotificationTemplateID configuration setting specifies which template to use for notifications.
-   Subject Line: This is derived from a stored procedure, and anything in a template overwrites to: "[Count Total of User_Tasks] Task(s) Outstanding for [Display_Name]".
-   Merge Fields Supported: [Nickname], [Task List], [BaseURL].
    
    Note: Merge fields are only available in the body of the email.
    
-   Initial Configuration: None.
-   Optional Configuration: Modify the message as needed.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)
-   [Tasks](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks)

## Correct Old User Tasks

Ensure your users complete the appropriate tasks.

Any person with a user role and an incomplete task receives these emails. If you have just given volunteers a role, they may receive old tasks sent to them through this process. You can correct this.

1.  Go to the User Tasks page.
2.  Select the outstanding tasks for the appropriate users.
3.  From the Actions menu, select Complete.
4.  Select the Complete option.
5.  Click Complete.
