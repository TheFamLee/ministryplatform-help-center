---
title: "Special Considerations"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/special-considerations"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/special-considerations"
topic_type: "topicref"
topic_id: "concept-5028"
uuid: "0445f7a0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:57.094Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Special Considerations"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Special Considerations"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Special Considerations

## Configuration Issues

If your process is configured incorrectly and it encounters an error, the process workflow still submits data changes and may create or alter records. Contact your SPoC for questions or concerns with configuration settings or issues.

## Filtered Pages

If you have a filtered page, remember that workflow processes are table-specific. The workflow process must be on the table that users use to create records for the process to fire.

If you create records outside of the Platform (in widgets, for example), the workflow process always uses the generic, unfiltered page.

## Read-Only Fields

Any fields that begin with an underscore are read-only in the Platform. This includes hidden fields, which begin with a double-underscore. You can update read-only fields using processes, but you can't directly edit them. Since you can't edit them directly, you can't use them as [Trigger Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-fields).

## Responding to Missing Data

Responding to missing information requires special handling, such as a stored procedure to check for complex data relationships and a SQL agent job to run the stored procedure on a set schedule. If this is what you're looking for, you may want to contact [Professional Services](https://help.acst.com/en/ministryplatform/help-topics/support--services/services) to talk through your project.
