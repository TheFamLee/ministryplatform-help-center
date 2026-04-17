---
title: "Create a Dynamic Contact Lookup"
description: "Use the following steps to generate the specifically formatted string to both assign a dynamic user a task and email contacts."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/create-a-dynamic-contact-lookup"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/create-a-dynamic-contact-lookup"
topic_type: "topicref"
topic_id: "task-5405"
uuid: "04b24e00-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:03.453Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Create a Dynamic Contact Lookup"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Use the following steps to generate the specifically formatted string to both assign a dynamic user a task and email contacts."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Create a Dynamic Contact Lookup

> Use the following steps to generate the specifically formatted string to both assign a dynamic user a task and email contacts.

1.  Go to the MinistryPlatform page your process is tied to (the value in the Table Name field on the Process record).
2.  Launch the Advanced Search tool used to build user views.
3.  Using the field tree on the left, identify the field you want to select.
    
    My process runs on the Responses table. I want to identify the person who responded and send them an email using one of the steps ([see a full example for creating a process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/create-a-process-walkthrough)).
    
    1.  Go to the Contact record and expand the folder.
    2.  Double-click the Contact_ID field to select it.
4.  Add the fields you want to the Advanced Search view.
5.  Click SQL View on the Advanced Search tab. This view provides the special character string you need for the Process Step.
6.  Remove the field alias, which includes the everything after the AS keyword.
    
    Following the example above, this value is correct:
    
    ```
    Participant_ID_Table_Contact_ID_Table.[Contact_ID]
    ```
