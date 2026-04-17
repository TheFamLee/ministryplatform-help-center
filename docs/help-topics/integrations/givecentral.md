---
title: "GiveCentral"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/givecentral"
section: "help-topics"
slug: "help-topics/integrations/givecentral"
topic_type: "topicref"
topic_id: "concept-5682"
uuid: "cd2f0810-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:43.193Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "GiveCentral"
keywords:
  - "give central"
  - "givecentral"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# GiveCentral

GiveCentral is a multi-platform online donation tool that helps small to mid-size nonprofits with their fundraising and donor management efforts. This integration pushes donations made through GiveCentral into the Platform as they process. Admins can then create Batches and Deposits from the Platform to complete processing donations.

Note: GiveCentral does not offer an auto-batching feature. However, our Professional Services team can create auto-batching for GiveCentral for an additional cost. Contact [Support](https://account.acst.com) to receive an estimate.

## Field Mapping

![Image displaying the field mapping chart. GiveCentral fields are in the left column and MinistryPlatform fields are in the right column.](../../../assets/cd35bed0-c3e6-11ee-be8e-02421039f189.png)

GiveCentral also sends all user information like name, email address, and so on into the Donation notes section.

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from GiveCentral are assessed as per each church's individual contract agreement.

## Donor Matching

When a new donor gives, GiveCentral receives the donor ID from MinistryPlatform. This eliminates any manual work you have to do to match payments with records!

If there is no match, the donation is applied to \*\*\*Default, Contact. The transaction details contain all of the donation information, including the name and email to help the admin assign the donation to the proper donor. You can then use the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool) to assign and create donors.

## Pledges

When a donor makes a pledge through GiveCentral, it's sent to MinistryPlatform in a manner that allows the subsequent payments to associate automatically. If you'd like to do this, you can work with GiveCentral. They'll need the following information:

-   Congregation ID (if you're a diocese)
-   Campaign IDs
-   Donor IDs

In some cases, GiveCentral can upload this information from a file, so be sure to contact them for assistance with pledges.

## Support

Support is provided by GiveCentral. Their email address is support@givecentral.org.

## See Also

-   [GiveCentral Website](https://www.givecentral.org/)

## Step 1: In MinistryPlatform

-   You must have an account with GiveCentral before you can configure the integration.

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter "GiveCentral" for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by GiveCentral to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Step 2: Set up Integration in GiveCentral

1.  Organize all funds, fund IDs, donors, and donor IDs.
2.  Contact GiveCentral to receive an Implementation Manager.
3.  Work with your Implementation Manager one-on-one to familiarize yourself with the process. They may ask for the Client ID and Client Secret you set up in the Platform, as well as your Congregation ID from MinistryPlatform.
4.  For questions or issues at any time, contact GiveCentral Support at support@givecentral.org.

## Map GiveCentral Events to MinistryPlatform Programs

1.  Log in to your GiveCentral Admin Account.
2.  Go to Events.
3.  Click View All.
4.  Click an event.
5.  Scroll down to Program ID.
6.  Enter the Program ID of the corresponding MinistryPlatform Program.
7.  Click Finish Editing.
    
    ![Image displaying the Events tab. The Program ID field is outlined in red.](../../../assets/2d08d7c0-c3e7-11ee-be8e-02421039f189.png)
    

## Map MinistryPlatform Donor ID to GiveCentral Donors

1.  Log in to your GiveCentral Admin Account.
2.  Go to Donors.
3.  Search for the donor.
4.  Click the donor.
5.  Click Edit Primary Information.
6.  Add the Donor ID.
7.  Click Save Donor.
    
    ![Image displaying the donor's profile. The blue Edit Primary Information button is outlined in red.](../../../assets/2d1b9c70-c3e7-11ee-be8e-02421039f189.png) ![Image displaying the Edit Donor screen. The Donor ID field is outlined in red.](../../../assets/2d286db0-c3e7-11ee-be8e-02421039f189.png)
