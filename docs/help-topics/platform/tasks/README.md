---
title: "Tasks"
description: "Documentation for creating, assigning, viewing, completing, resubmitting, and clearing tasks in MinistryPlatform."
section: "help-topics"
path: "docs/help-topics/platform/tasks"
type: "section-index"
page_count: 6
source: MinistryPlatform Help Center (ACS Technologies)
---

# Tasks

Tasks are actionable items assigned to a user or user group, prompting them to take a specific action on a record or complete a general to-do. Most tasks in MinistryPlatform are generated automatically by processes — for example, when a Response record is created or when an event awaits approval — but staff can also create tasks manually. Tasks appear on the assignee's Home dashboard under the My Tasks tab, and when linked to a record they also appear in that record's Tasks panel. This section covers the full task lifecycle: creating, assigning, viewing, completing, resubmitting, and clearing tasks, as well as resolving rejected tasks that are blocking process workflows.

## Key concepts

- **Task** — A work item with a title, assignee (user or user group), optional start date, and due date. Tasks can be attached to a specific record for context.
- **Assigned To** — The individual user or user group responsible for acting on the task. Group tasks require a "Complete When" setting defining how many group members must respond.
- **Complete When** — For group-assigned tasks: defines completion criteria as at least one user, a majority (50%+), or all users completing the task.
- **Process-generated task** — Most tasks are created automatically when a process step fires. These tasks are tied to a Process Step ID and may have dependent conditions that must be satisfied to resubmit after rejection.
- **Rejected task** — A task that a user declined. Rejected tasks that are part of a process must typically be resubmitted (not just cleared) to allow the process to continue firing.
- **Resubmit** — The act of satisfying a process's dependent conditions so that a rejected task is re-triggered. Unresolved rejected tasks block related processes from running.
- **Clear / Hide** — Administrators can mark a task Complete via the User Tasks page to clear it; individual users can hide a rejected task from their dashboard so it no longer generates reminders.

## Pages

- [manually-add-a-task.md](manually-add-a-task.md) — Instructions for creating a task manually, either attached to an open record or as a standalone item from the Home dashboard; includes definitions for all task fields.
- [assign-a-task.md](assign-a-task.md) — Steps to assign a new task to a user or group and to reassign an existing task to a different individual; notes limitations on reassigning rejected process tasks.
- [view-a-task.md](view-a-task.md) — Describes the three ways to locate a task: from My Tasks on the Home dashboard, from Communications > User Tasks, and from the Tasks panel on a related record.
- [complete-a-task.md](complete-a-task.md) — Instructions for completing a single task or multiple tasks at once; includes guidance on resolving rejected tasks and when to use Resubmit instead.
- [resubmit-a-task.md](resubmit-a-task.md) — Explains how to identify the process and dependent conditions behind a rejected task and satisfy them so the task can be resubmitted and the process can continue.
- [clear-or-hide-a-task.md](clear-or-hide-a-task.md) — Covers administrator-level task clearing via the User Tasks page and individual-level task hiding from the My Tasks tab for tasks that do not need to be resubmitted.

## Related sections

- `docs/help-topics/platform/advanced-users/processes` — Processes are the primary source of automatically generated tasks; understanding process steps and dependent conditions is essential for resubmitting rejected tasks.
- `docs/help-topics/platform/opportunities` — The default Response Follow-Up Process assigns tasks to the contact person on an Opportunity record when a Response is created.
- `docs/help-topics/platform/routines` — Routines and processes work together to automate task generation across the platform.
