---
title: "Twilio Campaign Registration"
description: "Set your texting campaign up for success!"
source_url: "https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration"
section: "guides"
slug: "guides/twilio/twilio-campaign-registration"
topic_type: "topicref"
topic_id: "concept-4809"
uuid: "b2d1665e-0820-4290-a1c4-b772a8ced538"
last_modified: "2026-03-13T14:28:42.649Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Twilio"
  - "Twilio Campaign Registration"
keywords:
  - "twilio"
  - "twilio campaign"
  - "texting campaign"
  - "register campaign"
  - "Best_Practice Getting_Started Integration"
  - "portal"
  - "MinistryPlatform PDS"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Twilio Campaign Registration

> Set your texting campaign up for success!

Twilio requires you to register each texting campaign you use for A2P (Application to Person) 10DLC (10 digit long code) messaging. Before you register a campaign, make sure you have the following handy:

-   A link to your church or organization website
-   Sample text messages that you plan to send
-   Keywords that recipients can use to subscribe and unsubscribe from your texting campaign
-   A payment method for the registration fee

## Campaign Use Cases

You'll also need to determine which "[use case](https://help.twilio.com/articles/1260801844470-List-of-Campaign-Types-and-Use-Case-Types-for-A2P-10DLC-registration)" your campaign falls under. Twilio recommends using Low Volume Mixed Use since this is the low-cost option. However, this use case provides lower [throughput](https://help.twilio.com/articles/1260803225669-Message-throughput-MPS-and-Trust-Scores-for-A2P-10DLC-in-the-US), which means fewer messages can be sent successfully within a given time period. That may be just fine, depending on how your church uses texting. It's up to you to decide the best option for your church.

To help you decide, let's look at some scenarios. You'll typically need to use texting for three things:

-   Two-factor authentication (2FA)
-   Church-wide announcements, such as "Church closed due to inclement weather"
-   Small group announcements, such as "Bible Study is canceled for tonight"

Two-factor authentication falls under verification/account security. Announcements fall under SMS reminders and/or SMS marketing, depending on how you use them.

## Sample Use Cases

Use the following samples as an outline when creating your A2P campaign. You can edit each response based on how your church plans to use text messaging. (In your Twilio console, go to Messaging > Regulatory Compliance > Campaigns and click Register new Campaign.)

Twilio Campaign Scenario #1: 2FA

-   A2P Brand: Select your approved brand from the drop-down list.
-   Available A2P Campaign use cases: Select Two-Factor authentication (2FA).
-   Messaging Service: Select Create new Messaging Service.
-   Campaign description: Enter `Sending out one-time login or authentication codes`.
-   Sample message #1: Enter `To finish creating your account, please enter this code: [Code]`.
-   Sample message #2: Enter `The verification code you requested is [Code]. This code will expire after 10 minutes`.
-   If you have other sample messages that you plan to use, include those in the other Sample message fields.
-   Message contents: Select the options that are appropriate for your use case, depending on whether you plan to send messages with embedded links and/or phone numbers.
-   How do end-users consent to receive messages? Enter `By entering a mobile phone number in the registration process, the user is consenting to receive login authentication codes via text. The consent language is noted on the page`.

Twilio Campaign Scenario #2: Low Volume Mixed

-   A2P Brand: Select your approved brand from the drop-down list.
-   Available A2P Campaign use cases: Select Low Volume Mixed.
-   Messaging Service: Select Create new Messaging Service.
-   Campaign description: Enter `End-user communication such as sending out one-time login or authentication codes, sending church updates/notifications, etc`.
-   Sample message #1: Enter `To finish creating your account, please enter this code: [Code]`.
-   Sample message #2: Enter `Join us for a special service this Sunday at 11am!`.
-   If you have other sample messages that you plan to use, include those in the other Sample message fields.
-   Message contents: Select the options that are appropriate for your use case, depending on whether you plan to send messages with embedded links and/or phone numbers.
-   How do end-users consent to receive messages? Enter `Users can consent to receive messages in two ways. The first is by registering for an account through our website [ENTER YOUR URL HERE]. By entering a mobile phone number in the registration process, the user is consenting to receive login authentication codes via text. The consent language is noted on the page. The second way is to text in a keyword to subscribe to receive text message updates specific to the user's request. Opt-in confirmation and consent verbiage is in the auto response to the user`.
-   Opt-in Keywords: Enter `Subscribe`.
-   Opt-in Message: Enter `Thank you for subscribing to our church-wide text message notifications. To opt-out, reply STOP`.

Twilio Campaign Scenario #3: Marketing

-   A2P Brand: Select your approved brand from the drop-down list.
-   Available A2P Campaign use cases: Select Marketing.
-   Messaging Service: Select Create new Messaging Service.
-   Campaign description: Enter `End-user communication such as sending church updates and notifications`.
-   Sample message #1: Enter `Reminder: Wednesday is the last day to donate to our food drive!`.
-   Sample message #2: Enter `Join us for a special service this Sunday at 11am!`.
-   If you have other sample messages that you plan to use, include those in the other Sample message fields.
-   Message contents: Select the options that are appropriate for your use case, depending on whether you plan to send messages with embedded links and/or phone numbers.
-   How do end-users consent to receive messages? Enter `Users can consent to receive messages in two ways. The first is by registering for an account through our website [ENTER YOUR URL HERE]. By entering a mobile phone number in the registration process, the user is consenting to receive login authentication codes via text. The consent language is noted on the page. The second way is to text in a keyword to subscribe to receive text message updates specific to the user's request. Opt-in confirmation and consent verbiage is in the auto response to the user`.
-   Opt-in Keywords: Enter `Subscribe`.
-   Opt-in Message: Enter `Thank you for subscribing to our church-wide text message notifications. To opt-out, reply STOP`.

Related concepts  

-   [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio)

Related tasks  

-   [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
-   [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
-   [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
-   [Integration Setup](https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages)
-   [Customizing Your Sign Up Screen](https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen)

Related reference  

-   [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
-   [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)
