---
title: "Opportunity Response Notification"
description: "The Opportunity Response Notification sends to Participants that responded to an Opportunity."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/opportunity-response-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/opportunity-response-notification"
topic_type: "topicref"
topic_id: "reference-7434"
uuid: "c4b3b4b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:31.940Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Opportunity Response Notification"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A general overview on automated emails, or notifications, in MinistryPlatform."
  - "The Opportunity Response Notification sends to Participants that responded to an Opportunity."
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Opportunity Response Notification

> The Opportunity Response Notification sends to Participants that responded to an Opportunity.

-   Frequency: Every 15 minutes, depending on how you set up your individual schedule during Implementation. Some are set to run from 8 AM to 6 PM daily from Sunday to Saturday, while others may run 24 hours. To check this schedule on your server or to change the schedule, contact [Support](https://account.acst.com).
-   Recipients: Any Participant with Response and with the Response Message Sent field set to No. If you selected Send to Heads, the notification sends to Contacts who are Heads of Household in the Respondent's Household. You can include Heads of Household associated with Other Household when you set Send to Heads to Yes, the Heads of Household associated through Other Household have Household Type "Non-Custodial Parent", and the relationship is active with no end-date.
-   From/Reply To: The Opportunity's Primary Contact. If the primary contact does not have a valid email address or their email address is outside your domain (for example, they don't have a church-issued email address), the notification uses the email address in the message template's From field. If the template's From field is invalid or outside your domain, it uses mpsupport@acst.com. We recommend you update the email address on the template.
-   Contents: An Opportunity-specific email giving respondents additional information about the Opportunity.
-   How to Stop:Remove the message from Response Message in the Opportunity record.
-   Method for Sending: MinistryPlatform.
-   Logging in Messages: Daily. MinistryPlatform copies the Template Message and logs Recipients. In the Opportunity Response record, Response Message Sent is set to Yes.
-   Configuration Settings: None.
-   Merge Fields Supported:
    -   Subject & Body: [Nickname], [Opportunity_Title].
    -   Body only: [Email_Address], [Mobile_Phone], [Opportunity_Title], [Opportunity_Date].
-   Initial Configuration: Create a message and set it as the Response Message on the Opportunity record.
-   Optional Configuration: None.

Note: MinistryPlatform stores the email used to respond in the Response record's Email field (under website submission). It doesn't matter how the respondent was added to the Opportunity. The email sends if there is an email on file.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)

## Opportunity Field Requirements

When you create an Opportunity, you can set up response emails using these fields.

-   Response Message: Use this field to set an email to send to a respondent no matter how you add someone to an Opportunity. If you add a message to this field, respondents receive an email as long as they have a Response.
-   Close Responses: Use this field to automatically close responses and add Info Sent to the Response Result field.

Related tasks  

-   [Create an Opportunity](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities/create-an-opportunity)

## Response Field Requirements

-   Response Message Sent: This tracks if MinistryPlatform sent the response email. The routine runs every 15 minutes.

## Other Notes

-   Templates: You can use the same template for various opportunities. Each opportunity does not have to have its own template.
    -   You can use an inactive template.
    -   Attachments do not send with the message.
    -   You can send links to publicly downloadable files.
-   Future Opportunities Only: You can't send messages for past opportunities. If someone responds to the opportunity after the Opportunity Date, MinistryPlatform does not send a response message.
-   Default Contact: If the respondent is the default contact, the message sends to the email they provided. You can find this in the Email field of the Response record.
    -   If you set Send to Heads to Yes and the Response record to Default Contact, the notification can't identify a Head of Household and will not send an email to the Head of Household.
    -   We recommend reviewing and cleaning up and clearing out any unassigned responses daily. Or, encourage respondents to log in to respond and reduce default contacts.
-   No Email: If the respondent did not enter an email, then the message doesn't send until there is an email in the respondent's Contact record.

## Opportunity Response Troubleshooting

If you receive an Opportunity Response Notification Not Sending error message, try the following:

-   Submission time: Did you submit the record within the last 15 minutes? The Notification may not have had time to run yet.
-   Notification Sent: Is the Notification Sent field on the Response set to No? This field must be set to No to send.
-   Response Message: Did you enter the appropriate message the Response Message field? The message does not need to be a template.
-   Response Record Email: Is the Email on the Response record, under Website Submission, a valid email address? Is the Response connected to the appropriate Contact? To send, you must have either a valid email address on the Response record or the connected Contact record.
