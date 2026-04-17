---
title: "Kindrid"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/kindrid"
section: "help-topics"
slug: "help-topics/integrations/kindrid"
topic_type: "topicref"
topic_id: "concept-901"
uuid: "cd56db60-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:00.165Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Kindrid"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "MinistryPlatform can be integrated with a variety of software and services to create solutions for the real challenges your church faces."
  - "Kindrid"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Kindrid

Kindrid is an entirely new approach to unleashing generosity in the Church. It changes how people talk about giving, how it's experienced, structured, and sustained, and how it works.

This integration pushes donations made through Kindrid into the Platform as they process. Admins can then create Batches and Deposits from within the Platform to complete processing donations.

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Kindrid are assessed as per each church's individual contract agreement.

## Fund Mapping

Once your integration is set up, you'll need to configure the Fund Mappings to sync Kindrid Funds with MinistryPlatform Programs.

![Image displaying a list of funds to map between Kindrid and MinistryPlatform.](../../../assets/cd5de040-c3e6-11ee-be8e-02421039f189.png)

## Donor Matching

If there is no match, the donation matches to \*\*\*Default, Contact. The transaction details contain all of the donation information, including the name and email to help the admin assign the donation to the proper donor. You can then go to [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool) to assign and create donors.

## Support

Support is provided by Kindrid.

## See Also

-   [Kindrid Website](https://www.kindrid.com/)

## Integration Setup: Step 1: In MinistryPlatform

-   You must have an account with Kindrid to configure this integration.

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter Kindrid for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Kindrid to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Step 2: Set Up Integration in Kindrid

1.  Once you have the items listed in the first step of setting up this integration, log in to your Kindrid Admin account.
2.  Go to the Settings cog.
3.  Click the ChMS Integration box.
4.  Select the "MinistryPlatform" option from the Integration drop-down list.
5.  Once here, enter your base URL to your MinistryPlatform installation.
6.  Then enter your Client ID and Client Secret.
7.  Click Save.
