---
title: "Step Escalation"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/step-escalation"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/step-escalation"
topic_type: "topicref"
topic_id: "concept-3741"
uuid: "04a6dc50-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:57.569Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Step Escalation"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Step Escalation"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Step Escalation

To configure a Process Step to escalate to another Step when it isn't completed by the deadline, set the following Process Step fields:

-   Escalation Only: This step is skipped and used only by another step that exceeded the task deadline.
-   Escalate to Step: If the deadline for a task created by this step passes, select the step to which it should escalate.
-   Task Deadline: The deadline in hours by which this task must be completed. The start of the task is when the task was created and the end date is computed based on this value.

## Step Escalation Workflow

Note: A process might contain multiple escalation steps.

1.  Step A is a task with a task deadline.
2.  Step A has an Escalate to Step set to Step A2.
3.  When you complete or approve the Step A task:
    1.  The system skips Step A2.
    2.  The Process invokes Step B, if applicable.
4.  If you complete or approve the task by the time the deadline for Step A arrives:
    1.  The system marks Step A as complete.
    2.  The Process initiates Step A2.
    3.  You must complete or approve Step A2 before the process invokes Step B, if applicable.
