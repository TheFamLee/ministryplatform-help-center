---
title: "Customizing Your Sign Up Screen"
source_url: "https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen"
section: "guides"
slug: "guides/twilio/customizing-your-sign-up-screen"
topic_type: "topicref"
topic_id: "concept-6699"
uuid: "953f68b7-3de1-42cd-b69d-e86d6afdcd89"
last_modified: "2026-03-03T22:40:49.569Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Twilio"
  - "Customizing Your Sign Up Screen"
keywords:
  - "twilio"
  - "sms data warning"
  - "text compliance"
  - "change wording"
  - "privacy policy"
  - "terms of service"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Customizing Your Sign Up Screen

Those who sign up for a MinistryPlatform account see a default opt-in checkbox and message on the Sign Up screen. This is for compliance purposes. If needed, you can customize this wording by updating the oauth.smsDataWarning application label in MinistryPlatform. If you plan to register a campaign with Twilio, you must also include links to your organization's Privacy Policy and Terms of Service, which you can add via configuration settings.

![The MinistryPlatform sign up screen, with the opt-in checkbox and message along with the Privacy Policy and Terms of Service links at the bottom](../../../assets/4a3006d2-1a18-4c85-b045-cfb4a0243b39.png)

Related concepts  

-   [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio)

Related tasks  

-   [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
-   [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
-   [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
-   [Integration Setup](https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages)
-   [Twilio Campaign Registration](https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration)

Related reference  

-   [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
-   [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)

## Customize Your Opt-in Text

-   You must be a SPoC to do this.

Warning: Ensure that the text you're replacing the opt-in message with is compliant with [TCPA Compliance](https://help.simpletexting.com/en/articles/1040617-tcpa-compliance) standards.

1.  In the navigation menu, click System Setup > Application Labels.
2.  In the Field Name column, search for the oauth.smsDataWarning application label and open it.
3.  Click Edit Record.
4.  In the English field, update the text. If applicable, be sure to update the text in the other languages too.
5.  Click Save.
6.  Click Close to close the record.

## Customize Your Privacy Policy and Terms of Service Links

-   You must be a SPoC to do this.

Tip: Don't have have a Terms of Service policy? Twilio provides [boilerplate wording](https://help.twilio.com/articles/223134847-Industry-standards-for-US-Short-Code-Terms-of-Service) that can help you get started.

1.  In the navigation menu, click Administration > Configuration Settings.
2.  Locate the COMMON, PrivacyPolicy configuration setting, and edit it.
    1.  Click Edit Record.
    2.  In the Value field, enter the full URL (starting with "http" or "https") of the privacy policy on your website.
    3.  Click Save, then click Close to close the record.
3.  Locate the COMMON, TermsOfService.
    1.  Click Edit Record.
    2.  In the Value field, enter the full URL (starting with "http" or "https") of the terms of service on your website.
    3.  Click Save, then click Close to close the record.
