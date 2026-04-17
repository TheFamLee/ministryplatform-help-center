---
title: "Run Procedure"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/run-procedure"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/run-procedure"
topic_type: "topicref"
topic_id: "concept-8272"
uuid: "d7ba28a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:32.919Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Run Procedure"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Run Procedure"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Run Procedure

Process Steps can run a SQL statement. Enter a complete and valid T-SQL statement in the SQL Statement field. Note that the statement is limited to 1,000 characters.

You can use the following tokens as parameters in your query:

-   dp_RecordID – The ID of the record invoked by workflow.
-   dp_UserID – The User record ID of the user set in the step's Task Owner.
-   dp_DomainTime – Represents the current time according to the Time Zone set in the Domain record.

For example, let's say you want to create a Milestone record when someone fills out a custom form. You can use a Process with a Run Procedure step to do this! On the Process Step record, the SQL Statement would look like this:

```
INSERT INTO Participant_Milestones 
    (Participant_ID
    ,Milestone_ID
    ,Date_Accomplished
    ,Program_ID
    ,Domain_ID
    ,Notes)
SELECT 
    P.Participant_ID
    ,83
    ,GETDATE()
    ,2
    ,1
    ,'Completed XYZ Form'
FROM Participants P
WHERE P.Contact_ID =
    (SELECT FR.Contact_ID
    FROM Form_Responses FR
    WHERE FR.Form_Response_ID = dp_RecordID)
```

Note: This example is just for demonstration purposes. To use this statement, you'd need to edit the values in the SELECT clause to substitute the relevant Milestone_ID, Program_ID, and text for the Notes field. For help writing valid SQL statements in this field, you can work with Professional Services.
