---
title: "Tithe.ly"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/tithe.ly"
section: "help-topics"
slug: "help-topics/integrations/tithe.ly"
topic_type: "topicref"
topic_id: "concept-874"
uuid: "cd9c48d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:00.285Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Tithe.ly"
keywords:
  - "tithely"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Tithe.ly

Tithe.ly was born mobile first. From text-to-give to their mobile-giving app, they built everything for a mobile generation. This integration pushes transactions made in Tithe.ly to MinistryPlatform whenever a deposit occurs. The transactions that make up the deposit push over as a new batch. The Tithe.ly integration is built on a campus-by-campus level, which means multiple campuses can configure the same integration.

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Tithe.ly are assessed as per each church's individual contract agreement.

## Giving Types

Once you configure your integration, you must pull over your active programs as giving types for your donors to make designations for their donations.

1.  Click the Giving Types tab.
2.  Click the Resync Integration Giving Type link.
3.  Click Resync Giving Types.
4.  Your active programs will push over from MinistryPlatform as new giving types.

You shouldn't use any giving type without an Integration ID to take donations.

-   Change the status on these to hidden.
-   To show any giving types on the donation form, change the status to active.
-   You can change the names of the giving types and/or reorder them as you see fit.
-   To add another giving type, create a new program in MinistryPlatform, then repeat these steps.

## Donor Matching

If there isn't a match, the donation matches to \*\*\*Default, Contact. The transaction details include all the donation information, including the name and email so the admin can assign the donation to the proper donor. To assign and create donors, use the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool).

## Support

Support is provided by Tithe.ly at 424-644-3120 or support@tithe.ly.

## See Also

-   [Tithe.ly Website](https://get.tithe.ly/)
-   [Tithe.ly MinistryPlatform Integration Setup Guide](https://help.tithe.ly/hc/en-us/articles/11654997575191-Ministry-Platform-Integration)

## Step 1: In MinistryPlatform

-   You must have an account with Tithe.ly before you configure this integration.

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter Tithe.ly for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" Tithe.ly uses to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Step 2: Set up Integration in Tithe.ly

1.  Once you have the items listed above, log in to your Tithe.ly Admin account.
2.  Go to My Churches > Edit Organization.
3.  Click the Integrations tab.
4.  Select the "MinistryPlatform" option from the Integration drop-down list.
5.  Enter your base URL to your MinistryPlatform installation,
6.  Enter your Client ID and Client Secret.
7.  If you would like donations to come over as loose transactions, select Send Transactions Without A Batch. If you don't select this option, a new batch is created and all transactions within the deposit push into the batch.
8.  Click Configure.
