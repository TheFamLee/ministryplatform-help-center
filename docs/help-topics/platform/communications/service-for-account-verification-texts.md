---
title: "Service for Account Verification Texts"
description: "Only planning to send authentication texts from the Platform? Try our free texting service for account verification!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts"
section: "help-topics"
slug: "help-topics/platform/communications/service-for-account-verification-texts"
topic_type: "topicref"
topic_id: "concept-6378"
uuid: "c48b3f70-aa95-4d2d-b723-47234701fcfe"
last_modified: "2026-03-04T00:16:27.420Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Service for Account Verification Texts"
keywords:
  - "account verification"
  - "account authentication"
  - "texting service"
  - "multi-factor authentication"
  - "multifactor authentication"
  - "two-factor authentication"
  - "two factor authentication"
  - "2 factor authentication"
  - "mfa text"
  - "one-time code"
  - "texting"
  - "global mfa"
  - "secure key"
  - "passcode"
  - "otp"
  - "2fa"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Service for Account Verification Texts

> Only planning to send authentication texts from the Platform? Try our free texting service for account verification!

This service handles all multi-factor authentication (MFA) texts for you. That means, no third-party setup is required. You just [enable the service](#task-357) and start using it.

Which texts are sent through this service?

The following are considered "account verification" texts for MinistryPlatform and PocketPlatform and will be sent via our service:

-   Multi-factor Authentication – When someone logs in to MinistryPlatform or PocketPlatform, they receive a text with a numeric code to authenticate their login (if you've enabled [multi-factor authentication](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/multi-factor-authentication)).
-   One-time Code – When someone clicks Get One-time Code on the Log In screen, they receive a text with a numeric code so they can log in.
-   Account Recovery – When someone clicks Forgot your password? on the Log In screen, they receive a text with a numeric code to reset their password.
-   Account Creation – When someone clicks Create an account on the Log In screen, they receive a text with a numeric code to verify their account.

Are there any requirements or charges for this service?

To use the service, you must be based in the United States. You will not be charged for the SMS number or the texting volume of account verification texts.

What if I already have a Twilio account?

If you already have texting set up, you can still use our service for authentication texts. All other texts will be sent from your outbound SMS number. Or, you can continue using your number to send all texts from MinistryPlatform. You may do this if you prefer to have all texts sent from your Twilio phone number. In this case, you don't need to do anything. The Global MFA Secure Key record has Enabled set to No by default.

Can I customize the phone number or wording that account verification texts show?

No. The phone number displays as our company's managed number, which is 1-888-292-4051. You cannot port over your phone number to use for this service. The text message wording must comply with Twilio requirements. All account verification texts use clear, direct language and include your church/organization name. For example:

![Example showing a mobile device with a text message that says, "Peace Church: The verification code you requested is 601724"](../../../../assets/e0af1832-61fb-4a5b-b0eb-8d1656e2fb97.png)

## Enable Texting Service for Account Verification

-   You must be based in the United States to use this service.

1.  In the navigation menu, click System Setup > Domain Connections.
2.  Change the view to All Records.
3.  Open the Global MFA Secure Key record.
    
    If you don't see this record, contact [Support](https://account.acst.com) for assistance.
    
4.  Click Edit Record.
5.  Set Enabled to Yes. Do not change any other values. These are already set for your instance.
6.  Click Save.
7.  Refresh the Platform cache for the changes to take effect.
    1.  Click your user photo in the top right, and select About.
    2.  Click Clear Cache.

Once the service is enabled, it's ready to use! The next time your system sends a text related to account verification (that is, the Communication Type is GlobalMFA), it will be sent using our service. Our service has a high throughput, so these important texts are delivered quickly.

Any text messages unrelated to account verification will still be sent using your Twilio account, if applicable.

People who receive texts can opt out at any time.

Tip: Getting the error, "Could not establish trust relationship for the SSL/TLS secure channel..."? Check your Base URL on the Global MFA Secure Key record.

Related concepts  

-   [Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages)
-   [Domains/Accounts](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts)
-   [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio)
