---
title: "Twilio"
description: "A guide to Twilio in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/guides/twilio"
section: "guides"
slug: "guides/twilio"
topic_type: "sitesection"
topic_id: "concept-8265"
uuid: "cccb3d30-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-26T15:40:36.302Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Twilio"
keywords:
  - "twilio"
  - "texting"
  - "text message"
  - "sms message"
  - "international text"
  - "mass text"
  - "set up texting"
  - "Integration Getting_Started"
  - "portal"
  - "MinistryPlatform PDS"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Twilio

> A guide to Twilio in MinistryPlatform.

Twilio is a third-party application you can use with MinistryPlatform to send and receive messages within your church or parish. Looking to connect with your congregants? Need to send a mass text to your congregation regarding an upcoming service? Or maybe you need to communicate with a group on a mission trip in a foreign country? Integrate MinistryPlatform with Twilio to seamlessly send SMS messages to your congregation and view incoming text replies.

## Cost

There is no charge from ACS Technologies for configuring the integration. Fees from Twilio depend on each church's individual contract and your phone carrier. Pricing is based on your usage, with discounts for committed usage as you scale. See the [Twilio SMS Pricing](https://www.twilio.com/en-us/sms/pricing/us) page for more information. Be sure to ask Twilio about their not-for-profit pricing!

Need to calculate what to charge your congregations/parishes for how much they use Twilio? Run the [SMS Usage report](https://help.acst.com/en/ministryplatform/help-topics/reports/communication-reports/run-the-sms-usage-report)!

Tip: Planning to use texting only for account verification (MFA)? Check out [our free service](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts) that handles those texts for you — with no third-party setup required!

## Texting Segments

Every text is limited to a certain number of characters, called a segment. If your message is longer than the limit, it creates a new segment. Sending a wordy text? Your long text will send in multiple segments. You pay by segment.

How many characters do you get per segment? That depends:

-   If you just use letters, numbers, and spaces, you get 160 characters.
-   If you use emojis, you get 70 characters.
-   Certain accented characters, non-standard spacing, smart quotes, and reassembly headers are more complex to encode and can further reduce the number of characters available per segment.

For more information, see [this Twilio article](https://www.twilio.com/docs/glossary/what-sms-character-limit).

## Messaging Options

We recommend churches use toll-free numbers in Twilio. Toll-free numbers send messages faster and are less likely to be blocked by cell phone carriers. Want to process large quantities of texts faster? Get a short code! However, select the option that best suits your needs! See the table below to help make your decision.

|  | Long Code (A2P 10DLC) | Toll-Free | Short Code |
| --- | --- | --- | --- |
| Format | +1 NNN XXX-XXXX (where NNN is a local area code). | +1 8NN XXX-XXXX where NN is two repeated digits (for example, +1 855). | 5 or 6 digits (for example, 12345) |
| Coverage | Can send SMS to any country, [SMS guidelines](https://www.twilio.com/en-us/guidelines/sms) allowing. | Can send SMS to any country, [SMS guidelines](https://www.twilio.com/en-us/guidelines/sms) allowing. | Can send SMS within their own country only.[1](#fntarg_1) |
| Voice call capable? | Yes | Yes | No |
| Registration Requirements | [A2P 10DLC registration](https://www.twilio.com/docs/sms/a2p-10dlc) | [Toll-Free Verification](https://help.twilio.com/articles/5377174717595-Toll-Free-Message-Verification-for-US-Canada) | Short code application |
| Registration Restrictions | Requires US EIN or non-US tax ID. Upcoming "Sole Prop" solution will support US/Canada-based individuals without EIN. | Does not require tax ID or business license. [See verification requirements](https://help.twilio.com/articles/5377174717595-Toll-Free-Message-Verification-for-US-Canada). | Company address and website required. |
| SMS Filtering Profile | [A2P 10DLC registration](https://www.twilio.com/docs/sms/a2p-10dlc) greatly reduces filtering risk. | [Verification is required before sending traffic.](https://help.twilio.com/articles/5377174717595-Toll-Free-Message-Verification-for-US-Canada) Verification reduces risk of carrier filtering. | No carrier filtering, as long as you adhere to the use case submitted in your short code application. |
| SMS Throughput | Varies based on [A2P 10DLC registration "Trust Score"](https://help.twilio.com/articles/1260803225669-Message-throughput-MPS-and-Trust-Scores-for-A2P-10DLC-in-the-US). | 3 SMS segments per second by default, but [can be increased](https://help.twilio.com/articles/4411046744987-Toll-Free-SMS-and-MMS-messaging-throughput-MPS-). | 100 SMS segments per second by default, but can be increased. |
| MMS Capable | Yes, to US/Canada | Yes, to US/Canada | Capable of MMS with a one-time enablement fee (US only) |
| Opt-in/opt-out keywords and blocklist (STOP/START) handed by carrier outside Twilio? | No | Yes | No |
| Opt-in/opt-out blocklist handled directly by Twilio by default? | Yes | Yes, as well as by carrier – see [Opt-out Keyword Handling: SMS Stop Filtering for Toll Free SMS](https://help.twilio.com/articles/360058144374-Opt-out-keyword-handling-SMS-STOP-Filtering-for-Toll-Free-SMS) | No |
| Supports Advanced Opt-Out for custom STOP/START/HELP responses and added keywords? | Yes | Yes, but not recommended – may create duplicate messages or blocklist conflicts due to separate carrier handling | Yes |
| Delivery Receipts | Carrier | Handset | Handset |

Important: Some providers turn off long codes if they see 200+ of the same message in one day. (Not helpful if you're sending out a text campaign to your entire congregation!)

Related tasks  

-   [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
-   [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
-   [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
-   [Integration Setup](https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages)
-   [Twilio Campaign Registration](https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration)
-   [Customizing Your Sign Up Screen](https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen)

Related reference  

-   [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
-   [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)

[1](#fnsrc_1) To send short code SMS messages in both the US and Canada, you need two different short codes; one in each country.

## Pages in this section

- [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
- [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
- [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
- [Integration Setup](https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup) — A SPoC can complete this one-time initial setup with Twilio to enable text messages from MinistryPlatform.
- [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages) — Using a webhook, you can display inbound texts from your Twilio account in the Platform.
- [Twilio Campaign Registration](https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration) — Set your texting campaign up for success!
- [Customizing Your Sign Up Screen](https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen)
- [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
- [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)
