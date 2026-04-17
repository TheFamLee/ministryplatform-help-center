---
title: "Opt Out of Messages"
description: "You should always allow people to opt out of receiving bulk emails or text messages from the Platform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages"
section: "help-topics"
slug: "help-topics/platform/communications/messages/opt-out-of-messages"
topic_type: "topicref"
topic_id: "concept-5170"
uuid: "ea4292f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:56.422Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Opt Out of Messages"
keywords:
  - "bulk email"
  - "bulk text"
  - "opt out of messages"
  - "opt out of email"
  - "opt out of text"
  - "bulk opt out"
  - "mass opt out"
  - "bulk unsubscribe"
  - "mass unsubscribe"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Opt Out of Messages

> You should always allow people to opt out of receiving bulk emails or text messages from the Platform.

How do you know whether you can send messages to an individual? On the Contact record, under the Preferences - Communication section, there are two relevant fields: Bulk Email Opt Out and Texting Opt In Type. If you add the [necessary webhook](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages), the Platform can automatically set Texting Opt In Type on a contact's record when they opt out or opt in:

-   To opt out, individuals can reply to the text message they receive with an opt-out keyword (Stop, Stopall, Unsubscribe, Cancel, End, or Quit). As soon as the opt-out reply is received, the Texting Opt In Type field is set to Opted Out.
-   To opt back in at any time, they can reply or send a new text to your organization's number with an opt-in keyword (Start, Yes, or Unstop). This sets Texting Opt In Type to either Single Opt-In or Double Opt-In depending on your [texting opt-in process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in).
    
    Important: Opt out and opt in replies are ONLY recorded in the Platform if you set up inbound messages. See [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages) for information on how to add the necessary webhook so your audience can opt out.
    

Be aware that if any outbound text message responds to MinistryPlatform with [Error Code 21610](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors) (meaning the recipient has opted out), the Platform will look up that Contact and change the Texting Opt In Type field to Opted Out.

For authenticated users to opt out of bulk communication, they can click My Profile in the Login Widget and select Do not send me bulk email messages. They can also do this through their [user profile](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/your-user-account). For authenticated users to opt out of emails related to My Subscriptions, they can go to the widget and select Do not send me bulk email messages.

Note: These settings do not affect notifications for views. Users who opt out will still receive notifications that are set up to go to them.

## Opt Out on Behalf of Congregants

If someone asks you to stop sending bulk emails or text messages, you can set the Bulk Email Opt Out or Texting Opt In Type fields on their Contact record.

If you have a group of people who want to opt out, you can unsubscribe them using the Assign feature. First, select the applicable Contact records. From the Actions menu, select Assign. Then, select the Bulk Email Opt Out and/or Texting Opt In Type field(s) and the relevant option to set. Once you click Assign, the selected contacts will no longer receive bulk email and/or texts.

![Example showing the Mass Assign options, with Bulk Email Opt Out set to Yes and Texting Opt In Type set to Opted Out](../../../../../assets/d06567c8-c740-4c3e-b32e-064a2b010f3f.png)

## Including Bulk Opt Outs

There's an option on the Advanced tab of the New Message Tool to Include recipients who have opted out of bulk email (for emails) or Also send this message to recipients who have opted out of receiving texts (for text messages). Only users with permission via their [security role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles) can use this option. If you select this checkbox, you can send to contacts who have opted out of bulk email. By default, this option is cleared and messages do not send to those who opted out.

CAUTION: This feature should only be used in emergency situations where it's critical to get information to people quickly via email or text message, including those who have asked not to be messaged.

Related tasks  

-   [Save & Send a Draft Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/save--send-a-draft-message)
-   [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages)
-   [Avoid Spam Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters)
-   [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size)
