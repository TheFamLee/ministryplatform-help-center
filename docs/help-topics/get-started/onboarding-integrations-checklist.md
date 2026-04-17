---
title: "Onboarding Integrations Checklist"
description: "Ready to start working in MinistryPlatform? We're glad you're eager! But first, you'll want to make sure your setup is complete. Review the following items and integrations to ensure you're really ready to get started."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/get-started/onboarding-integrations-checklist"
section: "help-topics"
slug: "help-topics/get-started/onboarding-integrations-checklist"
topic_type: "topicref"
topic_id: "reference-1764"
uuid: "da9498d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:40:55.597Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Get Started"
  - "Onboarding Integrations Checklist"
keywords:
  - "onboard"
  - "implement"
  - "implementation"
  - "setup"
  - "integration"
  - "api"
  - "troubleshoot"
  - "Getting_Started Integration Troubleshooting"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Onboarding Integrations Checklist

> Ready to start working in MinistryPlatform? We're glad you're eager! But first, you'll want to make sure your setup is complete. Review the following items and integrations to ensure you're really ready to get started.

## SendGrid

Do users need to send emails from the Platform? Enable emailing with SendGrid.

Setup

Review the [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid) article for an overview. Then, decide the type of setup you need.

For Dedicated Hosting:

1.  Create a SendGrid account. (See SendGrid's [Pricing and Plans](https://sendgrid.com/en-us/pricing).)
    -   Dedicated IP is recommended for best deliverability.
2.  [Generate an API key](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid), and send it to us when requested.
3.  [Verify your email domain](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid).
4.  [Configure the endpoint](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid):
    -   Update the Domain record in the Platform.
    -   Create a Webhook in the Platform.
    -   Enter the Webhook in SendGrid.

For Shared Hosting:

-   We will set up the account, create the API key, and configure the endpoint.
-   You can take control of the SendGrid account.
-   Set up two-factor authentication.
-   [Verify your email domain](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid).

For Dioceses:

-   [Verify your email domain](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid).
-   Add your email domain to the Platform.

Check to See If It's Working

Do emails send successfully?

1.  Select a Contact record with an email address that you have access to.
2.  From the Actions menu, select Message.
3.  Compose and [send the email](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-an-email).
4.  Check if you received the email at the selected email address.
5.  SendGrid shows delivery status data if you need additional assistance with troubleshooting.

Are Message records showing deliverability data (for example, bounces, clicks, delivered)?

1.  Open a Message record in the Platform.
2.  Check the Action Status field on the Recipient records.

## Twilio

Do users need to send text messages from the Platform? Enable texting with Twilio.

Tip: Planning to use texting only for account verification (MFA)? Check out [our free service](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts) that handles those texts for you — with no third-party setup required!

Setup

Review the [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio) article for an overview, setup steps, and tips.

1.  Create a Twilio account. (See the Twilio [SMS Pricing page](https://www.twilio.com/en-us/sms/pricing/us). Ask about non-profit pricing!)
2.  Purchase a phone number through Twilio.
3.  Update the Domain record in the Platform.
4.  Add Outbound SMS Numbers to the Platform.
5.  Create security roles for text messaging, and assign users.
6.  You can register for an [A2P (Application to Person) Campaign in Twilio](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc) to ensure messages are compliant.

Check to See If It's Working

Do text messages send successfully?

1.  Select a Contact record with a mobile phone number that you have access to.
2.  From the Actions menu, select Message.
3.  Select Text Message at the top.
4.  Compose and [send the text](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-a-text).
5.  Check if you received the text at the selected mobile phone number.
    
    Twilio shows information about text messages if you need additional assistance with troubleshooting.
    

If an individual opts out (for example, replies STOP), text messages will not deliver, and the Texting Opt In Type field on their Contact record will set to Opted Out.

If an individual opts in (for example, replies START), text messages will deliver, and the Texting Opt In Type field on their Contact record will be updated based on your [texting opt-in process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in).

## Melissa Data SmartMover

Should you validate addresses entered in the Platform? Enable address validation with Melissa Data SmartMover.

Setup

Review the [Melissa Data Address Validation](https://help.acst.com/en/ministryplatform/help-topics/integrations/melissa-data-smartmover-address-validation) article for an overview.

1.  Contact Melissa Data SmartMover to set up an account. This is typically done by email. (See the Melissa Data SmartMover [Pricing page](https://www.melissa.com/pricing/).)
2.  Update the Domain record in the Platform.

Check to See If It's Working

Do Address records update in the Platform?

1.  In the navigation menu, click Lookup Values > Addresses.
2.  Check if addresses validate to USPS standards.
3.  The Validated field should be set to Yes.
4.  Postal Codes should have the additional four digits at the end.

## Google Maps

Should users see maps for record insights and widgets? Do you want to allow addresses to auto-fill in the Add/Edit Family tool? Enable mapping and address auto-fill with Google Maps.

Setup

Review [Google Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key) for an overview and setup steps.

1.  Create a Google Console account.
2.  Enable APIs.
3.  Configure MinistryPlatform URLs in Google Console, including:
    -   MinistryPlatform URL
    -   Cloud URL
    -   Widget URL (for example, church website)
4.  Copy the API key.
5.  Add the API key to the applicable Configuration Setting in the Platform.
6.  Add the API key to the Domain record in the Platform.

Check to See If It's Working

Do addresses auto-fill in the [Add/Edit Family tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool)?

1.  Launch the Add/Edit Family tool.
2.  Begin typing a valid address in the Address field. It should auto-fill the remainder of the address.

Do Record Insights display maps where appropriate?

1.  Open a Contact record.
2.  Check the Household Map record insight. A map should display for a valid address.

Do Widgets display maps where appropriate?

## Mapping (Azure or Bing)

Could it be useful to have latitude or longitude, driving distance, and driving time to addresses? Enable CloudServices [geocoding](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility) and [distance and drive time](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time) utilities with Azure. If you have an existing Bing account, you can still use it until your [license expires](https://www.microsoft.com/en-us/maps/bing-maps/discontinued-services), then you'll want to switch to Azure.

Attention: Microsoft is retiring Bing Maps and no longer accepts new Bing Maps for Enterprise customers. An existing account is required to use the Geocoding utility or the Distance and Drive Time utility. When you're ready to switch, you can sign up with Microsoft Azure to continue using this service. For more information, see [this topic](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

Setup

Review the [Get a Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key) article for an overview and setup steps.

1.  Make sure you have an existing Bing account, or create a new account with Azure.
2.  Create an Azure Maps account resource, and copy the Primary Key.
3.  Add the API key to the applicable Configuration Setting in the Platform.
4.  Contact [Support](https://account.acst.com) to install and enable the CloudServices utilities you want.
    
    Note: [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices) applications have a monthly fee, which includes installation and support. For pricing, call 1-800-736-7425.
    

Check to See If It's Working

Do Address records update with Latitude and Longitude?

Do Household/Family records show Driving Distance and Driving Time?

## Background Checks

Do you have staff and volunteers working with children and youth? Enable an integration with one of our background check providers.

Setup

Review the [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks) article for an overview and a list of our integration partners.

1.  Create an account with one of the background check providers we integrate with.
2.  View the instructions related to your background check provider.

Check to See If It's Working

Can you launch the [Background Check Request tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool) from a Contact record without any errors?

Does the system create Background Check records? To check, go to People Lists > Background Checks.

## Online Giving

Do you allow people to give donations online? Enable an integration with one or our online giving providers.

Setup

Review the [Integrations](https://help.acst.com/en/ministryplatform/help-topics/integrations) article for a list of our giving and donor development integration partners.

1.  Create an account with one of the online giving providers we integrate with.
2.  Check out the instructions related to your online giving provider.

Check to See If It's Working

Does the system create Donor and Donation records?

## Financial Exports

Do you need to export financial data into your accounting system? Enable financial exports from MinistryPlatform.

Setup

Review the [Export](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits) article for an overview and additional information.

1.  Check out the instructions related to your financial system.
2.  Update the Bank record with the account number.
3.  You may also need to update Program records with the account number.

Check to See If It's Working

Can you upload financial information into your accounting system?

## Bank File Exports

Do you need to export files containing Batch and Donation details for use with your bank? Enable bank file exports from MinistryPlatform.

Setup

Review the [Exporting a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/export-a-batch) article for an overview and export steps. For the Bank X937 file, you'll need to work with your bank and Support before exporting your batch.

1.  If you want to use an X937 file, see [X937 File Setup](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/x937-file-setup) and complete all the necessary steps.
2.  Export the batch from the [Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt).
3.  In the Bank Settings drop-down list, select the appropriate file settings to use.
4.  Upload the file to your bank per your bank's protocol.

Check to See If It's Working

Once exported, do you see an Export Summary that shows the batch count and sum?

Related reference  

-   [Onboarding Plans](https://help.acst.com/en/ministryplatform/help-topics/get-started/onboarding-plans)
