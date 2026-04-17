---
title: "Form Response Notification"
description: "Configure and troubleshoot Form Response notifications sent to contacts who respond to custom forms."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/form-response-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/form-response-notification"
topic_type: "topicref"
topic_id: "reference-7090"
uuid: "d74b8850-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:36.483Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Form Response Notification"
keywords:
  - "Form Response Notification"
  - "Custom Form Widget"
  - "Notification Frequency"
  - "Recipients"
  - "Primary Contact"
  - "Response Message"
  - "Notification Sent"
  - "Merge Fields"
  - "Message Templates"
  - "Default Contact"
  - "Troubleshooting"
  - "Email Provider"
  - "spam Folder"
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Form Response Notification

> Configure and troubleshoot Form Response notifications sent to contacts who respond to custom forms.

The Form Response notification sends to contacts that responded to a standalone custom form through the Custom Form widget.

-   Frequency: Every 15 minutes, depending on how you set up your individual schedule during Implementation. Some are set to run from 8 AM to 6 PM daily from Sunday to Saturday, while others may run 24 hours. To check this schedule on your server or to change the schedule, contact [Support](https://account.acst.com).
-   Recipients: Any contact with a form response and with the Notification Sent field set to No or Undefined.
-   From/Reply To: The form's primary contact. If the primary contact does not have a valid email address or their email address is outside your domain (for example, they don't have a church-issued email address), the notification uses the email address in the message template's From field. If the template's From field is invalid or outside your domain, it uses mpsupport@acst.com. We recommend you update the email address on the template.
-   Contents: A form-specific email giving respondents additional information about the form.
-   How to Stop: Remove the message from response message in the custom form record.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: Recipients are logged. The form response record's Notification Sent field is set to Yes.
-   Configuration Settings: None.
-   Merge Fields Supported:
    -   Subject: [Nickname], [Form_Title].
    -   Body: [Nickname], [First_Name], [Last_Name], [Email_Address], [Mobile_Phone], [Form_Title].
        
        Note: If the person enters something in the Form Response First Name field, it uses that name instead of what's entered the [Nickname] and [First Name] fields. If there is no form response first name, it uses the contact's nickname.
        

-   Initial Configuration: Create a message and set it as the response message on the form record.
-   Optional Configuration: None.

## Custom Form Fields

When you create your form, you can set up response emails using the following fields:

-   Response Message: Use this field to set an email to send to a respondent no matter how a person is added to an form. As long as there is a response, they receive an email with this message.

## Form Response Fields

-   Notification Sent: This field tracks if the response email was sent.

## Other Notes

-   Message Templates: You can use the same message template for various forms. Each form does not need its own message template.
    -   You do not have to use a template to send the Message.
    -   You can send links to publicly downloadable files.
-   Default Contact: If you assign the form response to the default contact, the message sends to the email provided in the Email field (under website submission) of the response record.
-   No Email: Messages only send if there is an email in the respondent's contact record. If there is no email in the contact record, the email does not send to that contact.

## Troubleshooting

If your Form Response notification doesn't send, try the following:

-   Submission Time: Did you submit the record within the past seven days?
-   Notification Sent: Is the response's Notification Sent field set to No? This field must be set to No to send.
-   Response Message: Did you enter the appropriate message in the form's Response Message field? This doesn't need to be a template.
-   Response record Email: Is the email on the response record a valid email address? Is the response connected to the correct contact? There must be a valid email address in the response record or the connected contact record to send.
-   Standalone Form: Is the form associated with an event, pledge campaign, or opportunity? If so, the notification does not send.
-   DBMail: Send a test email from the server to verify that DBMail is working.
-   Email Provider: Verify that your email provider does not have any issues, errors, or bounce.
-   SPAM: Has the recipient checked their spam folder?

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)
