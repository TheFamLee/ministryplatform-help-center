---
title: "Assign a Task"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/assign-a-task"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/assign-a-task"
topic_type: "topicref"
topic_id: "concept-2315"
uuid: "d7a82740-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:53.600Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Assign a Task"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Assign a Task"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Assign a Task

The Assign a Task Step Type is one of the simplest of the five types. An Assign a Task step means that you create a task for the individual defined in the Task Owner section of the Step record.

For example, we want someone to call a church attendee who asked about joining small groups. We want this staff person to receive an email that they need to go into MinistryPlatform to perform this action. The first step sends the team member an email and the second step should be the Assign a Task step.

All Tasks must be assigned to a User record.

![](../../../../../../assets/d7ada580-c3e6-11ee-be8e-02421039f189.png)

-   Specific User: If the same user should always be assigned the task, select them in this field. Make sure they have an email address on their Contact record so they can receive any relevant notifications.
-   Lookup User Field: To look up a user, use the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention) to find the User_ID record. This must be configured properly. It may be on the record itself or could be one or two tables removed. Generally, the value in this field ends in User_ID. You must also ensure the Contact records used by the lookup have valid email addresses. For steps on how to do this, see [Create a Dynamic User Lookup](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/create-a-dynamic-user-lookup).

Important: If there is a value in the Lookup User field, the email sends to that contact, even if you also add a contact in the Specific User field. So if you want to send an email a specific contact, make sure the Lookup User field is empty.
