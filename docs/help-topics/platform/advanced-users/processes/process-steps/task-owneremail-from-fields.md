---
title: "Task Owner/Email From Fields"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/task-owneremail-from-fields"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/task-owneremail-from-fields"
topic_type: "topicref"
topic_id: "concept-1279"
uuid: "0487bb90-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:57.449Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Task Owner/Email From Fields"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Task Owner/Email From Fields"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Task Owner/Email From Fields

This can be one of the following:

-   Specific User
-   Supervisor
-   Lookup User

![Example showing the fields on a Step record](../../../../../../assets/048d87f0-c3e7-11ee-be8e-02421039f189.png)

These are set on the Step record.

Specific User

If the step will always be owned by a specific user, select that user. This user will get the task or be listed as having sent the email (if applicable). You can use a generic user account for steps that run a procedure.

Supervisor User

When set to Yes, the step will assign a task to the supervisor of the user who edited or added the record that caused the process to fire initially.

Lookup User Field

Displays the Lookup User field, which requires a lookup value. Dynamically looks up the user you want to assign the task or list as sending the email based on the main record. Generally, the value in this field ends in "User_ID" or "User_Account" (with or without brackets). This field supports the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention). The starting point for this SQL value must be from the page or table attached to this Process.

Note: It is important to configure this properly.
