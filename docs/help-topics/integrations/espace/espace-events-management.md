---
title: "eSPACE Events Management"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/espace/espace-events-management"
section: "help-topics"
slug: "help-topics/integrations/espace/espace-events-management"
topic_type: "topicref"
topic_id: "concept-3290"
uuid: "ccd77230-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:00.359Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "eSPACE"
  - "eSPACE Events Management"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "MinistryPlatform can be integrated with a variety of software and services to create solutions for the real challenges your church faces."
  - "eSPACE"
  - "eSPACE Events Management"
  - "Integration"
  - "webinar2"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# eSPACE Events Management

## eSPACE Integration

eSPACE's Church Facility Management software can help you more efficiently manage and steward your facilities while leveraging and updating your MinistryPlatform data! This integration is a one-way sync from eSPACE to MinistryPlatform, and it includes Event Title, Event Type, Congregation, Program, Primary Contact, Minutes for Setup and Teardown, Event Start Date and End Date, and Visibility Level.

## Field Mapping

![Image displaying the fields between eSPACE and MinistryPlatform. eSPACE fields are in the left column and MinistryPlatform fields are in the right column.](../../../../assets/cce04bd0-c3e6-11ee-be8e-02421039f189.png)

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from eSPACE are assessed as per each church's individual contract agreement.

## MinistryPlatform Changes

Once configured, you'll see Lookup Values > External Identities in your MinistryPlatform database (mapping table).

## Best Practice

Outside of Check-In and registration Products, lock down Events in MinistryPlatform to read-only. All Event changes should flow from eSPACE.

## Integration Considerations

These fields DO sync as part of the Integration from eSPACE to MinistryPlatform:

-   Event Name
-   Event Description
-   Event Type
-   Congregation
-   Program
-   Event Start Date/Time
-   Event End Date/Time
-   Setup Time
-   Teardown Time
-   Status (if Cancelled)
-   Public
-   Contact Name / Event Owner
-   Contact Email
-   Contact Phone
-   Spaces

These fields DO NOT sync as part of the Integration from eSPACE to MinistryPlatform:

-   Location
-   Number of People (Participants Expected)
-   Event Attachments (under Optional Settings)
-   Public Calendar Image (under Optional Settings)
-   Resources (Equipment)
-   Services (Event Services)

Things that don't exist in eSPACE that are or can be crucial to Event Management in MinistryPlatform and require some attention once you sync your Events:

-   Groups
-   Rooms & Groups\*
-   Meeting Instructions
-   Registration Details under Public Website Settings
-   Check-in information

\*Since Rooms & Groups aren't part of the integration (aside from reserving the Space or Room), you may need to go to the Event in MinistryPlatform and add everything else. It may be easier to copy an old Event and grab the Rooms & Groups that way. This is up to each individual church.

Tip: To get the Platform specific data in, you can create a Service in eSPACE called MinistryPlatform Registration/Check-In. Then, create a form and ask all the questions you need data for on the MinistryPlatform side. Then, make the person responsible for updating MinistryPlatform receive this service request and approve or deny.

## Watch & Learn

[Watch on Vimeo](https://vimeo.com/1116131789)

## Troubleshooting

-   Once an Event series has an Event Participant, you can't change the recurrence pattern in eSPACE.
-   When you cancel or delete instances in eSPACE, double-check that the cancellation syncs to the Platform under the occurrence tab of the event in eSPACE.
-   When you manually enter data into events in the Platform in the Location or Meeting Instructions fields, and a sync occurs from eSPACE to MinistryPlatform, double-check the data wasn't overwritten.

## Support

Support is provided by eSPACE at support@smartchurchsolutions.com.

## See Also

-   [eSPACE Website](https://www.smartchurchsolutions.com/software/)

## Step 1: MinistryPlatform Support

-   You must have an account with eSPACE before you configure the integration with MinistryPlatform.

Reach out to MinistryPlatform [Support](https://account.acst.com) and request that your system be configured for the eSPACE Events Management integration.

## Step 2: In MinistryPlatform

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter eSPACE for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by eSPACE to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the API Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Step 3: In eSPACE

1.  Go to Settings > Other > Integrations > ChMS, and select MinistryPlatform.
2.  Enter the appropriate credentials (Base URL, Client ID, and Client Secret).
    
    Note: Your base URL is your Platform URL without "/mp" at the end. For example, if your MinistryPlatform URL is https://example-church.ministryplatform.net/mp, your Platform base URL would be https://example-church.ministryplatform.net.
    
3.  Once complete, email the eSPACE integration team, and they will enable the required MinistryPlatform fields to include with each event.
    
    eSPACE syncs spaces (all individually under Settings > Basic) from MinistryPlatform.
    
4.  You can import your MinistryPlatform events into eSPACE, but it is not required.

You can now use the integration to sync eSPACE events into MinistryPlatform.

Important: Existing eSPACE Users: Make sure you spell ALL Rooms exactly the same (including spaces) in both systems to prevent duplicates in eSPACE.
