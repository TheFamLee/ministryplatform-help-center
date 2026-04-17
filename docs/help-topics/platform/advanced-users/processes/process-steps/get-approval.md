---
title: "Get Approval"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/get-approval"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/get-approval"
topic_type: "topicref"
topic_id: "concept-7815"
uuid: "d7a0d440-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:10.580Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Get Approval"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Get Approval"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Get Approval

You must approve this Step Type for the Process to move on to other steps. If you reject the Approval, no other steps will be completed.

For "Get Approval" Step Types, a [task is created](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks) for the User or User Group defined in on the Step record. The User or User Group must review the record they approve. So, you can't click the Complete button in the preview pane of the Task window, but you can go to the associated record and approve from there.

Depending on who needs to approve the record for the step, use one of the following fields:

-   Specific User: One individual needs to approve. This user receives the task OR is listed as the sender if the step sends an email.
-   Supervisor User: If set to Yes, the supervisor of the user who added or edited the record must also approve. This supervisor user receives a task as well.
-   Lookup User: Search a user, such as a primary contact, who needs to approve. To enter a value, use the [table and field lookup convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention). Generally, this value ends in "User_ID" or "User_Account". This user receives the task OR is listed as the sender if the step sends an email.
-   Specific User Group: Any or all users in the User Group need to approve. To determine who in the User Group needs to approve, you can select an option in the Task Completion Rule field:
    -   A Majority (50% or More) Complete: Require at least 50% of the User Group to agree to approve or reject the task. The task won't be complete until at least 50% of recipients reply to it in the same way.
    -   All Users Complete: Require all users in the User Group to agree to approve or reject the task.
    -   At Least One User Completes: Allow any individual user of the User Group to approve or reject the task.

## Single User or User Group?

Let's look at some examples to see when you would select a single User versus a User Group to approve a step.

Manager Matthew needs to approve a staff member's time off request. He wants the supervisor to get an email indicating they need to approve the time off.

-   Get approval from a specific user, the supervisor.
-   The time off request is not approved until the supervisor approves it.

When congregants update their names, Data Quality Dave, Dana, Deila, Daisy, and Darrell give them a quick glance to make sure the new name is appropriate. Only one person in the group needs to approve the name.

-   Get approval from a user group, the Data Quality team, and set the Task Completion Rule to At Least One User Completes.
-   The name change is approved as soon as one member of the user group approves it.

Before an event can display on their church's website, the majority of the Communications Committee (consisting of Connie, Carl, Chris, and Cathy) needs to approve it.

-   Get approval from a user group, the Communications Committee, and set the Task Completion Rule to A Majority (50% or More) Complete.
-   The event is not public on the web until at least two members (out of four) of the user group approve it.

Event Managers Ethan and Emily need to approve all room reservations. Ethan ensures facility staff can set up the room as required. Emily ensures the room use fits the church's vision. Both Ethan and Emily must approve the request.

-   Get approval from a user group, the Event Managers, and set the Task Completion Rule to All Users Complete.
-   The room request is not approved until both Ethan and Emily approve it.
