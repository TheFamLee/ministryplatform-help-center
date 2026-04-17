---
title: "Add a Webhook for Inbound Messages"
description: "Using a webhook, you can display inbound texts from your Twilio account in the Platform."
source_url: "https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages"
section: "guides"
slug: "guides/twilio/add-a-webhook-for-inbound-messages"
topic_type: "topicref"
topic_id: "task-5950"
uuid: "9e3b46de-950f-445e-a90c-868efd7f4816"
last_modified: "2026-03-04T00:15:56.366Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Twilio"
  - "Add a Webhook for Inbound Messages"
keywords:
  - "twilio"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add a Webhook for Inbound Messages

> Using a webhook, you can display inbound texts from your Twilio account in the Platform.

-   You must have a configured Twilio account. Fees apply for inbound messages.

From your Twilio account, you can configure a messaging webhook for each active phone number. This optional feature is only for informational purposes. You can see replies from text messages the Platform sent, but you can't respond to their reply. It is not a two-way texting feature.

This webhook also allows the Platform to automatically update the Texting Opt In Type field on Contact records when they [opt out or opt in](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages) by replying to a message as part of your [texting process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in).

Note: You can work with Twilio to set up an auto-response to send when people reply to texts sent through the New Message Tool. You can also work with a third party to create a custom web service for something more custom, like forwarding the message onto another number or auto-respond based on various criteria. For more on auto-responses, see the Twilio article [Set up an SMS Auto-Response with Twilio Studio](https://www.twilio.com/docs/studio/tutorials/how-to-set-up-auto-responder). Reach out to Twilio Support for assistance.

1.  Log in to your Twilio account.
2.  Go to Phone Numbers > Manage Numbers.
3.  Under Active Numbers, select the number.
4.  In the Messaging section, set the following:
    1.  Set Configure With to Webhooks.
    2.  For A Message Comes In, select Webhook.
    3.  Enter the webhook formula, which is your MinistryPlatform Base URL + /ministryplatformapi/callback/twilio/ + your SMS Server Callback Secret GUID (from your Domain record).
        
        https://{your platform domain}/ministryplatformapi/callback/twilio/a1b234cd-e567-8f90-1gh2-34ijklmn5o67
        
    4.  In the last drop-down list, select HTTP POST.
        
        ![The webhook screen in Twilio](../../../assets/87a59018-3b5c-473b-9ee7-29ec50df9f43.png)
        

When you receive an incoming text, it creates a record under Communications > Inbound Messages in MinistryPlatform. This record includes:

-   Time received
-   Message To number
-   Message From number
-   Message Text, up to 1,600 characters - the Twilio limit
-   Emojis are accepted (but do affect cost)
-   Images and GIFs (these display as files attached to the Inbound Message record)
    
    Note: You can receive images with or without text.
    

Related concepts  

-   [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio)

Related tasks  

-   [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
-   [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
-   [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
-   [Integration Setup](https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup)
-   [Twilio Campaign Registration](https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration)
-   [Customizing Your Sign Up Screen](https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen)

Related reference  

-   [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
-   [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)
