---
title: "Set Up the Integration"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/onlinegiving.org/set-up-the-integration"
section: "help-topics"
slug: "help-topics/integrations/onlinegiving.org/set-up-the-integration"
topic_type: "topicref"
topic_id: "TH_ID__1_set-up-the-integration"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "OnlineGiving.Org"
  - "Set Up the Integration"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "MinistryPlatform can be integrated with a variety of software and services to create solutions for the real challenges your church faces."
  - "OnlineGiving.Org"
  - "Set Up the Integration"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Set Up the Integration

## Step 1: In MinistryPlatform

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter OnlineGiving.Org for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by OnlineGiving.Org to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Step 2: Set up Integration in OnlineGiving.Org

Email support@onlinegiving.org to get started!
