---
title: "Send a Text"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/send-a-text"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/send-a-text"
topic_type: "topicref"
topic_id: "concept-5756"
uuid: "049a3220-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:55.537Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Send a Text"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Send a Text"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Send a Text

-   This [Process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) step can send a text to exactly one mobile phone number. You must designate the mobile phone number on a Contact record. For example, you can text a Contact to confirm they filled out a form or registered for an event. That text sends to the mobile number on their Contact Record, not the mobile number provided as a form response (if they're different).
-   If there is a Specific User set on the Process, that User is the sender. If not, the message sends from the Process Owner. In either case, the Message actually sends from the Outbound SMS Number that has Default set to Yes on the Outbound SMS Numbers record.
-   If there is an image attached to your text message template, it will be included with the text message.

## Merge Fields

If you plan to use merge fields in the text message, remember that only some merge fields are allowed.

Note: Any Data Fields you include in your template must be within brackets and must have the same format as the Data field (including any underscores).

-   Data Merge Fields: The field list for the Table Name associated with the Process are available as [Data Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields). You can identify these as the column headers on the All Records view of the page set in the Table Name of the Process. These are also the Data Fields you see in the New Message tool for pages configured to use this tool.
    -   For Processes, Data Merge Fields take precedent over Contact Merge Fields.
    -   Edit the page record to add merge fields.
-   Contact Merge Fields: The recipient of the text message is the Contact for any [Contact Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields). These correspond to the Contact Fields in the New Message Tool.

Related concepts  

-   [Send an Email](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/send-an-email)

## Configure a Process Step

1.  Create your text message template.
    1.  You must designate a From Contact on your Template, but the text message sends from either: the Specific User identified on the Process, or the Process Owner.
    2.  The Process sends your text message, even if Template Active is set to No.
2.  In the navigation menu, click Administration > Processes.
3.  Open your process, or create a new one.
4.  On the Steps tab, click New Step to add a new process step.
5.  Complete the relevant fields.
    1.  Step Name: The name of the step you're creating.
    2.  Step Type: 6. Send a Text
    3.  Escalation Only: This step is skipped and invoked only by another step that exceeds the task deadline.
    4.  Order: The order of this step in the Process.
    5.  Process: The process that will use this step.
    6.  Specific User: If populated, the User credited with sending the text message.
    7.  Text Template: The record from the Templates page that becomes the content of the text in the Send a Text step. There must be valid merge fields on the All Records view of the page associated to this Process.
    8.  To a Specific Contact: If the text should always send to the same Contact, add them here.
    9.  Text to Contact Field: To dynamically search for the Contact, use the Related Table Field Name Lookup convention to find the Contact_ID record. Generally, the value in this field ends in "Contact_ID". The Advanced Search table and field lookup convention is relevant here. If you use this field, you must ensure that the Contact record this field maps to always has a valid mobile phone.
6.  Click Save.
