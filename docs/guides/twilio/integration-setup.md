---
title: "Integration Setup"
description: "A SPoC can complete this one-time initial setup with Twilio to enable text messages from MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/guides/twilio/integration-setup"
section: "guides"
slug: "guides/twilio/integration-setup"
topic_type: "topicref"
topic_id: "task-6039"
uuid: "2e4687e0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-04-01T21:36:57.930Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Twilio"
  - "Integration Setup"
keywords:
  - "twilio"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Integration Setup

> A SPoC can complete this one-time initial setup with Twilio to enable text messages from MinistryPlatform.

-   You must have an account with Twilio to configure this integration.
-   Make sure you've completed the milestones for the [Twilio onboarding process](https://www.twilio.com/en-us/blog/milestones-onboarding-your-sms-project-to-twilio).

1.  Update your Domain record in the Platform.
    1.  In the navigation menu, click System Setup > Domains/Accounts. Open your Domain record.
    2.  Click Edit Record, and scroll down to the SMS Configuration section.
    3.  For SMS Server Username, enter your Twilio Account SID. You can find this on your [Twilio dashboard](https://console.twilio.com) under Account Info or on your account under API Keys & Tokens.
    4.  For SMS Server Password, enter your Twilio Auth Token. You can find this on your [Twilio dashboard](https://console.twilio.com) under Account Info or on your account under API Keys & Tokens.
    5.  For SMS Server Callback Secret, generate a new GUID and paste it in this field.
        
        Tip: We recommend using a [GUID Generator](https://www.guidgenerator.com/) to generate a random value.
        
    6.  You may not want MinistryPlatform to send any texts for account verification, password recovery, one-time code logins, and multi-factor authentication. To disable texting for account management (without affecting texts sent from the New Message Tool and other areas of the Platform), set Disable SMS for Account Management to Yes. Otherwise, keep it set to No.
    7.  You can set a curfew timeframe during which text messages do not send. If you've ever scheduled a group text to go out at 4 AM instead of 4 PM, you know why this can be useful! For Message Curfew Start Time, enter the time after which you don't want text messages to send in the Domain timezone. For Message Curfew End Time, enter the time before which you don't want text messages to send in the Domain timezone Make sure you clear your cache in the About section so these settings can take effect.
        
        Message Curfew Start Time: 9 PM, Message Curfew End Time: 7 AM
        
        Note: If you try to send or schedule a message during the curfew, you'll receive a warning. You can still send the message if you need to. For example, a youth group is returning from a trip later than expected and you need to contact parents outside of the standard messaging hours.
        
2.  Add Outbound SMS Numbers to the Platform. You must create one record for each active phone number on your Twilio account.
    1.  In the navigation menu, click Communications > Outbound SMS Numbers.
    2.  Click New Outbound SMS Number.
    3.  For Number Title, enter a friendly name to describe this phone number. This displays in the New Message Tool so senders know which number they're sending from.
    4.  For SMS Number, enter the phone number or short code used to send the SMS message.
    5.  Set Active to Yes for current numbers. The texting option won't display in the New Message Tool until you add and activate at least one Outbound SMS Number.
    6.  If this is a primary SMS number, set Default to Yes. The default number displays preselected in the New Message Tool as the From SMS Number value. This is the number that all automated texts come from.
    7.  To limit this number to specific user group or congregation/parish, select an option. People in the selected user group or congregation/parish can use this number in the New Message Tool.
        
        A church may want to specify a number for the Children's Ministry and ensure that only people in that user group can send a text from that number. A diocese may want to specify a number for each parish to use and set up all of the members in each parish in different user groups.
        
        Important: If all of your SMS numbers are associated with a user group, people must be in one of those user groups to send text messages. If they are not in a user group that can text, they will not see the option to send a text in the New Message Tool.
        
    8.  If needed, enter the Cost Per Segment, which is how Twilio bills for text messages. This is helpful if you're a diocese that needs to calculate texting costs per parish.
    9.  Select your Texting Compliance Level for this number. Remember, this is set per number, so you can [switch to an opt-in process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in#task-3439) for different numbers at different times.
    10.  Enter a Sender Label that will prepend every text message sent from this number if you're using an opt-in process. This lets your recipients know which church, department, or group the message is from.
    11.  Click Save.
    12.  To track which groups will use this number for texting, you can add them on the Groups tab of the Outbound SMS Number record.
3.  Update the Mass Text Quota for the appropriate security roles and user groups.
    
    Note: If your Mass Text Quota field is zero or left blank, they won't see the text option in the New Message Tool. When MinistryPlatform is first installed, this field is set to zero for all security roles. Be sure to set it if you want people to see the option for texting.
    
    1.  In the navigation menu, click Administration > Security Roles.
    2.  Add a new role or open an existing one.
    3.  For Mass Text Quota, enter the maximum number of text messages a person with this role can send at one time.
4.  If you use [Classroom Manager](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/classroom-manager) and want to send text messages through the Notify Front Desk button, you'll need to complete a few more steps.
    1.  In the navigation menu, click Administration > Configuration Settings.
    2.  Update the following [CORETOOLS Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings) based on your Twilio account. Make sure you have no trailing spaces in the values.
        
        -   CORETOOLS, TwilioSID: The Account SID (not the App SID). You can find this value in your Twilio Dashboard.
        -   CORETOOLS, TwilioTOKEN: The authorization token. You can find this value in your Twilio Dashboard.
        -   CORETOOLS, TwilioSMSNUMBER: Your SMS numbers (input numbers only. This is the "From" SMS Number).
        
    3.  Update the following [COMMON Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings) based on your Twilio account. Make sure you have no trailing spaces in the values.
        
        -   COMMON, TwilioSID: The Account SID (not the App SID). You can find this value in your Twilio Dashboard.
        -   COMMON, TwilioToken: The authorization token. You can find this value in your Twilio Dashboard.
        -   COMMON, TwilioSMSNumber: Your SMS numbers (input numbers only. This is the "From" SMS Number).
        
5.  If you use [PocketPlatform](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform), you'll need to contact [Support](https://account.acst.com) or the PocketPlatform team member who is helping you. To complete the integration, they need the following information: your Twilio Account SID, your Twilio Auth Token, and your outbound number.

Once you enable your Twilio integration, you can [send text messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-a-text) from the Platform using the [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)!

Want to see who actually received your message? Go to Communications > Messages and check out the Action Status. Note that, because Twilio only sends certain information back to the Platform, this only shows action statuses of Sent or Error. The reason for an error displays in the Action Text field.

Related concepts  

-   [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio)

Related tasks  

-   [Create Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/create-your-twilio-account)
-   [Configure Your Twilio Account](https://help.acst.com/en/ministryplatform/guides/twilio/configure-your-twilio-account)
-   [Complete Twilio Onboarding Milestones](https://help.acst.com/en/ministryplatform/guides/twilio/complete-twilio-onboarding-milestones)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/guides/twilio/add-a-webhook-for-inbound-messages)
-   [Twilio Campaign Registration](https://help.acst.com/en/ministryplatform/guides/twilio/twilio-campaign-registration)
-   [Customizing Your Sign Up Screen](https://help.acst.com/en/ministryplatform/guides/twilio/customizing-your-sign-up-screen)

Related reference  

-   [Troubleshooting Your Twilio Integration](https://help.acst.com/en/ministryplatform/guides/twilio/troubleshooting-your-twilio-integration)
-   [Texting Best Practices](https://help.acst.com/en/ministryplatform/guides/twilio/texting-best-practices)
