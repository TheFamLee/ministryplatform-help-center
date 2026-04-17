---
title: "Create a Process (Walkthrough)"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/create-a-process-walkthrough"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/create-a-process-walkthrough"
topic_type: "topicref"
topic_id: "task-314"
uuid: "03f1bd20-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:03.492Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Create a Process (Walkthrough)"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Create a Process (Walkthrough)"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Create a Process (Walkthrough)

Important: A misconfigured process can cause many errors and prevent data from saving in your system. Make sure to carefully and correctly set up your process to prevent data loss.

Want help setting up your process? [Professional Services](https://help.acst.com/en/ministryplatform/help-topics/support--services/services) can help!

In this example, we'll accomplish two goals:

-   Send an email to any person that responded to an Opportunity.
-   Assign a task to the person responsible for that Opportunity so they can follow up with the person who responded.

1.  In the navigation menu, click Administration > Processes.
2.  Click New Process.
3.  Complete the Process fields:
    
    -   Process Name – Response Process.
    -   Process Manager – The user responsible for the process.
    -   Active – Leave this set to No until you're done building the process and are ready to test. If it's set to Yes, unintended problems could occur with incorrect data.
    -   Description – When someone submits a response to an Opportunity, send an email to a respondent and assign a Task to the Primary Contact of the Opportunity.
    -   On Submit – You can leave this field blank in our example.
    -   On Complete – You can leave this field blank in our example.
    -   Trigger Fields – When do you want the process to run? In this case, we want it to run any time someone creates a Response record and can leave this field blank. But to prevent the process from firing if we edit the record, we could add "Opportunity_ID" to this text box. That is because Opportunity ID is a valid field on the Responses page, and we want the workflow to fire again if we picked the wrong Opportunity by accident.
    -   Dependent Condition – This is the condition that must be True for a process to fire. In this example, you can leave this blank. This field does not support the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention).
    -   Trigger On Create – Set to Yes if you want this process to fire when you create a new record.
    -   Trigger On Update – Set to Yes if you want this process to fire when you update an existing record.
    -   Table Name – This describes the specific Table in MinistryPlatform that you want the process to analyze. In our example, we want to do something every time someone responds to an Opportunity and we should choose the Responses Table.
        
        Note: If we chose the Opportunities Table, the process would only trigger when someone created a new opportunity, which is not what we're trying to do.
        
    
4.  Click Save.

Next, you can set up your steps.

## Set Up Steps

The first step in the Process is to email the person who responded. Then, you'll want the Process to assign a Task to the Opportunity's Primary Contact. Here's how to set up those steps.

1.  Open the Process record you created.
2.  Add the first Step:
    1.  On the Steps tab, click New Step.
    2.  Complete the Step fields:
        
        -   Step Name: Email Acknowledging Response.
        -   Instructions: An email sends within five minutes of someone creating this Task if the person has a valid email address in their Contact record.
        -   Order: 1
        -   Task Owner/Email From: Specific User. A Specific User field displays.
        -   Specific User: Set the specific user account as the sender of this message.
            
            Tip: Choose a generic account like "Administrator, Church".
            
        -   Step Type: 4. Send an Email.
        -   Send Email To: Lookup Contact.
        -   Email Template: Select the email template you want to use.
        -   Email To Contact : Participant_ID_Table.Contact_ID.
        
    3.  Click Save.
3.  Add the second Step:
    1.  On the Steps tab, click New Step.
    2.  Complete the Step fields:
        
        -   Step Name: Follow-up on Response.
        -   Instructions: A person responded to an Opportunity and you are the designated Contact. Review the response and follow up.
        -   Order: 2
        -   Task Owner/Email From: Lookup User.
        -   Lookup User Field : Participant_ID_Table_Contact_ID_Table.[User_Account].
        -   Step Type: 2. Assign a Task.
        
    3.  Click Save.

You can test your Process to ensure you set everything up correctly.

## Testing your Process

At this point, you've created the Process record and two associated Step records. Before turning on the Process, you should create a view on the page your Process fires from to test your dependent condition, if applicable. To do this, copy the SQL into the Filter Clause of the SQL view. You shouldn't see any errors when you save the view, and you should only see the records (if any) that match your criteria.

You're ready to set Process to Active to Yes and create a Response record in the Platform. After you receive a Response, you should see a task assigned to the designated Contact from the Opportunity, and email should go to the Participant who created the Response. If you manually create the Response in the Platform, be sure to click the Submit button.

Remember: If there are any issues, turn off the Process right away and start troubleshooting.
