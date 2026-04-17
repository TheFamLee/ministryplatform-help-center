---
title: "Create a Dynamic User Lookup"
description: "Generate the specifically formatted string to both assign a dynamic user to a task and email contacts."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/create-a-dynamic-user-lookup"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/create-a-dynamic-user-lookup"
topic_type: "topicref"
topic_id: "task-6611"
uuid: "04b81a60-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:10.451Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Create a Dynamic User Lookup"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Generate the specifically formatted string to both assign a dynamic user to a task and email contacts."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Create a Dynamic User Lookup

> Generate the specifically formatted string to both assign a dynamic user to a task and email contacts.

1.  Go to the MinistryPlatform page your process is tied to (the value under Table Name on the Process record).
2.  Open the Views/Advanced Search tool.
3.  Using the field tree on the left, identify the field you want to select.
    
    My Process runs on the Responses table. I want to identify the person who responded and send them an email using one of the steps ([see a full example for creating a process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/create-a-process-walkthrough)).
    
    1.  Go to the Contact record and expand the folder.
    2.  Go to the User Account record and expand the folder.
    3.  Double-click to select the User Account field.
4.  Click SQL View on the Advanced Search tab. This view provides the special string you need for the Process Step.
    
    Note: MinistryPlatform uses [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention) when referring to other fields and tables in the database.
    
5.  Remove the field alias, which includes everything after the AS keyword.
    
    Following the example above, these values are correct:
    
    ```
    Participant_ID_Table_Contact_ID_Table.[User_Account]
    ```
    
    or
    
    ```
    Participant_ID_Table_Contact_ID_Table_User_Account_Table.[User_ID
    ```
    
    Warning: If you use these fields, you must ensure the field is always valid. In other words, to email the person who responded to an opportunity, this method maps to their Contact record. If that Contact record does not have a valid email address, the Process fails. Similarly, if you assign a task to the Opportunity's primary contact, you must confirm that everyone listed as a Primary Contact of an Opportunity has a valid User Account record. Otherwise, the task won't assign correctly.
