---
title: "Messages"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages"
section: "help-topics"
slug: "help-topics/platform/communications/messages"
topic_type: "topicref"
topic_id: "concept-5090"
uuid: "c6eefeb0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:04.342Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
keywords:
  - "queue texts"
  - "queue emails"
  - "twilio"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Messages

Messages are a powerful aspect of MinistryPlatform. Working with messages is similar to working with emails or text messages in any other program. But MinistryPlatform messages connect to your database, which all of your users can access. And because ministry is collaborative, MinistryPlatform keeps a log of all messages any user sends to any contact.

-   Messages are related to emails and texts, but messages themselves are not emails or texts. Messages are stored in MinistryPlatform, and you can use them to send emails and texts.
-   Contacts with email addresses receive a copy of the message delivered to their email address.
-   MinistryPlatform doesn't store replies. When a contact replies to an email, the reply goes to the email address of the Platform user who sent the message. When a contact replies to a text message, Twilio logs the reply.
-   If a message cannot send because a contact doesn't have an email address, this is recorded under Communications > Messages. If a process automatically generated the message, the system assigns a user task to find an alternate way to deliver that message.

## Sending Messages

You can send emails and text messages using the [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool). The system removes [duplicate messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages) before sending. Be aware of your [message size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size) so you can send messages more efficiently. Once you send, each contact receives a unique message and can't see other recipients' names. If a selected contact doesn't have an email address or phone number, MinistryPlatform alerts you.

Sending a bulk email? Be sure to include an [opt-out footer](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages) so people can choose to not receive bulk emails. You may even include a link to the My Household widget in your opt-out footer so people can update their communication preferences for emails and texts.

Have multiple congregations/parishes and want to ensure each one receives the appropriate messages? Check out these tips:

-   Set a gatekeeper so that only your Communications team can send bulk (over 200) emails. This way, you can control the selections and set of criteria used for each bulk message.
-   Use [publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) for each of your congregations/parishes. This keeps those lists specific to each congregation or parish and allows your users to update their subscriptions online at any time.

You can send messages manually at any time. Or, set it and forget it using one of the following automatic methods:

-   Processes: [Process steps](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/send-an-email) can send messages.
-   Notifications: [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications) are the automated messages that MinistryPlatform sends on a daily basis.

You can also send messages to a selection of contacts for a [publication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications), like a church newsletter or prayer updates.

## Viewing Messages

To view sent messages, the message author can go to Home, then click the My Messages tab, and select the Sent view.

The recipient receives the message in the inbox of their email account listed on their Contact record. Additionally, recipients who have access to MinistryPlatform can go to Home, then click the My Messages tab, and select the My Inbox view to see the message.

## API

If you have custom development that uses our API, you can create and queue emails and texts!

We support these endpoints:

-   /communications – Creates new communication then immediately renders and schedules it for delivery based on recipient Contact IDs.
-   /messages – Creates emails from the provided information and immediately schedules for delivery based on recipient email addresses.
-   /texts – Creates text messages from the provided information and immediately schedules for delivery based on recipient phone numbers.

Set CommunicationType to the ID value of Communication Type Record SMS Text.

Using our API, you may have less control over segments with this option. If supported by individual carriers, messages exceeding 160 characters reassemble as a single message.

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Duplicate Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages)
-   [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas)
-   [Service for Account Verification Texts](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts)
-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
-   [Message Storage & Statistics](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics)

Related tasks  

-   [Save & Send a Draft Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/save--send-a-draft-message)
-   [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages)
-   [Opt Out of Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages)
-   [Avoid Spam Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters)
-   [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size)

## Pages in this section

- [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool) — Use the New Message Tool to send emails and texts from MinistryPlatform.
- [Duplicate Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages)
- [Save & Send a Draft Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/save--send-a-draft-message) — While working on a message in the New Message Tool, you can save a draft and return to it later.
- [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages) — Yikes! That message wasn't supposed to say that! Ever been there? Thankfully, you can edit or cancel sent or scheduled messages. You might need to act quickly, so we suggest you brush up on these tricks before you need them.
- [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas)
- [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages) — Using a webhook, you can display inbound texts from your Twilio account in the Platform.
- [Opt Out of Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages) — You should always allow people to opt out of receiving bulk emails or text messages from the Platform.
- [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) — A brief introduction to Publications in MinistryPlatform.
- [Avoid Spam Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters)
- [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size)
- [Message Storage & Statistics](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics)
- [Message Errors](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors) — The following message (email/SMTP and SMS) errors have documented solutions.
- [Pre-Loaded Templates](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/pre-loaded-templates) — Your MinistryPlatform instance comes pre-loaded with several default templates. You can use the default templates the way they are, edit them as needed, or create your own templates.
- [Messages FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/messages-faq)
