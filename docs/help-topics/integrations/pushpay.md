---
title: "Pushpay"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/pushpay"
section: "help-topics"
slug: "help-topics/integrations/pushpay"
topic_type: "topicref"
topic_id: "concept-fyr3pqkh"
uuid: "2db5e0a0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:45.171Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Pushpay"
keywords:
  - "pushpay"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Pushpay

When people make donations through Pushpay to your organization, Pushpay automatically sends the corresponding transaction data into MinistryPlatform. Pushpay offers an auto-batching feature.

Pushpay works in real time, behind the scenes, to make the integration experience seamless. Once enabled, Pushpay handles every donation and automatically creates the necessary donation records within your account.

Note: All transactions pass through as "Donations".

![Image displaying the field mapping between Pushpay and MinistryPlatform.](../../../assets/2dbdf6f0-c3e7-11ee-be8e-02421039f189.png)

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Pushpay are assessed as per each church's individual contract agreement.

## Donor Matching

When a transaction is successful, the details send to MinistryPlatform to match donors using name, email, and phone number. If no match is found, Pushpay checks for a previous transaction sent by that Pushpayer. If that transaction was assigned to a donor in MinistryPlatform, it'll match this new transaction to that donor record too. If there isn't a match to a prior transaction, the donation matches to \*\*\*Default, Contact. You can then assign or create donors using the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool).

## Support

Support is provided by Pushpay at care@pushpay.com.

## See Also

-   [Pushpay website](http://pushpay.com/)
-   [Pushpay System Status](https://pushpay.statuspage.io/) (allows you to check the status of the Pushpay platform)

## Integration Setup

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter Pushpay for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Pushpay to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

Follow the instructions on the [Pushpay website](https://support.pushpay.com/s/article/How-to-Set-up-the-Integration-with-MinistryPlatform) to complete the integration setup.
