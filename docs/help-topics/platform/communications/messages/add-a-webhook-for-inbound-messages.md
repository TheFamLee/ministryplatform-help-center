---
title: "Add a Webhook for Inbound Messages"
description: "Using a webhook, you can display inbound texts from your Twilio account in the Platform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages"
section: "help-topics"
slug: "help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages"
topic_type: "topicref"
topic_id: "task-1351"
uuid: "eb6dcc80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:56.475Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Add a Webhook for Inbound Messages"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "Using a webhook, you can display inbound texts from your Twilio account in the Platform."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add a Webhook for Inbound Messages

> Using a webhook, you can display inbound texts from your Twilio account in the Platform.

-   You must have a configured [Twilio account](https://help.acst.com/en/ministryplatform/guides/twilio). Fees apply for inbound messages.

Note: Already have a Twilio account and want help configuring the webhook? Contact [Support](https://account.acst.com) for assistance!

From your Twilio account, you can configure a messaging webhook for each active phone number. This optional feature is only for informational purposes. You can see replies from text messages the Platform sent, but you can't respond to their reply. It is not a two-way texting feature.

This webhook also allows the Platform to automatically update the Texting Opt In Type field on Contact records when they [opt out or opt in](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages) by replying to a message as part of your [texting process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in).

1.  Log in to your [Twilio account](https://console.twilio.com/).
2.  Under Phone Numbers, click the Manage Numbers tab.
3.  Under Active Numbers, select the number.
4.  In the Messaging section, set the following:
    
    1.  Set Configure With to Webhooks....
    2.  For A Message Comes In, select Webhook.
    3.  Enter the webhook formula, which is your MinistryPlatform Base URL + /ministryplatformapi/callback/twilio/ + your SMS Server Callback Secret GUID (from your Domain record).
        
        `https://{your platform domain}/ministryplatformapi/callback/twilio/a1b234cd-e567-8f90-1gh2-34ijklmn5o67`
        
    4.  In the last drop-down list, select HTTP POST.
    
    ![Twilio interface showing the Messaging section with the Webhook selected](../../../../../assets/eb7594b0-c3e6-11ee-be8e-02421039f189.png)
    

When you receive an inbound text, it creates a record under Communications > Inbound Messages. The record includes:

-   Time received
-   Message To number
-   Message From number
-   Message Text, up to 1,600 characters – the Twilio limit
-   Emojis are accepted (but do affect cost)
-   Images and GIFs (these display as files attached to the Inbound Message record)
    
    Note: You can receive images with or without text.
    

Inbound Message records are usually created a few seconds after the text is received. However, if you don't see an expected record, you can check your Twilio webhook logs and server capacity for delays.

Related tasks  

-   [Save & Send a Draft Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/save--send-a-draft-message)
-   [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages)
-   [Opt Out of Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages)
-   [Avoid Spam Filters](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters)
-   [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size)
