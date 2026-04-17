---
title: "Platform Integration for SendGrid"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid"
section: "help-topics"
slug: "help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid"
topic_type: "topicref"
topic_id: "concept-5861"
uuid: "db0b9d90-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:20.341Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "SendGrid"
  - "Platform Integration for SendGrid"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "SendGrid"
  - "Platform Integration for SendGrid"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Platform Integration for SendGrid

Add the SendGrid integration to the Platform to improve performance and provide near-instant information feedback about the status of the messages you send. So, the next time a ministry leader wonders how recipients received their newsletter, you can tell them with impressive speed and accuracy.

Ready to get started? You'll need to configure the Platform, generate an event webhook, then configure SendGrid.

Related concepts  

-   [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid)
-   [Domain Authentication in SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid)

Related tasks  

-   [Create an API Key for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid)

Related reference  

-   [SendGrid Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/sendgrid-troubleshooting)

## Configure MinistryPlatform

Prepare MinistryPlatform to use SendGrid.

1.  Generate a GUID.
    
    Tip: We recommend using a [GUID Generator](https://www.guidgenerator.com/) to generate a random value.
    
2.  In the navigation menu, click System Setup > Domains/Accounts.
3.  Edit your domain record.
4.  For SMTP Server Callback Secret, add the GUID you generated.
5.  Click Save.

## Generate an Event Webhook

Use the formula to generate a webhook.

Once you add your GUID to the SMTP Server Callback Secret field, you must generate an event webhook to use when you configure your SendGrid account.

1.  Copy this URL, and paste it into a document.
    
    `https://[your domain]/ministryplatformapi/callback/sendgrid/[SMTP Server Callback Secret]`
    
2.  Replace "[your domain]" with your Domain name, which is the part of your Platform URL before "/mp".
3.  Replace "[SMTP Server Callback Secret]" with the GUID you added in the Platform.

## Configure SendGrid

Add your webhook to SendGrid, and your integration will be up and running in no time!

Important: If you already have an event webhook configured in SendGrid, you must update it with the newly configured webhook.

1.  Log in to SendGrid.
2.  Go to Settings > Mail Settings.
3.  By the Event Webhook setting, click the pencil icon to edit it.
4.  For Post URL, add your newly created event webhook.
5.  Under Engagement Data, select Opened, Clicked, Unsubscribed, Spam Reports, Group Unsubscribes, and Group Resubscribes.
6.  Under Deliverability Data, select Dropped, Bounced, and Delivered.
    
    Note: There are options to send information about Processed and Deferred deliveries. However, MinistryPlatform doesn't currently provide statuses that correspond to these actions. That said, it doesn't hurt to select those options in case we decide to show those in the Platform at a later time.
    
7.  Set Event Webhook Status to Enabled.
8.  Click Save.

Here's what your event webhook setup might look like in SendGrid:

![Example of adding a new event webhook in SendGrid with the listed options selected](../../../../../assets/2c260ed0-f10b-11ee-9028-02421039f189.png)
