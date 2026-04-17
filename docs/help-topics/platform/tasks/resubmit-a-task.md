---
title: "Resubmit a Task"
description: "You can resubmit a process task that has been rejected but can't be deleted, cleared, or hidden."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/tasks/resubmit-a-task"
section: "help-topics"
slug: "help-topics/platform/tasks/resubmit-a-task"
topic_type: "topicref"
topic_id: "task-5085"
uuid: "f57edb10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:46.779Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Tasks"
  - "Resubmit a Task"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A brief overview of tasks, including their types, assignment methods, and status indicators."
  - "You can resubmit a process task that has been rejected but can't be deleted, cleared, or hidden."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Resubmit a Task

> You can resubmit a process task that has been rejected but can't be deleted, cleared, or hidden.

Important: It is important to resolve rejected tasks. Unless resolved, rejected tasks prevent any process from firing that would otherwise fire.

Tasks confirm that something has been achieved. Tasks are only designed to complete if a specific outcome is recorded. Instead, tasks confirm that an action was taken. So, even if a task was rejected, that rejection is still seen as action. So, most of the time, you must resubmit a task so that it triggers the process again.

To trigger the process that resubmits a task, a SPoC needs to identify the process that created the task and the related dependent fields and conditions.

1.  In the navigation menu, click Communications > User Tasks.
2.  Open the appropriate Task record.
3.  Note the number in the Process Step ID field.
4.  In the navigation menu, click Administration > All Steps.
5.  Find the Step Record that corresponds to the Step ID number you previously noted.
    
    Tip: Create a view that displays the Process Step ID.
    
6.  Open the Step record, and use the jump link to go to the associated Process record.
7.  In the Process record, review the dependent field and dependent conditions. This should help you determine what must change on the record to resubmit the task.

Once you do so and resubmit the task, the rejected status disappears, and you can complete the task.

Related tasks  

-   [Manually Add a Task](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks/manually-add-a-task)
-   [Assign a Task](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks/assign-a-task)
-   [Clear or Hide a Task](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks/clear-or-hide-a-task)
-   [Complete a Task](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks/complete-a-task)
